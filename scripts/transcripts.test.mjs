import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTranscript, pickTranscript, repeatShare, transcriptProblem, unifySpeakerNames } from './lib/transcripts.mjs';
import { parseEpisode, renderMarkdown, slugify } from './lib/episodes.mjs';
import { applySpeakerNames, genericLabels } from './lib/llm.mjs';
import { transcriptAfterHeading, transcriptLinks, normalizeTextTranscript, sameTitle } from './lib/publisher.mjs';

test('VTT voice tags become speaker turns and same-speaker cues merge', () => {
	const vtt = `WEBVTT

1
00:00:00.000 --> 00:00:02.000
<v Ada Lovelace>Hello there.</v>

2
00:00:02.000 --> 00:00:04.000
<v Ada Lovelace>Still me.</v>

3
00:00:04.000 --> 00:00:06.000
<v Bob>Hi &amp; welcome.</v>`;
	assert.equal(normalizeTranscript(vtt, 'text/vtt'), 'Ada Lovelace: Hello there. Still me.\n\nBob: Hi & welcome.');
});

test('SRT with "Name:" prefixes', () => {
	const srt = `1\n00:00:00,000 --> 00:00:01,000\nJane: First line\n\n2\n00:00:01,000 --> 00:00:02,000\nSam: Second`;
	assert.equal(normalizeTranscript(srt, 'application/x-subrip'), 'Jane: First line\n\nSam: Second');
});

test('Podcasting 2.0 JSON segments', () => {
	const json = JSON.stringify({ version: '1.0.0', segments: [{ speaker: 'A', body: 'one' }, { speaker: 'A', body: 'two' }, { speaker: 'B', body: 'three' }] });
	assert.equal(normalizeTranscript(json, 'application/json'), 'A: one two\n\nB: three');
});

test('JSON is preferred over VTT, HTML last', () => {
	const order = pickTranscript([{ url: 'h', type: 'text/html' }, { url: 'v', type: 'text/vtt' }, { url: 'j', type: 'application/json' }]).map(t => t.url);
	assert.deepEqual(order, ['j', 'v', 'h']);
});

test('generic speaker labels are replaced only at the start of a turn', () => {
	const t = 'SPEAKER_01: hi\n\nSPEAKER_02: he said SPEAKER_01: no';
	assert.deepEqual(genericLabels(t), ['SPEAKER_01', 'SPEAKER_02']);
	assert.equal(applySpeakerNames(t, { SPEAKER_01: 'Ana', SPEAKER_02: '<b>x</b>' }), 'Ana: hi\n\nSPEAKER_02: he said SPEAKER_01: no');
});

test('episode Markdown round-trips', () => {
	const meta = { id: 'x', feed: 'f', show: 'S', title: 'T', date: '2026-12-01', slug: '2026-12-01-t', link: 'https://e', transcriptSource: 'feed', summary: 'Sum.', takeaways: ['Do a thing.'], summaryModel: 'm' };
	const { meta: back, transcript } = parseEpisode(renderMarkdown(meta, 'A: hello\n\nB: bye'));
	assert.deepEqual(back, meta);
	assert.equal(transcript, 'A: hello\n\nB: bye');
});

test('slugs are ascii and cut at a word', () => {
	assert.equal(slugify('Héllo & Wörld: 🔬 AI'), 'hello-and-world-ai');
	assert.ok(slugify('word '.repeat(40)).length <= 70);
	assert.ok(!slugify('word '.repeat(40)).endsWith('-'));
});

test('loops and cut-off pieces are caught, real speech passes', () => {
	const speech = Array.from({ length: 300 }, (_, i) => `word${i}`).join(' ');
	assert.equal(transcriptProblem(speech, 2, 'stop'), '');
	assert.match(transcriptProblem(speech + ' the, uh,'.repeat(200), 2, 'stop'), /repeats itself/);
	assert.match(transcriptProblem(speech, 15, 'stop'), /too short/);
	assert.match(transcriptProblem(speech, 2, 'length'), /output limit/);
	assert.ok(repeatShare(speech) === 0);
});

test('a label is never given two people\'s names', () => {
	assert.equal(applySpeakerNames('Host: hi', { Host: 'Ken Rimple and Jessica Kerr' }), 'Host: hi');
	assert.equal(applySpeakerNames('Host: hi', { Host: 'Jessica Kerr' }), 'Jessica Kerr: hi');
});

test('first-name labels join the one matching full name', () => {
	assert.equal(unifySpeakerNames('Brian: a\n\nBrian Douglas: b\n\nJo: c'), 'Brian Douglas: a\n\nBrian Douglas: b\n\nJo: c');
	assert.equal(unifySpeakerNames('Ann: a\n\nAnn Lee: b\n\nAnn Ray: c'), 'Ann: a\n\nAnn Lee: b\n\nAnn Ray: c');
	assert.equal(unifySpeakerNames('Jess: a\n\nJessica "Jess" Kerr: b'), 'Jessica "Jess" Kerr: a\n\nJessica "Jess" Kerr: b');
});

test('publisher transcript: section after a "Transcript" heading', () => {
	const html = `<h2>Show notes</h2><p>Links</p><div><h3 class="x">Transcript</h3></div>
		<p><strong>Obie Fernandez:</strong> Hello there.</p><p><b>0:00</b> Next bit &amp; more.</p>
		<h2>Chapter two</h2><p>Still the transcript.</p><p><i>Automatically transcribed from the revised edit.</i></p><h3>More episodes</h3><p>Not this</p>`;
	assert.equal(transcriptAfterHeading(html), 'Obie Fernandez: Hello there.\n\nNext bit & more.\n\nStill the transcript.');
	assert.equal(transcriptAfterHeading('<h2>Notes</h2><p>x</p>'), '');
});

test('publisher transcript: linked .txt file, SE Daily style', () => {
	const html = '<a class="b" href="https://e.com/wp-content/uploads/SED1974-HackerRank.txt" download><span>Download the transcript</span></a><a href="/notes.txt">Notes</a>';
	assert.deepEqual(transcriptLinks(html, 'https://e.com/p/'), ['https://e.com/wp-content/uploads/SED1974-HackerRank.txt']);
	const body = 'EPISODE 1974\n�\n[INTRODUCTION]\n�\n[0:00:00] ANNOUNCER: The interview.\n�\n[0:01:02] JOSH GOLDBERG: Welcome.\n[END]';
	assert.equal(normalizeTextTranscript(body), 'Announcer: The interview.\n\nJosh Goldberg: Welcome.');
	assert.ok(sameTitle('⚡ Silicon Valley Is Reward Hacking — Jessy Huang', 'Silicon Valley is Reward Hacking - Jessy Huang'));
	assert.ok(!sameTitle('Episode 1', 'Episode 12'));
});
