// Build the static site from transcripts/**.md into _site/podcast-transcripts/.
// It is served at https://www.rhyslindmark.com/podcast-transcripts/ (proxied
// from GitHub Pages, which serves it at the same path), so every link starts
// with BASE and works on both hosts.
//
// For people: an index with search and filters, a page per show, a page per
// episode. For agents: llms.txt, index.json, and each episode's raw .md.

import { readFile, writeFile, mkdir, rm, readdir } from 'node:fs/promises';
import path from 'node:path';
import { parseEpisode, formatDuration } from './lib/episodes.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = '/podcast-transcripts';
const SITE = 'https://www.rhyslindmark.com' + BASE;
const REPO = 'https://github.com/Rhys-Lindmark/podcast-transcripts';
const OUT = path.join(ROOT, '_site', BASE.slice(1));

const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

async function loadEpisodes() {
	const episodes = [];
	const dir = path.join(ROOT, 'transcripts');
	for (const feed of await readdir(dir).catch(() => [])) {
		for (const file of await readdir(path.join(dir, feed)).catch(() => [])) {
			if (!file.endsWith('.md')) continue;
			const md = await readFile(path.join(dir, feed, file), 'utf8');
			const { meta, transcript } = parseEpisode(md);
			episodes.push({ ...meta, transcript, md, url: `${BASE}/${meta.feed}/${meta.slug}/`, mdUrl: `${BASE}/${meta.feed}/${meta.slug}.md` });
		}
	}
	return episodes.sort((a, b) => b.published.localeCompare(a.published));
}

const CSS = `
:root{--text:#1a1a1a;--muted:#6b6b6b;--bg:#fff;--rule:#e5e5e5;--soft:#f6f5f2;--serif:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;--sans:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font-family:var(--serif);font-size:1.0625rem;line-height:1.6;-webkit-font-smoothing:antialiased}
main{max-width:44rem;margin:0 auto;padding:3rem 1.25rem 6rem}
a{color:inherit;text-decoration-color:#bbb;text-underline-offset:3px}a:hover{text-decoration-color:currentColor}
h1,h2,h3{font-weight:400;line-height:1.25}h1{font-size:1.9rem;margin:.5rem 0 1rem}h2{font-size:1.3rem;margin:2.5rem 0 .75rem}
.crumbs,.meta,.small,label,select,input,.chip,.count,footer{font-family:var(--sans);font-size:.85rem;color:var(--muted)}
.lede{font-size:1.15rem}
.controls{display:flex;gap:.5rem;flex-wrap:wrap;margin:1.5rem 0 .75rem;position:sticky;top:0;background:var(--bg);padding:.6rem 0;border-bottom:1px solid var(--rule);z-index:1}
input[type=search]{flex:1 1 14rem;padding:.55rem .7rem;border:1px solid #ccc;border-radius:6px;font-size:1rem;color:var(--text)}
select{padding:.5rem;border:1px solid #ccc;border-radius:6px;background:#fff;color:var(--text)}
.chips{display:flex;flex-wrap:wrap;gap:.35rem;margin:.25rem 0 1rem}
.chip{border:1px solid var(--rule);border-radius:999px;padding:.15rem .6rem;background:#fff;cursor:pointer;color:var(--text)}
.chip[aria-pressed=true]{background:var(--text);color:#fff;border-color:var(--text)}
.ep{padding:1.25rem 0;border-bottom:1px solid var(--rule)}.ep h3{font-size:1.2rem;margin:.2rem 0 .4rem}
.ep p{margin:.3rem 0}.ep ul{margin:.4rem 0 .2rem;padding-left:1.1rem}.ep li{margin:.2rem 0}
.tags{margin-top:.4rem}.tag{font-family:var(--sans);font-size:.75rem;color:var(--muted);margin-right:.6rem}
.takeaways{background:var(--soft);padding:1rem 1.25rem 1rem 2rem;border-radius:8px}.takeaways li{margin:.35rem 0}
.transcript p{margin:0 0 1rem}.transcript b{font-family:var(--sans);font-size:.85rem;font-weight:600}
.stale{font-family:var(--sans);font-size:.85rem;background:#fdf6e3;border-left:3px solid #d9a400;padding:.4rem .75rem}
.note{font-family:var(--sans);font-size:.8rem;color:var(--muted);border-left:3px solid var(--rule);padding-left:.75rem}
footer{margin-top:4rem;border-top:1px solid var(--rule);padding-top:1rem}
[hidden]{display:none!important}
`;

