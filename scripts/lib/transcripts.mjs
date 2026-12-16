// Turn the transcript formats podcast hosts publish (<podcast:transcript>:
// VTT, SRT, Podcasting 2.0 JSON, HTML, plain text) into one shape: speaker
// turns as "Speaker: text" paragraphs, without timestamps.

// Best first. JSON and VTT keep speaker names most often; HTML pages are
// sometimes a whole web page around the transcript, so they come last.
const PREFERENCE = ['application/json', 'text/vtt', 'application/x-subrip', 'application/srt', 'text/plain', 'text/html'];

export function pickTranscript(tags) {
	const list = [...tags].filter(t => t?.url);
	list.sort((a, b) => rank(a.type) - rank(b.type));
	return list;
}

function rank(type = '') {
	const i = PREFERENCE.indexOf(type.toLowerCase().split(';')[0].trim());
	return i === -1 ? PREFERENCE.length : i;
}

export function normalizeTranscript(body, type = '') {
	const t = type.toLowerCase();
	const trimmed = body.trim();
	if (t.includes('json') || trimmed.startsWith('{')) {
		try { return fromSegments(JSON.parse(trimmed).segments || []); } catch { /* fall through */ }
	}
	if (t.includes('vtt') || trimmed.startsWith('WEBVTT')) return fromCues(trimmed);
	if (t.includes('subrip') || t.includes('srt') || /^\d+\s*\r?\n\d\d:\d\d/.test(trimmed)) return fromCues(trimmed);
	if (t.includes('html') || /^<(!doctype|html|div|p|body)/i.test(trimmed)) return fromHTML(trimmed);
	return tidy(trimmed);
}

// Podcasting 2.0 JSON: { segments: [{ speaker, startTime, endTime, body }] }
function fromSegments(segments) {
	return mergeTurns(segments.map(s => ({ speaker: (s.speaker || '').trim(), text: String(s.body || '').trim() })));
}

// VTT and SRT. Speakers appear as <v Name>text</v> in VTT, or "Name: text".
function fromCues(text) {
	const turns = [];
	for (const block of text.replace(/\r/g, '').split(/\n{2,}/)) {
		const lines = block.split('\n').filter(l => l.trim() && !/-->/.test(l) && !/^\d+$/.test(l.trim()) && !/^(WEBVTT|NOTE|STYLE|REGION)/.test(l));
		if (!lines.length) continue;
		let joined = lines.join(' ');
		let speaker = '';
		const v = joined.match(/<v(?:\.[^ >]+)?\s+([^>]+)>/);
		if (v) speaker = v[1].trim();
		joined = joined.replace(/<[^>]+>/g, '').trim();
		if (!speaker) {
			const m = joined.match(/^([A-Z][\w .'’-]{1,40}):\s+(.*)$/);
			if (m) { speaker = m[1]; joined = m[2]; }
		}
		if (joined) turns.push({ speaker, text: decodeEntities(joined) });
	}
	return mergeTurns(turns);
}

function fromHTML(html) {
	const body = html
		.replace(/<(script|style|nav|header|footer)[\s\S]*?<\/\1>/gi, '')
		.replace(/<br\s*\/?>/gi, '\n')
		.replace(/<\/(p|div|h\d|li|cite|dt|dd)>/gi, '\n\n')
		.replace(/<[^>]+>/g, '');
	return tidy(decodeEntities(body));
}

// Consecutive cues from one speaker become one paragraph.
function mergeTurns(turns) {
	const out = [];
	for (const { speaker, text } of turns) {
		if (!text) continue;
		const last = out[out.length - 1];
		if (last && (last.speaker === speaker || !speaker)) last.text += ' ' + text;
		else out.push({ speaker, text });
	}
	// Without any speaker names, cues would merge into one wall of text;
	// break it into paragraphs of about 120 words instead.
	if (out.length === 1 && !out[0].speaker) return paragraphs(out[0].text);
	return out.map(t => (t.speaker ? `${t.speaker}: ${t.text}` : t.text).replace(/\s+/g, ' ').trim()).join('\n\n');
}

function paragraphs(text, size = 120) {
	const sentences = text.replace(/\s+/g, ' ').match(/[^.!?]+[.!?]+["’”]?\s*|[^.!?]+$/g) || [text];
	const out = [];
	let cur = '';
	for (const s of sentences) {
		cur += s;
		if (cur.split(' ').length >= size) { out.push(cur.trim()); cur = ''; }
	}
	if (cur.trim()) out.push(cur.trim());
	return out.join('\n\n');
}

function tidy(text) {
	return text.replace(/\r/g, '').replace(/[ \t]+/g, ' ').replace(/\n[ \t]+/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function decodeEntities(s) {
	return s
		.replace(/&nbsp;/g, ' ')
		.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
		.replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
		.replace(/&quot;/g, '"').replace(/&apos;|&#39;/g, "'").replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘')
		.replace(/&rdquo;/g, '”').replace(/&ldquo;/g, '“').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…')
		.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

export function wordCount(text) {
	return (text.match(/\S+/g) || []).length;
}

// Share of 8-word runs that already appeared earlier in the text. Real speech
// scores 0-2%; a transcriber stuck in a loop ("the, uh, the, uh, ...") or
// repeating whole passages scores far higher.
export function repeatShare(text) {
	const w = String(text).toLowerCase().split(/\s+/).filter(Boolean);
	if (w.length < 50) return 0;
	const seen = new Set();
	let repeats = 0;
	for (let i = 0; i + 8 <= w.length; i++) {
		const k = w.slice(i, i + 8).join(' ');
		if (seen.has(k)) repeats++;
		else seen.add(k);
	}
	return repeats / w.length;
}

// Why a transcribed piece of audio should be thrown away, or '' if it looks
// like real speech. People speak about 120-220 words a minute.
export function transcriptProblem(text, minutes, finish) {
	const words = wordCount(text);
	if (finish === 'length') return 'hit the output limit (usually a loop)';
	if (minutes > 2 && words < minutes * 40) return `too short (${words} words for ${minutes.toFixed(1)} min)`;
	if (minutes > 2 && words > minutes * 300) return `too long (${words} words for ${minutes.toFixed(1)} min, usually a loop)`;
	const rep = repeatShare(text);
	if (rep > 0.08) return `repeats itself (${Math.round(rep * 100)}% repeated)`;
	return '';
}

// Pieces transcribed separately may call one person "Brian" in one place and
// "Brian Douglas" in another. Use the full name when exactly one matches.
export function unifySpeakerNames(transcript) {
	const labels = [...new Set([...transcript.matchAll(/^([\p{L}][\p{L} .'’"“”-]{0,60}):/gmu)].map(m => m[1]))];
	let out = transcript;
	for (const short of labels.filter(l => !l.includes(' '))) {
		// "Jess" also matches 'Jessica "Jess" Kerr'.
		const word = new RegExp(`(^|[\\s"“])${short}($|[\\s"”])`, 'u');
		const full = labels.filter(l => l !== short && l.includes(' ') && word.test(l));
		if (full.length === 1) out = out.replace(new RegExp(`^${short}:`, 'gmu'), () => `${full[0]}:`);
	}
	return out;
}
