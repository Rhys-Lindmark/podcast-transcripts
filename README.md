# Podcast Transcripts

Full transcripts, summaries and takeaways from DevRel, developer-tools and AI-engineering podcasts, updated every day.

**Read it:** [rhyslindmark.com/podcast-transcripts](https://www.rhyslindmark.com/podcast-transcripts/)

A lot of what practitioners know only gets said out loud, on podcasts. Most shows publish no transcript, so that knowledge is invisible to search and to the agents people now ask first. This repo turns each new episode into text that people can skim and agents can read.

## How it works

Once a day, a GitHub Action ([`daily.yml`](.github/workflows/daily.yml)):

1. Reads each RSS feed in [`feeds.json`](feeds.json) and finds episodes from the last 30 days that aren't here yet.
2. Gets a transcript:
   - the show's own transcript, if the feed publishes one (`<podcast:transcript>`: JSON, VTT, SRT, HTML or text). Free.
   - else the publisher's transcript on its own site: a transcript file linked from the episode page (Software Engineering Daily), a "Transcript" section on the page (Heavybit), or the matching newsletter post (Latent Space, via `postsFeed` in `feeds.json`). Free, and checked for length and loops like our own.
   - otherwise it downloads the audio, cuts it into 15-minute pieces with ffmpeg and transcribes them with Qwen3.8 Omni Flash (open weights) through OpenRouter, about $0.02 per hour of audio. Each piece is checked for transcription loops and cut-off text, and a bad piece is redone with a Gemini Flash Lite model. Each run is capped at 240 minutes of audio, so at most about $0.16 a day.
3. Summarizes it with DeepSeek V4.1 Flash: a short summary, 4–8 concrete takeaways, topic tags, and real names for generic speaker labels like `SPEAKER_01`.
   If a feed refuses a request (Substack sometimes sends GitHub's servers a 403), the run waits and asks again, at most twice. A feed that hasn't loaded for over a day gets a visible "Not updating" line on the site and in `index.json`, and "Paused" after a week, so a show can't go stale quietly. When each feed last loaded is in [`data/feed-status.json`](data/feed-status.json).
4. Commits one Markdown file per episode to [`transcripts/`](transcripts/), builds the static site and deploys it to GitHub Pages. rhyslindmark.com proxies `/podcast-transcripts/` to it.

Failures retry on the next run, up to 3 times. Episodes that didn't fit in a run's audio cap wait for the next day. Each run's result is in [`data/last-run.json`](data/last-run.json) and the Action's summary.

## For agents

- [`llms.txt`](https://www.rhyslindmark.com/podcast-transcripts/llms.txt): every episode with a one-line summary and a link to its Markdown.
- [`index.json`](https://www.rhyslindmark.com/podcast-transcripts/index.json): metadata, summaries and takeaways for every episode.
- Every episode page has a `.md` twin: the same URL with `.md` instead of the trailing `/`. Front matter is JSON.
- [RSS](https://www.rhyslindmark.com/podcast-transcripts/feed.xml) of new episodes with their takeaways.

## Also see

AI Engineer conference talks, with transcripts, are at [ai.engineer/data](https://ai.engineer/data) (JSON/CSV, and an MCP at [ai.engineer/mcp](https://ai.engineer/mcp)). They aren't repeated here.

## Add a show

Add `{ "slug", "name", "url" }` to [`feeds.json`](feeds.json) and push. Or [open an issue](https://github.com/Rhys-Lindmark/podcast-transcripts/issues).

If you host a show listed here and want it removed, open an issue and it will come down.

## Run it locally

```sh
npm install
OPENROUTER_API_KEY=... node scripts/fetch.mjs   # without a key: feed transcripts only, no summaries
node scripts/build.mjs                          # writes _site/podcast-transcripts/
npm test
```

Options: `LOOKBACK_DAYS`, `MAX_AUDIO_MINUTES`, `MAX_EPISODES`, `ONLY_FEED=<slug>`.

Transcripts and summaries are machine-made. Check quotes against the original episode, which every page links to.
