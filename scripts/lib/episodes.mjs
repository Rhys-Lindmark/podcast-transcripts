// One Markdown file per episode: transcripts/<show>/<date>-<slug>.md
//
// The front matter is JSON between --- lines (JSON is valid YAML, so GitHub
// and static-site tools still read it), then a readable body: summary,
// takeaways, transcript. The body below "## Transcript" is the transcript.

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const TRANSCRIPT_HEADING = '\n## Transcript\n\n';

export function slugify(s) {
	const full = String(s)
		.normalize('NFKD').replace(/[̀-ͯ]/g, '')
		.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
	// Cut long titles at a word boundary.
	const cut = full.length > 70 ? full.slice(0, 70).replace(/-[^-]*$/, '') : full;
	return cut || 'episode';
}

export function episodePath(root, meta) {
	return path.join(root, 'transcripts', meta.feed, `${meta.slug}.md`);
}

export function formatDuration(seconds) {
	if (!seconds) return '';
	const h = Math.floor(seconds / 3600), m = Math.round((seconds % 3600) / 60);
	return h ? `${h} h ${m} min` : `${m} min`;
}

export function renderMarkdown(meta, transcript) {
	const lines = [
		'---',
		JSON.stringify(meta, null, 2),
		'---',
		'',
		`# ${meta.title}`,
		'',
		`**${meta.show}** · ${meta.date}${meta.duration ? ` · ${formatDuration(meta.duration)}` : ''} · [Original episode](${meta.link || meta.audio})`,
		'',
	];
	if (meta.summary) lines.push('## Summary', '', meta.summary, '');
	if (meta.takeaways?.length) lines.push('## Takeaways', '', ...meta.takeaways.map(t => `- ${t}`), '');
	lines.push(`<sub>Transcript: ${meta.transcriptSource}. ${meta.summary ? `Summary and takeaways written by ${meta.summaryModel}. ` : ''}Machine-made, so check quotes against the episode.</sub>`);
	return lines.join('\n') + '\n' + TRANSCRIPT_HEADING + transcript.trim() + '\n';
}

export async function writeEpisode(root, meta, transcript) {
	const file = episodePath(root, meta);
	await mkdir(path.dirname(file), { recursive: true });
	await writeFile(file, renderMarkdown(meta, transcript));
	return file;
}

export function parseEpisode(md) {
	const m = md.match(/^---\n([\s\S]*?)\n---\n/);
	if (!m) throw new Error('no front matter');
	const meta = JSON.parse(m[1]);
	const at = md.indexOf(TRANSCRIPT_HEADING);
	const transcript = at === -1 ? '' : md.slice(at + TRANSCRIPT_HEADING.length).trim();
	return { meta, transcript };
}

export async function readEpisode(file) {
	return parseEpisode(await readFile(file, 'utf8'));
}
