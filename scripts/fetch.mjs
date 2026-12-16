// Daily run: read every feed in feeds.json, find episodes not yet in
// transcripts/, get a transcript for each (the feed's own <podcast:transcript>
// first, else transcribe the audio), summarize it, and write one Markdown file
// per episode. Safe to re-run: done episodes are skipped, failures are retried
// on later runs up to MAX_ATTEMPTS.
//
// Env:
//   OPENROUTER_API_KEY   needed for audio transcription and summaries. Without
//                        it, only feed-provided transcripts are saved, unsummarized.
//   LOOKBACK_DAYS        how far back to look for episodes (default 30)
//   MAX_AUDIO_MINUTES    audio to transcribe per run, a cost cap (default 240, about $0.16)
//   MAX_EPISODES         new episodes per run (default 40)
//   ONLY_FEED            process just this feed slug (for testing)

import { readFile, writeFile, mkdir, rm, readdir } from 'node:fs/promises';
import { createWriteStream } from 'node:fs';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { XMLParser } from 'fast-xml-parser';
import { pickTranscript, normalizeTranscript, decodeEntities, wordCount, transcriptProblem, unifySpeakerNames } from './lib/transcripts.mjs';
import { transcribeChunk, summarize, applySpeakerNames, SUMMARY_MODEL, TRANSCRIBE_MODELS } from './lib/llm.mjs';
import { readEpisode, writeEpisode, slugify } from './lib/episodes.mjs';
import { transcriptLinks, transcriptAfterHeading, normalizeTextTranscript, decodeText, sameTitle } from './lib/publisher.mjs';

const run = promisify(execFile);
const ROOT = path.resolve(import.meta.dirname, '..');
const TMP = path.join(ROOT, '.tmp');
const STATE_FILE = path.join(ROOT, 'data', 'state.json');
const RUN_FILE = path.join(ROOT, 'data', 'last-run.json');
const FEED_STATUS_FILE = path.join(ROOT, 'data', 'feed-status.json');

const LOOKBACK_DAYS = Number(process.env.LOOKBACK_DAYS || 30);
const MAX_AUDIO_MINUTES = Number(process.env.MAX_AUDIO_MINUTES || 240);
const MAX_EPISODES = Number(process.env.MAX_EPISODES || 40);
const MAX_ATTEMPTS = 3;
const CHUNK_SECONDS = 900; // 15-minute pieces keep the model from drifting or stopping early
const PARALLEL_PIECES = 4;
const UA = 'podcast-transcripts/1.0 (+https://www.rhyslindmark.com/podcast-transcripts/)';
const HAS_KEY = Boolean(process.env.OPENROUTER_API_KEY);

const log = (...a) => console.log(new Date().toISOString().slice(11, 19), ...a);

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', textNodeName: '#text', cdataPropName: false, parseTagValue: false, trimValues: true });

