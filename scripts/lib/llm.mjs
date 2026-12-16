// OpenRouter calls: transcribe audio chunks, and summarize a transcript.
// One key (OPENROUTER_API_KEY) covers both.

// Summaries: cheap, good open-weight model, the same one Rhys's other projects
// use so results stay comparable. Picked 2026-11-22; price re-checked
// 2026-12-14 at $0.036 in / $0.50 out per million tokens. A day's summaries
// cost well under a cent.
export const SUMMARY_MODEL = 'deepseek/deepseek-v4.1-flash-1017';

// Transcription needs a model that takes audio. Tried in order, per 15-minute
// piece: a piece that errors, loops or comes back too short goes to the next.
// Picked 2026-12-15 after testing on real pieces (scratch test, 4 pieces):
// - qwen/qwen3.8-omni-flash (open weights): clean on all 4, about $0.005 per
//   15 minutes ($0.02 an hour). Slow (about 2 min a piece), so pieces run in
//   parallel.
// - google/gemini-3.5-flash-lite: about $0.06 an hour, looped on 1 of 4.
// - google/gemini-2.5-flash-lite: the first pick; looped on 2 of 4 and on most
//   long episodes in the first full run, so it is only the last resort.
export const TRANSCRIBE_MODELS = ['qwen/qwen3.8-omni-flash', 'google/gemini-3.5-flash-lite', 'google/gemini-2.5-flash-lite'];

const ENDPOINT = 'https://openrouter.ai/api/v1/chat/completions';

async function chat(body, { attempts = 3 } = {}) {
	const key = process.env.OPENROUTER_API_KEY;
	if (!key) throw new Error('OPENROUTER_API_KEY is not set');
	let lastError;
	for (let i = 0; i < attempts; i++) {
		try {
			const res = await fetch(ENDPOINT, {
				method: 'POST',
				headers: {
					Authorization: `Bearer ${key}`,
					'Content-Type': 'application/json',
					'HTTP-Referer': 'https://www.rhyslindmark.com/podcast-transcripts/',
					'X-Title': 'Podcast Transcripts',
				},
				body: JSON.stringify(body),
				signal: AbortSignal.timeout(300_000),
			});
			const json = await res.json().catch(() => ({}));
			if (!res.ok || json.error) throw new Error(`OpenRouter ${res.status}: ${JSON.stringify(json.error || json).slice(0, 300)}`);
			const text = json.choices?.[0]?.message?.content;
			if (!text) throw new Error(`OpenRouter returned no text: ${JSON.stringify(json).slice(0, 300)}`);
			return { text, usage: json.usage, model: json.model, finish: json.choices[0].finish_reason };
		} catch (err) {
			lastError = err;
			await new Promise(r => setTimeout(r, 2000 * (i + 1) ** 2));
		}
	}
	throw lastError;
}

export async function transcribeChunk({ model, mp3Base64, episode, part, parts }) {
	const prompt = [
		`Transcribe this audio verbatim. It is part ${part} of ${parts} of the podcast "${episode.show}", episode "${episode.title}".`,
		episode.description ? `Episode notes (use them only to spell names and terms correctly): ${episode.description.slice(0, 1500)}` : '',
		'Rules:',
		'- Start a new paragraph at each change of speaker, as "Name: words". Use real names when the audio or notes make them clear, otherwise "Host", "Guest", "Speaker 3".',
		'- Write what is said. Drop filler words (um, uh) and false starts, but do not paraphrase or summarize.',
		'- No timestamps, headings, notes or commentary. Skip ad reads and say [ad] once in their place.',
		'- If a part of the audio is music or silence, skip it.',
	].filter(Boolean).join('\n');
	const { text, usage, model: used, finish } = await chat({
		model,
		// Not 0: greedy decoding is what sends these models into loops.
		temperature: 0.3,
		max_tokens: 20000,
		messages: [{ role: 'user', content: [
			{ type: 'text', text: prompt },
			{ type: 'input_audio', input_audio: { data: mp3Base64, format: 'mp3' } },
		] }],
	});
	return { text: text.trim(), usage, model: used || model, finish };
}