function page({ title, description, canonical, body, extraHead = '' }) {
	return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
<link rel="alternate" type="application/rss+xml" title="Podcast Transcripts" href="${BASE}/feed.xml">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${extraHead}
<style>${CSS}</style>
</head>
<body><main>
${body}
<footer>
Updated daily by a <a href="${REPO}">public pipeline</a>: it reads each show's RSS feed, uses the show's own transcript when it publishes one (in the feed or on its site) and transcribes the audio when it doesn't, then summarizes.
Machine-made, so check quotes against the original episode. Every page links to it.
For agents: <a href="${BASE}/llms.txt">llms.txt</a> · <a href="${BASE}/index.json">index.json</a> · every episode as <code>.md</code>. <a href="${BASE}/feed.xml">RSS</a>.
Also see: AI Engineer conference talks, with transcripts, are at <a href="https://ai.engineer/data">ai.engineer/data</a> (MCP: <a href="https://ai.engineer/mcp">ai.engineer/mcp</a>), so they are not repeated here.
Host of a show here and want it removed, or know a show that belongs? <a href="${REPO}/issues">Open an issue</a>.
· <a href="https://www.rhyslindmark.com/">Rhys Lindmark</a>
</footer>
</main></body></html>
`;
}

function card(ep) {
	const takeaways = (ep.takeaways || []).slice(0, 3);
	const search = [ep.title, ep.show, ep.summary, ...(ep.takeaways || []), ...(ep.topics || []), ...(ep.guests || [])].join(' ').toLowerCase();
	return `<article class="ep" data-feed="${esc(ep.feed)}" data-topics="${esc((ep.topics || []).join('|'))}" data-search="${esc(search)}">
<div class="meta"><a href="${BASE}/${esc(ep.feed)}/">${esc(ep.show)}</a> · ${fmtDate(ep.date)}${ep.duration ? ` · ${formatDuration(ep.duration)}` : ''}</div>
<h3><a href="${ep.url}">${esc(ep.title)}</a></h3>
${ep.summary ? `<p>${esc(ep.summary)}</p>` : `<p class="small">Summary coming on the next run. <a href="${ep.url}">Read the transcript</a>.</p>`}
${takeaways.length ? `<ul>${takeaways.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
${ep.topics?.length ? `<div class="tags">${ep.topics.map(t => `<span class="tag">#${esc(t)}</span>`).join('')}</div>` : ''}
</article>`;
}

// Feeds that have not loaded for over a day, from data/feed-status.json.
// A week of failures counts as paused.
const DAY = 86400_000;
function staleFeeds(feeds, feedStatus) {
	const day = iso => (iso ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' }) : 'never');
	return feeds.flatMap(f => {
		const st = feedStatus?.[f.slug];
		if (!st?.lastError) return [];
		// Before tracking began, assume it was fine: only count from then.
		const since = Date.now() - new Date(st.lastOk || st.trackedSince || Date.now());
		if (since < 1.5 * DAY) return [];
		const paused = since > 7 * DAY;
		const why = /-> 40[13]$/.test(st.lastError) ? 'its feed refuses automated requests' : 'its feed has not loaded';
		return [{ ...f, paused, text: `${paused ? 'Paused' : 'Not updating'}: ${why} (${st.lastOk ? `last loaded ${day(st.lastOk)}` : `failing since ${day(st.trackedSince)}`}, ${st.failures} failed check${st.failures === 1 ? '' : 's'} in a row).` }];
	});
}

function indexPage(episodes, feeds, lastRun, stale) {
	const shows = feeds.map(f => ({ ...f, n: episodes.filter(e => e.feed === f.slug).length })).filter(f => f.n);
	const topicCounts = {};
	for (const e of episodes) for (const t of e.topics || []) topicCounts[t] = (topicCounts[t] || 0) + 1;
	const topics = Object.entries(topicCounts).sort((a, b) => b[1] - a[1]).slice(0, 18);
	const hours = Math.round(episodes.reduce((s, e) => s + (e.duration || 0), 0) / 3600);
	const words = episodes.reduce((s, e) => s + (e.words || 0), 0);
	const checked = lastRun?.finished ? new Date(lastRun.finished).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' }) : '';
	const body = `
<div class="crumbs"><a href="https://www.rhyslindmark.com/">rhyslindmark.com</a></div>
<h1>Podcast Transcripts</h1>
<p class="lede">What DevRel, devtools and AI-engineering people are saying on podcasts, as searchable text. Each episode gets a full transcript, a short summary and the concrete practices worth stealing.</p>
<p class="small">${episodes.length} episodes · ${hours} hours · ${(words / 1000).toFixed(0)}k words from ${shows.length} shows${checked ? ` · checked for new episodes ${checked}` : ''}</p>
${stale.map(f => `<p class="stale"><a href="${BASE}/${esc(f.slug)}/">${esc(f.name)}</a>: ${esc(f.text)}</p>`).join('\n')}
<div class="controls">
<input type="search" id="q" placeholder="Search titles, summaries, takeaways, guests…" aria-label="Search">
<select id="show" aria-label="Show"><option value="">All shows</option>${shows.map(s => `<option value="${esc(s.slug)}">${esc(s.name)} (${s.n})</option>`).join('')}</select>
</div>
${topics.length ? `<div class="chips" id="topics">${topics.map(([t, n]) => `<button class="chip" type="button" aria-pressed="false" data-topic="${esc(t)}">${esc(t)} <span class="count">${n}</span></button>`).join('')}</div>` : ''}
<p class="count" id="count" aria-live="polite"></p>
<div id="list">
${episodes.map(card).join('\n')}
</div>
<script>
(() => {
	const q = document.getElementById('q'), show = document.getElementById('show'), count = document.getElementById('count');
	const cards = [...document.querySelectorAll('.ep')];
	const chips = [...document.querySelectorAll('.chip')];
	let topic = '';
	const params = new URLSearchParams(location.search);
	q.value = params.get('q') || ''; show.value = params.get('show') || ''; topic = params.get('topic') || '';
	function apply() {
		const words = q.value.toLowerCase().split(/\\s+/).filter(Boolean);
		let n = 0;
		for (const c of cards) {
			const ok = (!show.value || c.dataset.feed === show.value)
				&& (!topic || c.dataset.topics.split('|').includes(topic))
				&& words.every(w => c.dataset.search.includes(w));
			c.hidden = !ok; if (ok) n++;
		}
		chips.forEach(ch => ch.setAttribute('aria-pressed', String(ch.dataset.topic === topic)));
		count.textContent = (q.value || show.value || topic) ? n + ' of ' + cards.length + ' episodes' : '';
		const p = new URLSearchParams();
		if (q.value) p.set('q', q.value); if (show.value) p.set('show', show.value); if (topic) p.set('topic', topic);
		history.replaceState(null, '', p.toString() ? '?' + p : location.pathname);
	}
	q.addEventListener('input', apply); show.addEventListener('change', apply);
	chips.forEach(ch => ch.addEventListener('click', () => { topic = topic === ch.dataset.topic ? '' : ch.dataset.topic; apply(); }));
	apply();
})();
</script>`;
	return page({ title: 'Podcast Transcripts: DevRel, devtools and AI engineering', description: 'Daily transcripts, summaries and takeaways from DevRel, devtools and AI-engineering podcasts.', canonical: `${SITE}/`, body });
}

function showPage(feed, episodes, stale) {
	const body = `
<div class="crumbs"><a href="${BASE}/">Podcast Transcripts</a></div>
<h1>${esc(feed.name)}</h1>
<p class="small">${episodes.length} episodes here${feed.site ? ` · <a href="${esc(feed.site)}">Show website</a>` : ''} · <a href="${esc(feed.url)}">RSS</a></p>
${stale ? `<p class="stale">${esc(stale.text)}</p>` : ''}
${episodes.map(card).join('\n')}`;
	return page({ title: `${feed.name} transcripts`, description: `Transcripts and takeaways from ${feed.name}.`, canonical: `${SITE}/${feed.slug}/`, body });
}

function transcriptHTML(text) {
	return text.split(/\n{2,}/).map(p => {
		const m = p.match(/^([^:\n]{1,60}):\s+([\s\S]*)$/);
		return m && !/https?$/.test(m[1]) ? `<p><b>${esc(m[1])}:</b> ${esc(m[2])}</p>` : `<p>${esc(p)}</p>`;
	}).join('\n');
}

function episodePage(ep) {
	const original = ep.link || ep.audio;
	const ld = { '@context': 'https://schema.org', '@type': 'PodcastEpisode', name: ep.title, datePublished: ep.date, url: original, partOfSeries: { '@type': 'PodcastSeries', name: ep.show }, description: ep.summary || ep.description?.slice(0, 300), ...(ep.audio ? { associatedMedia: { '@type': 'MediaObject', contentUrl: ep.audio } } : {}) };
	const body = `
<div class="crumbs"><a href="${BASE}/">Podcast Transcripts</a> / <a href="${BASE}/${esc(ep.feed)}/">${esc(ep.show)}</a></div>
<h1>${esc(ep.title)}</h1>
<p class="meta">${fmtDate(ep.date)}${ep.duration ? ` · ${formatDuration(ep.duration)}` : ''}${ep.guests?.length ? ` · with ${esc(ep.guests.join(', '))}` : ''} · <a href="${esc(original)}">Listen to the original</a> · <a href="${ep.mdUrl}">Markdown</a></p>
${ep.audio ? `<audio controls preload="none" src="${esc(ep.audio)}" style="width:100%;margin:.5rem 0 1rem"></audio>` : ''}
${ep.summary ? `<h2>Summary</h2><p>${esc(ep.summary)}</p>` : ''}
${ep.takeaways?.length ? `<h2>Takeaways</h2><ul class="takeaways">${ep.takeaways.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
${ep.topics?.length ? `<div class="tags">${ep.topics.map(t => `<a class="tag" href="${BASE}/?topic=${encodeURIComponent(t)}">#${esc(t)}</a>`).join('')}</div>` : ''}
<h2>Transcript</h2>
<p class="note">${ep.transcriptSource.startsWith('publisher') ? `Transcript published by the show${ep.transcriptUrl ? ` (<a href="${esc(ep.transcriptUrl)}">source</a>)` : ''}.` : `${esc(ep.transcriptSource)}.`}${ep.summary ? ` Summary and takeaways by ${esc(ep.summaryModel)}.` : ''} ${ep.transcriptSource.startsWith('transcribed') ? 'Machine-made: check' : 'Check'} quotes against <a href="${esc(original)}">the episode</a>.</p>
<div class="transcript">
${transcriptHTML(ep.transcript)}
</div>`;
	return page({
		title: `${ep.title} · ${ep.show} transcript`,
		description: ep.summary || `Transcript of ${ep.show}: ${ep.title}`,
		canonical: `${SITE}/${ep.feed}/${ep.slug}/`,
		extraHead: `<link rel="alternate" type="text/markdown" href="${ep.mdUrl}">\n<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
		body,
	});
}

function llmsTxt(episodes, feeds) {
	const lines = [
		'# Podcast Transcripts',
		'',
		'> Full transcripts, summaries and takeaways from DevRel, developer-tools and AI-engineering podcasts, updated daily. Each episode is available as Markdown with JSON front matter.',
		'',
		`Shows: ${feeds.map(f => f.name).join(', ')}.`,
		'',
		`Machine-readable index of every episode (no transcripts): ${SITE}/index.json`,
		'',
		'Also see: AI Engineer conference talks with transcripts are at https://ai.engineer/data (MCP: https://ai.engineer/mcp); they are not repeated here.',
		'',
		'## Episodes (newest first)',
		'',
		...episodes.map(e => `- [${e.show}: ${e.title}](${SITE}/${e.feed}/${e.slug}.md) (${e.date})${e.summary ? `: ${e.summary.replace(/\s+/g, ' ')}` : ''}`),
		'',
	];
	return lines.join('\n');
}

function rss(episodes) {
	const items = episodes.slice(0, 50).map(e => `<item>
<title>${esc(`${e.show}: ${e.title}`)}</title>
<link>${SITE}/${e.feed}/${e.slug}/</link>
<guid isPermaLink="false">${esc(e.id)}</guid>
<pubDate>${new Date(e.published).toUTCString()}</pubDate>
<description>${esc([e.summary, ...(e.takeaways || []).map(t => '• ' + t)].filter(Boolean).join('\n'))}</description>
</item>`).join('\n');
	return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Podcast Transcripts</title>
<link>${SITE}/</link>
<description>Daily transcripts and takeaways from DevRel, devtools and AI-engineering podcasts.</description>
${items}
</channel></rss>
`;
}

async function write(rel, content) {
	const file = path.join(OUT, rel);
	await mkdir(path.dirname(file), { recursive: true });
	await writeFile(file, content);
}

const { feeds } = JSON.parse(await readFile(path.join(ROOT, 'feeds.json'), 'utf8'));
const lastRun = JSON.parse(await readFile(path.join(ROOT, 'data', 'last-run.json'), 'utf8').catch(() => 'null'));
const stale = staleFeeds(feeds, JSON.parse(await readFile(path.join(ROOT, 'data', 'feed-status.json'), 'utf8').catch(() => '{}')));
const episodes = await loadEpisodes();

await rm(path.join(ROOT, '_site'), { recursive: true, force: true });
await write('index.html', indexPage(episodes, feeds, lastRun, stale));
for (const feed of feeds) {
	const mine = episodes.filter(e => e.feed === feed.slug);
	if (mine.length) await write(`${feed.slug}/index.html`, showPage(feed, mine, stale.find(f => f.slug === feed.slug)));
}
for (const ep of episodes) {
	await write(`${ep.feed}/${ep.slug}/index.html`, episodePage(ep));
	await write(`${ep.feed}/${ep.slug}.md`, ep.md);
}
await write('llms.txt', llmsTxt(episodes, feeds));
await write('feed.xml', rss(episodes));
await write('index.json', JSON.stringify({
	updated: lastRun?.finished || null,
	staleFeeds: stale.map(f => ({ slug: f.slug, name: f.name, paused: f.paused, status: f.text })),
	episodes: episodes.map(({ transcript, md, ...m }) => ({ ...m, url: SITE + m.url.slice(BASE.length), markdown: SITE + m.mdUrl.slice(BASE.length) })),
}, null, 1));
console.log(`Built ${episodes.length} episodes into ${path.relative(ROOT, OUT)}/`);