const arr = x => (x == null ? [] : Array.isArray(x) ? x : [x]);
const text = x => decodeEntities(String((x && typeof x === 'object' ? x['#text'] : x) ?? '')).trim();
const stripHTML = s => decodeEntities(String(s || '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

function parseDuration(d) {
	const s = text(d);
	if (!s) return 0;
	if (/^\d+$/.test(s)) return Number(s);
	return s.split(':').map(Number).reduce((acc, n) => acc * 60 + n, 0);
}

async function get(url, { asText = true } = {}) {
	const res = await fetch(url, { headers: { 'User-Agent': UA }, redirect: 'follow', signal: AbortSignal.timeout(120_000) });
	if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
	return asText ? res.text() : res;
}

// Some hosts (Substack) now and then refuse a request from GitHub's servers
// with a 403 or 429. Wait and ask again, at most twice; never more often.
async function getFeed(url) {
	for (let attempt = 1; ; attempt++) {
		try {
			return await get(url);
		} catch (err) {
			if (attempt >= 3 || !/-> (403|429|5\d\d)$/.test(err.message)) throw err;
			log(`  ${err.message}; retrying in ${attempt * 30}s`);
			await new Promise(r => setTimeout(r, attempt * 30_000));
		}
	}
}

async function readFeed(feed) {
	const xml = await getFeed(feed.url);
	const channel = parser.parse(xml)?.rss?.channel;
	if (!channel) throw new Error('not an RSS feed');
	const cutoff = Date.now() - LOOKBACK_DAYS * 86400_000;
	const episodes = [];
	for (const item of arr(channel.item)) {
		const date = new Date(text(item.pubDate));
		if (Number.isNaN(+date) || +date < cutoff) continue;
		const guid = text(item.guid) || text(item.link) || item.enclosure?.['@_url'];
		if (!guid) continue;
		const title = text(item.title) || text(item['itunes:title']);
		episodes.push({
			id: createHash('sha256').update(`${feed.slug}|${guid}`).digest('hex').slice(0, 16),
			feed: feed.slug,
			show: feed.name,
			title,
			date: date.toISOString().slice(0, 10),
			published: date.toISOString(),
			link: text(item.link) || feed.site || '',
			audio: item.enclosure?.['@_url'] || '',
			duration: parseDuration(item['itunes:duration']),
			description: stripHTML(text(item['content:encoded']) || text(item.description) || text(item['itunes:summary'])).slice(0, 4000),
			transcriptTags: arr(item['podcast:transcript']).map(t => ({ url: t['@_url'], type: t['@_type'] || '' })),
		});
	}
	return episodes;
}

async function fromFeedTranscript(ep) {
	for (const tag of pickTranscript(ep.transcriptTags)) {
		try {
			const body = await get(tag.url);
			const transcript = normalizeTranscript(body, tag.type);
			// A real transcript runs about 130-160 words a minute; a stub or an
			// error page does not.
			const minWords = ep.duration ? Math.min(800, ep.duration / 60 * 40) : 300;
			if (wordCount(transcript) >= minWords) return { transcript, source: `feed (${tag.type || 'unknown type'})` };
			log(`  ${tag.type} transcript too short (${wordCount(transcript)} words), trying next`);
		} catch (err) {
			log(`  transcript ${tag.url} failed: ${err.message}`);
		}
	}
	return null;
}

// A transcript checked like our own: long enough, and not looped or padded.
function usable(ep, transcript) {
	const minWords = ep.duration ? Math.min(800, ep.duration / 60 * 40) : 300;
	if (wordCount(transcript) < minWords) return `too short (${wordCount(transcript)} words)`;
	return ep.duration ? transcriptProblem(transcript, ep.duration / 60, 'stop') : '';
}

// Newsletter feeds (feeds.json "postsFeed") whose posts carry transcripts,
// fetched once a run.
const postFeeds = new Map();
async function postsFrom(url) {
	if (!postFeeds.has(url)) {
		postFeeds.set(url, get(url).then(xml => arr(parser.parse(xml)?.rss?.channel?.item).map(item => ({
			title: text(item.title), html: text(item['content:encoded']), link: text(item.link),
		}))).catch(err => { log(`  posts feed ${url} failed: ${err.message}`); return []; }));
	}
	return postFeeds.get(url);
}

// The publisher's own transcript: a file linked from the episode page, a
// "Transcript" section on that page, or the matching newsletter post.
async function fromPublisher(ep, feed) {
	const tried = [];
	if (/^https?:/.test(ep.link || '') && ep.link !== feed?.site) {
		try {
			const html = await get(ep.link);
			for (const url of transcriptLinks(html, ep.link)) {
				const res = await get(url, { asText: false });
				const transcript = normalizeTextTranscript(decodeText(new Uint8Array(await res.arrayBuffer())));
				const problem = usable(ep, transcript);
				if (!problem) return { transcript: unifySpeakerNames(transcript), source: 'publisher (transcript file)', transcriptUrl: url };
				tried.push(`file ${problem}`);
			}
			const fromPage = transcriptAfterHeading(html);
			if (fromPage) {
				const problem = usable(ep, fromPage);
				if (!problem) return { transcript: unifySpeakerNames(fromPage), source: 'publisher (episode page)', transcriptUrl: ep.link };
				tried.push(`page ${problem}`);
			}
		} catch (err) {
			tried.push(`page ${err.message.slice(0, 80)}`);
		}
	}
	if (feed?.postsFeed) {
		const post = (await postsFrom(feed.postsFeed)).find(p => sameTitle(p.title, ep.title));
		const fromPost = post && transcriptAfterHeading(post.html);
		if (fromPost) {
			const problem = usable(ep, fromPost);
			if (!problem) return { transcript: unifySpeakerNames(fromPost), source: 'publisher (newsletter post)', transcriptUrl: post.link };
			tried.push(`post ${problem}`);
		}
	}
	if (tried.length) log(`  publisher transcript not usable: ${tried.join('; ')}`);
	return null;
}

// One piece of audio: try each model in turn until one gives text that looks
// like real speech (not a loop, not cut short).
async function transcribePiece({ mp3Base64, episode, part, parts, minutes }) {
	const problems = [];
	for (const model of TRANSCRIBE_MODELS) {
		try {
			const out = await transcribeChunk({ model, mp3Base64, episode, part, parts });
			const problem = transcriptProblem(out.text, minutes, out.finish);
			if (!problem) {
				log(`  part ${part}/${parts}: ${wordCount(out.text)} words (${out.model})`);
				return out;
			}
			problems.push(`${model}: ${problem}`);
		} catch (err) {
			problems.push(`${model}: ${err.message.slice(0, 120)}`);
		}
		log(`  part ${part}/${parts}: ${problems.at(-1)}; trying the next model`);
	}
	throw new Error(`part ${part} failed with every model (${problems.join('; ')})`);
}

async function fromAudio(ep, budget) {
	if (!ep.audio) throw new Error('no audio enclosure');
	const dir = path.join(TMP, ep.id);
	await rm(dir, { recursive: true, force: true });
	await mkdir(dir, { recursive: true });
	try {
		const src = path.join(dir, 'source');
		const res = await get(ep.audio, { asText: false });
		await pipeline(Readable.fromWeb(res.body), createWriteStream(src));
		const { stdout } = await run('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]);
		const seconds = Math.round(Number(stdout.trim())) || ep.duration;
		if (seconds / 60 > budget.left) throw new Error(`over budget (${Math.round(seconds / 60)} min, ${Math.round(budget.left)} left)`);
		// Count it now: a piece that fails later has still been paid for.
		budget.left -= seconds / 60;
		budget.used += seconds / 60;
		// 16 kHz mono at 24 kbps: plenty for speech, about 2.7 MB per 15 minutes.
		await run('ffmpeg', ['-v', 'error', '-i', src, '-vn', '-ac', '1', '-ar', '16000', '-b:a', '24k', '-f', 'segment', '-segment_time', String(CHUNK_SECONDS), path.join(dir, 'part%03d.mp3')], { maxBuffer: 1 << 24 });
		const parts = (await readdir(dir)).filter(f => f.startsWith('part')).sort();
		const pieces = new Array(parts.length);
		const models = new Set();
		// Pieces run a few at a time: the first-choice model takes ~2 min each.
		let next = 0;
		const worker = async () => {
			while (next < parts.length) {
				const i = next++;
				const minutes = Math.min(CHUNK_SECONDS, seconds - i * CHUNK_SECONDS) / 60;
				const mp3Base64 = (await readFile(path.join(dir, parts[i]))).toString('base64');
				const out = await transcribePiece({ mp3Base64, episode: ep, part: i + 1, parts: parts.length, minutes });
				pieces[i] = out.text;
				models.add(out.model);
			}
		};
		await Promise.all(Array.from({ length: Math.min(PARALLEL_PIECES, parts.length) }, worker));
		return { transcript: unifySpeakerNames(pieces.join('\n\n')), source: `transcribed from audio (${[...models].join(', ')})`, duration: seconds };
	} finally {
		await rm(dir, { recursive: true, force: true });
	}
}

async function loadState() {
	try { return JSON.parse(await readFile(STATE_FILE, 'utf8')); } catch { return {}; }
}

async function main() {
	const { feeds } = JSON.parse(await readFile(path.join(ROOT, 'feeds.json'), 'utf8'));
	const feedsBySlug = Object.fromEntries(feeds.map(f => [f.slug, f]));
	const state = await loadState();
	const budget = { left: HAS_KEY ? MAX_AUDIO_MINUTES : 0, used: 0 };
	const report = { started: new Date().toISOString(), hasKey: HAS_KEY, feeds: {}, added: [], failed: [], deferred: 0, summarized: 0 };
	if (!HAS_KEY) log('OPENROUTER_API_KEY not set: saving feed-provided transcripts only, no audio transcription or summaries.');

	// When each feed last loaded, so the site can say when one has gone stale
	// instead of quietly showing old episodes.
	const feedStatus = JSON.parse(await readFile(FEED_STATUS_FILE, 'utf8').catch(() => '{}'));
	let candidates = [];
	for (const feed of feeds.filter(f => !process.env.ONLY_FEED || f.slug === process.env.ONLY_FEED)) {
		const status = feedStatus[feed.slug] ||= { trackedSince: new Date().toISOString() };
		try {
			const eps = await readFeed(feed);
			report.feeds[feed.slug] = { recent: eps.length };
			Object.assign(status, { lastOk: new Date().toISOString(), failures: 0 });
			delete status.lastError;
			candidates.push(...eps);
		} catch (err) {
			report.feeds[feed.slug] = { error: err.message };
			Object.assign(status, { lastError: err.message, lastErrorAt: new Date().toISOString(), failures: (status.failures || 0) + 1 });
			log(`feed ${feed.slug} failed: ${err.message}`);
			if (process.env.GITHUB_ACTIONS) console.log(`::warning title=Feed failed: ${feed.name}::${err.message} (${status.failures} run(s) in a row; last loaded ${status.lastOk || 'never'})`);
		}
	}
	await writeFile(FEED_STATUS_FILE, JSON.stringify(feedStatus, null, '\t') + '\n');

	candidates = candidates
		.filter(ep => state[ep.id]?.status !== 'done' && !(state[ep.id]?.attempts >= MAX_ATTEMPTS))
		.sort((a, b) => b.published.localeCompare(a.published))
		.slice(0, MAX_EPISODES);
	log(`${candidates.length} new episode(s) to try`);

	for (const ep of candidates) {
		log(`${ep.show} — ${ep.title} (${ep.date})`);
		const entry = state[ep.id] ||= { attempts: 0 };
		try {
			let got = await fromFeedTranscript(ep) || await fromPublisher(ep, feedsBySlug[ep.feed]);
			if (got) log(`  using ${got.source}`);
			if (!got) {
				if (!HAS_KEY) { log('  no feed transcript; needs a key to transcribe, leaving for later'); report.deferred++; continue; }
				if (budget.left <= 0 || (ep.duration && ep.duration / 60 > budget.left)) { log('  audio budget used up for this run, leaving for tomorrow'); report.deferred++; continue; }
				got = await fromAudio(ep, budget);
			}
			const record = {
				id: ep.id, feed: ep.feed, show: ep.show, title: ep.title, date: ep.date, published: ep.published,
				link: ep.link, audio: ep.audio, duration: got.duration || ep.duration,
				description: ep.description, transcriptSource: got.source, ...(got.transcriptUrl && { transcriptUrl: got.transcriptUrl }), words: wordCount(got.transcript),
				slug: `${ep.date}-${slugify(ep.title)}`,
			};
			let transcript = got.transcript;
			if (HAS_KEY) {
				// A failed summary must not throw away a paid-for transcript: save
				// the episode anyway, and the catch-up pass below retries the summary.
				try {
					const s = await summarizeRecord(record, transcript);
					transcript = unifySpeakerNames(applySpeakerNames(transcript, s.speakers));
					Object.assign(record, s.fields, { summaryModel: SUMMARY_MODEL });
				} catch (err) {
					log(`  summary failed, saving without one for now: ${err.message}`);
				}
			}
			const file = await writeEpisode(ROOT, record, transcript);
			state[ep.id] = { status: 'done', path: path.relative(ROOT, file), source: got.source };
			report.added.push({ show: ep.show, title: ep.title, source: got.source, words: record.words });
			log(`  saved ${path.relative(ROOT, file)} (${record.words} words, ${got.source})`);
		} catch (err) {
			entry.attempts++;
			entry.lastError = err.message.slice(0, 300);
			entry.lastTried = new Date().toISOString();
			entry.status = 'failed';
			if (/over budget/.test(err.message)) { entry.attempts--; report.deferred++; log(`  ${err.message}, leaving for tomorrow`); continue; }
			report.failed.push({ show: ep.show, title: ep.title, error: entry.lastError });
			log(`  FAILED (attempt ${entry.attempts}/${MAX_ATTEMPTS}): ${err.message}`);
		}
		await saveState(state);
	}

	// Episodes saved while no key was set get their summary once one is.
	if (HAS_KEY) {
		for (const [id, s] of Object.entries(state)) {
			if (s.status !== 'done' || !s.path || report.summarized >= 20) continue;
			const ep = await readEpisode(path.join(ROOT, s.path)).catch(() => null);
			if (!ep || ep.meta.summary) continue;
			try {
				const sum = await summarizeRecord(ep.meta, ep.transcript);
				Object.assign(ep.meta, sum.fields, { summaryModel: SUMMARY_MODEL });
				await writeEpisode(ROOT, ep.meta, unifySpeakerNames(applySpeakerNames(ep.transcript, sum.speakers)));
				report.summarized++;
				log(`summarized ${s.path}`);
			} catch (err) { log(`summary for ${id} failed: ${err.message}`); }
		}
	}

	await saveState(state);
	report.finished = new Date().toISOString();
	report.audioMinutes = Math.round(budget.used);
	await writeFile(RUN_FILE, JSON.stringify(report, null, '\t') + '\n');
	const line = `Added ${report.added.length}, failed ${report.failed.length}, deferred ${report.deferred}, summarized ${report.summarized}, transcribed ${report.audioMinutes} min of audio.`;
	log(line);
	if (process.env.GITHUB_STEP_SUMMARY) {
		const md = [`### ${line}`, '', ...report.added.map(a => `- ✅ **${a.show}**: ${a.title} (${a.source})`), ...report.failed.map(f => `- ❌ **${f.show}**: ${f.title}: ${f.error}`), ...Object.entries(report.feeds).filter(([, f]) => f.error).map(([slug, f]) => `- ⚠️ feed **${slug}** failed: ${f.error}`)].join('\n');
		await writeFile(process.env.GITHUB_STEP_SUMMARY, md + '\n', { flag: 'a' });
	}
}

async function summarizeRecord(record, transcript) {
	const s = await summarize({ episode: record, transcript });
	return { fields: { summary: s.summary, takeaways: s.takeaways, topics: s.topics, guests: s.guests }, speakers: s.speakers };
}

async function saveState(state) {
	await mkdir(path.dirname(STATE_FILE), { recursive: true });
	const sorted = Object.fromEntries(Object.entries(state).sort(([a], [b]) => a.localeCompare(b)));
	await writeFile(STATE_FILE, JSON.stringify(sorted, null, '\t') + '\n');
}

await main();