// Labels like SPEAKER_01, Speaker 2, Host, Guest that a transcriber used
// when it did not know names.
export function genericLabels(transcript) {
	const found = new Set();
	// Two or three capitals are initials (SE Daily writes "JG:").
	for (const m of transcript.matchAll(/^((?:SPEAKER|Speaker)[ _]?\d+|Host|Guest|Guest \d+|[A-Z]{2,3}):/gm)) found.add(m[1]);
	return [...found];
}

export function applySpeakerNames(transcript, speakers = {}) {
	let out = transcript;
	for (const [label, name] of Object.entries(speakers)) {
		if (!name || !/^[\p{L}][\p{L} .'’-]{1,60}$/u.test(name) || /\band\b/i.test(name)) continue;
		const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
		out = out.replace(new RegExp(`^${escaped}:`, 'gm'), `${name}:`);
	}
	return out;
}

export async function summarize({ episode, transcript }) {
	const labels = genericLabels(transcript);
	const prompt = `You are writing a note that a developer-relations or developer-tools practitioner will skim to learn current best practice from a podcast episode.

Podcast: ${episode.show}
Episode: ${episode.title}
Published: ${episode.date}
Episode notes: ${(episode.description || '').slice(0, 2000)}

Transcript:
"""
${transcript.slice(0, 400_000)}
"""

Return JSON only, with these keys:
- "summary": 2-3 sentences on what the episode is about and who is speaking (name and company when known). Plain words.
- "takeaways": 4-8 concrete, specific practices or claims from the episode that someone could act on or check. Each one sentence, starting with the point itself, and naming who said it when that matters. No generic advice that could come from any episode.
- "topics": 2-5 lowercase topic tags, e.g. "devrel", "community", "docs", "developer marketing", "open source", "ai agents", "evals", "pricing", "hiring", "infrastructure".
- "guests": array of guest names (not the regular hosts), empty if unknown.
- "speakers": an object mapping each generic speaker label used in the transcript (${labels.length ? labels.join(', ') : 'none here'}) to one person's real name, only where the transcript or notes make it clear (for example the host introduces them). Leave out any label you are not sure of, and any label that more than one person speaks under. Empty object if there are no generic labels.`;
	// The model sometimes stops mid-JSON (it can spend tokens reasoning first),
	// so leave plenty of room and ask again if the JSON doesn't parse.
	let json, usage, lastError;
	for (let attempt = 1; attempt <= 3 && !json; attempt++) {
		const out = await chat({
			model: SUMMARY_MODEL,
			temperature: attempt === 1 ? 0.2 : 0.4,
			max_tokens: 8000,
			response_format: { type: 'json_object' },
			messages: [{ role: 'user', content: prompt }],
		});
		usage = out.usage;
		try {
			json = JSON.parse(out.text.trim().replace(/^```(?:json)?\s*|\s*```$/g, ''));
		} catch (err) {
			lastError = new Error(`summary JSON did not parse (finish: ${out.finish}, attempt ${attempt}): ${err.message}`);
		}
	}
	if (!json) throw lastError;
	// The model sometimes returns one string where a list was asked for.
	const list = x => (Array.isArray(x) ? x : x ? [x] : []);
	return {
		summary: String(json.summary || '').trim(),
		takeaways: list(json.takeaways).map(String).map(s => s.trim()).filter(Boolean).slice(0, 8),
		topics: [...new Set(list(json.topics).map(t => String(t).toLowerCase().trim()).filter(Boolean))].slice(0, 5),
		guests: list(json.guests).map(String).filter(Boolean),
		speakers: Object.fromEntries(Object.entries(json.speakers || {}).filter(([k]) => labels.includes(k)).map(([k, v]) => [k, String(v).trim()])),
		usage,
	};
}
