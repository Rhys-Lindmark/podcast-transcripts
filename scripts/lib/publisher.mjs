// Transcripts a publisher posts on its own site rather than in the feed:
// a "Transcript" section on the episode page (Heavybit, Latent Space posts)
// or a transcript file linked from it (Software Engineering Daily's .txt).
// Using these is free and closer to what was said than our own transcription.

import { decodeEntities } from './transcripts.mjs';

const strip = html => decodeEntities(String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// Leading timestamps publishers put on paragraphs: "0:00", "12:34", "[0:00:00]".
const dropTimestamp = s => s.replace(/^\[?\d{1,2}:\d{2}(?::\d{2})?\]?\s*/, '');

// SE Daily writes speakers in capitals ("ANNOUNCER:", "JG:"); show names as
// names, and leave initials as they are for the summary step to name.
const nameCase = s => s.replace(/^([A-Z][A-Z .'’-]{1,40}):/, (m, n) => (/^[A-Z]{2,3}$/.test(n) ? m : `${n.toLowerCase().replace(/(^|[\s.'’-])\p{L}/gu, c => c.toUpperCase())}:`));

// Links on a page that point at a transcript file.
export function transcriptLinks(html, base) {
	const out = [];
	for (const m of String(html).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
		const href = m[1].match(/href=["']([^"']+)["']/i)?.[1];
		if (!href || !/\.(txt|vtt|srt)(\?|$)/i.test(href)) continue;
		if (!/transcript/i.test(m[1] + m[2] + href)) continue;
		try { out.push(new URL(decodeEntities(href), base).href); } catch { /* bad URL */ }
	}
	return [...new Set(out)];
}

// The paragraphs after a heading that just says "Transcript", up to the next
// heading of the same level or the end of the article. Higher-level headings
// inside are kept going past: Heavybit splits its transcripts into <h2>
// chapters under an <h3> "Transcript".
export function transcriptAfterHeading(html) {
	const s = String(html);
	const heading = [...s.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].find(m => /^(full )?(episode )?transcript$/i.test(strip(m[2])));
	if (!heading) return '';
	const level = Number(heading[1]);
	let rest = s.slice(heading.index + heading[0].length);
	const end = rest.search(new RegExp(`<h${level}\\b|</(main|article)>|<footer\\b`, 'i'));
	if (end >= 0) rest = rest.slice(0, end);
	const paragraphs = [...rest.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)]
		.map(m => nameCase(dropTimestamp(strip(m[1]))))
		.filter(p => p && !/^(automatically transcribed|transcript generated)/i.test(p));
	return paragraphs.join('\n\n');
}

// A plain-text transcript file, e.g. SE Daily's
// "[0:00:00] ANNOUNCER: words" lines with blank separator lines.
export function normalizeTextTranscript(body) {
	return String(body)
		.replace(/\r/g, '')
		.replace(/ |�/g, ' ')
		.split('\n')
		.map(l => nameCase(dropTimestamp(l.trim())))
		.filter(l => l && !/^EPISODE \d+$/i.test(l) && !/^\[[A-Z ]+\]$/.test(l) && !/^end$/i.test(l))
		.join('\n\n');
}

// Text files are often Windows-1252, not UTF-8.
export function decodeText(buffer) {
	const utf8 = new TextDecoder('utf-8').decode(buffer);
	return utf8.includes('�') ? new TextDecoder('windows-1252').decode(buffer) : utf8;
}

export const sameTitle = (a, b) => {
	const norm = t => decodeEntities(String(t)).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();
	const x = norm(a), y = norm(b);
	return Boolean(x && y) && (x === y || (Math.min(x.length, y.length) >= 25 && (x.startsWith(y) || y.startsWith(x))));
};
