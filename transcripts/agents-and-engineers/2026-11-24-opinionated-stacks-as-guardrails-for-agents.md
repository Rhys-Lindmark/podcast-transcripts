---
{
  "id": "7d5fbf70e000bf50",
  "feed": "agents-and-engineers",
  "show": "Agents and Engineers",
  "title": "Opinionated Stacks as Guardrails for Agents",
  "date": "2026-11-24",
  "published": "2026-11-24T09:00:00.000Z",
  "link": "https://agentsandengineers.com/episodes/0026-opinionated-stacks-as-guardrails-for-agents/",
  "audio": "https://media.transistor.fm/60489433/3bfda90b.mp3",
  "duration": 3821,
  "description": "David Beale is a Chicago-based application and cloud developer with 20 years of production experience across Rails, DevOps, site reliability, and CTO roles. A veteran of Glossier, Kustomer, and Etsy, he now focuses on agentic systems and context engineering—building Neckbeard, an agent plugin that scaffolds cloud infrastructure from a versioned module catalog—and authored an O'Reilly report on context engineering for observability. Dan and David discuss Neckbeard, an opinionated set of DevOps and SRE skills paired with an OpenTofu library, and why opinionated frameworks and languages such as Elixir and Phoenix act as guardrails for coding agents. David walks through his workflow, from Obsidian notes and ChatGPT prompts to Codex and Claude reviewing each other's commits, with a human still reading every change. They also cover durable execution with Temporal, the history of containers and CI, the future of DevOps, and context engineering for observability with OpenTelemetry and Honeycomb. The conversation closes on the stakes for the profession—including skepticism about measuring output in PRs, the missing bottom rungs for junior developers, and why David would point students toward math and philosophy. Full episode notes Transcript Chapters (00:00) - Neckbeard and twenty years of DevOps in a plugin (02:39) - Vercel, Temporal, and functional languages (07:25) - From Rails to Elixir and Phoenix (10:38) - Why frameworks matter more with agents (14:58) - Token costs and prompting from Obsidian (17:18) - Codex and Claude reviewing each other (20:53) - CI, trunk-based deployment, and Etsy (24:34) - Subversion, Vagrant, Docker, and BSD jails (27:36) - DevOps won, and playing the instruments (29:13) - Drumming and the Chicago scene (30:46) - What comes next for DevOps (33:34) - Context engineering for observability (40:16) - AI as executive assistant and the project agent (46:10) - Thousands of PRs and the case against more code (49:18) - Retaining value and rebuilding the bottom rungs (55:57) - What to study in the agentic era ⠀ Links from the show -------------------- Neckbeard OpenTofu Temporal Elixir Phoenix BEAM Hologram Next.js Flyte Obsidian Vagrant FreeBSD jail Trunk-based development Kong LangChain OpenTelemetry Honeycomb Mezmo Aura Dynatrace Grafana Larry Wall Pareto principle Tortoise ⠀ Guests ------- David Beale, Principal Founding Engineer, Stock Website LinkedIn GitHub Twitter Instagram ⠀ Follow the podcast ------------------- LinkedIn Threads Instagram TikTok ⠀ Follow Dan Gerlanc ------------------- X LinkedIn Threads Bluesky",
  "transcriptSource": "feed (text/vtt)",
  "words": 10648,
  "slug": "2026-11-24-opinionated-stacks-as-guardrails-for-agents",
  "summary": "David Beale — a Chicago application and cloud developer with 20 years in Rails, DevOps, SRE, and CTO work, now a founding engineer at Stock — talks with host Dan Gerlanc about Neckbeard, his agent plugin that pairs opinionated DevOps/SRE skills with an OpenTofu module library to take an app from code to running infrastructure. The conversation covers why opinionated languages and frameworks like Elixir and Phoenix act as guardrails for coding agents, his Obsidian-to-ChatGPT-to-Codex/Claude workflow with cross-agent review, context engineering for observability, and the profession's stakes around output metrics and junior developers.",
  "takeaways": [
    "Neckbeard is an opinionated DevOps/SRE skill plugin (works with Claude, Codex, Cursor) plus an OpenTofu HCL library that has the agent read the app, generate deployment configs, provision infrastructure, and estimate costs before provisioning.",
    "David Beale drafts every prompt by hand in a daily Obsidian note, then pastes it into ChatGPT to restructure into a well-formed prompt before handing it to Codex or Claude.",
    "He enforces cross-agent review with git pre-commit hooks: whichever agent made the commit, the hook triggers the other agent (Codex vs. Claude) to review it, and he still reads every delta himself.",
    "He splits work into tranches and alternates roles — Codex coding with Claude reviewing, then a Claude-driven refactor, then Claude coding with Codex reviewing.",
    "His harness is AGENTS.md at the repo level plus Makefiles inside the repo; a Claude Project 'project agent' splits a prompt into tranches and writes them as tables into Notion, which the coding agents treat as source of truth (he moved off GitHub issues so non-engineers could read them).",
    "Beale argues language and framework choice matters more, not less, with agents: Elixir and Phoenix have essentially one way to do things, so agents stay on track — 'I think of my agents as sheep' and he is the shepherd.",
    "He builds with OpenTelemetry from the start and uses Honeycomb at Stock, whose in-app chat does root-cause analysis on traces; he says LLMs are good at catching the easy stuff humans overlook, like a typo behind a false alarm.",
    "Beale is skeptical of PR-count productivity claims: if you ship 2,000 PRs a month you should be paid four times as much, and he cites Larry Wall's line about eating a hundred pounds of shoe leather versus a five-ounce filet mignon."
  ],
  "topics": [
    "ai agents",
    "infrastructure",
    "devops",
    "observability",
    "hiring"
  ],
  "guests": [
    "David Beale"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Opinionated Stacks as Guardrails for Agents

**Agents and Engineers** · 2026-11-24 · 1 h 4 min · [Original episode](https://agentsandengineers.com/episodes/0026-opinionated-stacks-as-guardrails-for-agents/)

## Summary

David Beale — a Chicago application and cloud developer with 20 years in Rails, DevOps, SRE, and CTO work, now a founding engineer at Stock — talks with host Dan Gerlanc about Neckbeard, his agent plugin that pairs opinionated DevOps/SRE skills with an OpenTofu module library to take an app from code to running infrastructure. The conversation covers why opinionated languages and frameworks like Elixir and Phoenix act as guardrails for coding agents, his Obsidian-to-ChatGPT-to-Codex/Claude workflow with cross-agent review, context engineering for observability, and the profession's stakes around output metrics and junior developers.

## Takeaways

- Neckbeard is an opinionated DevOps/SRE skill plugin (works with Claude, Codex, Cursor) plus an OpenTofu HCL library that has the agent read the app, generate deployment configs, provision infrastructure, and estimate costs before provisioning.
- David Beale drafts every prompt by hand in a daily Obsidian note, then pastes it into ChatGPT to restructure into a well-formed prompt before handing it to Codex or Claude.
- He enforces cross-agent review with git pre-commit hooks: whichever agent made the commit, the hook triggers the other agent (Codex vs. Claude) to review it, and he still reads every delta himself.
- He splits work into tranches and alternates roles — Codex coding with Claude reviewing, then a Claude-driven refactor, then Claude coding with Codex reviewing.
- His harness is AGENTS.md at the repo level plus Makefiles inside the repo; a Claude Project 'project agent' splits a prompt into tranches and writes them as tables into Notion, which the coding agents treat as source of truth (he moved off GitHub issues so non-engineers could read them).
- Beale argues language and framework choice matters more, not less, with agents: Elixir and Phoenix have essentially one way to do things, so agents stay on track — 'I think of my agents as sheep' and he is the shepherd.
- He builds with OpenTelemetry from the start and uses Honeycomb at Stock, whose in-app chat does root-cause analysis on traces; he says LLMs are good at catching the easy stuff humans overlook, like a typo behind a false alarm.
- Beale is skeptical of PR-count productivity claims: if you ship 2,000 PRs a month you should be paid four times as much, and he cites Larry Wall's line about eating a hundred pounds of shoe leather versus a five-ounce filet mignon.

<sub>Transcript: feed (text/vtt). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Dan Gerlanc: Getting an application running is easier than ever. Getting it ready for production still requires decisions about infrastructure, deployment, cost, and reliability. Drawing on his twenty years of experience in DevOps and site reliability, today's guest built an agent plugin called Neckbeard to help with that work. Welcome to Agents and Engineers. I'm your host, Dan Gerlanc. Today's guest is David Beale. David is a Chicago-based application and cloud developer with 20 years of experience in production systems, spanning Rails, DevOps, site reliability, and occasional CTO work. He previously worked at Glossier, Customer, and Etsy. He is the author of an O'Reilly report on context engineering for observability. In this episode we discuss how Neckbeard uses an opinionated collection of skills and infrastructure code to help deploy applications, how David turns his notes into project plans and coding tasks while keeping oversight at each step, and how language models can help engineers investigate errors and find their root causes. Enjoy the show. David, great to have you on today. Welcome to the show.

David Beale: So happy to be here.

Dan Gerlanc: So let's start with a project that you've created recently. Neckbeard. Tell me about

David Beale: Neckbeard.

Dan Gerlanc: it.

David Beale: Yeah, so uh Neckbeard is uh it's a plug-in and you know right now it works with Claude and Codex and Cursor, but you could really make it work with any agent you wanted or any harness rather. Um but it's an opinionated collection of skills um around DevOps and SRE. There's also a library of OpenTofu like HCL code. Um Basically just I've found that LLMs are really good at writing code, you know, application code. And and they're pretty good at infrastructure, but they're not great. And um I'm finding that, you know, opinionated frameworks and and programming languages and and everything else are are really the I think the first step to like really mastering context engineering. And so that was really sort of my uh my goal with Neckbeard is to just put the past twenty years of my career into a into a plug in.

Dan Gerlanc: The focus is principally on infra or SRE.

David Beale: Yeah, yeah. So you know, the idea is to take applications from code to running infrastructure. So it uses your agents to understand the application, to generate deployment configurations, provision the infrastructure, and estimate costs before it's done that. So, you know, the idea is like I think I see a lot of parallels to right now and like twenty thirteen, twenty fourteen. Um I that was around the time that my career really kind of kicked into gear. I moved to New York and I had been like a pretty mediocre like PHP Ruby on Rails developer up to that point, but I had pretty okay Linux chops. So I moved to New York and bombed a couple job interviews and quickly realized like this cloud thing, like I think I can do that. So I had the Ruby chops and sort of just rebranded myself as a DevOps engineer and I was very quickly employed. And the reason for that is there was so many like Techstars and YC and other incubator startups that had built their proof of concept and deployed it to Heroku or you know, something to that effect. There was a few back in the day, but Heroku was definitely the one. And uh and now they're spitting in most of their, you know, pre seed or seed round on Heroku costs. I see that same thing happening with like Vercel and Supabase and all these like really easy, you know, vibe code your app and deploy it and you know it's just up and running. Um I think it's great and I love that that's there. But what what happens when you really want to productionize it? And that's sort of the point of Neckbeard.

Dan Gerlanc: So do you think once companies have their initial product market fit or systems built out that they should be moving from something like Vercel to a more traditional cloud provider like AWS or GCP?

David Beale: You know, it's interesting. Um there's a lot of cool stuff happening. Uh I'm particularly interested in uh temporal. You know, I'm a I'm an Elixir guy now and I really love the beam and kinda how it works. Um you know, pure functions. And temporal's kinda like that, right? It's sort of these like functional overlays that you can run on top of LLMs. Um obviously everything's not gonna be LLM based, but I think a lot of things will be. Um so Yeah, I mean right now, based on like this is the traditional way to pr productionize like a web application, I would think that Vercel would be difficult to scale on, you know, in in sort of a traditional production environment. I've never tried doing it. Um I also, you know, think there's a lot of limitations with, you know, Next.js and sort of these like front end only applications. Um but You know, with things like Temporal and and some some of the other sort of neo cloud and like, you know, there's all these like kind of headless API plays now and then you have uh other companies, like you might just be able to like piece something together with all these disparate parts and not even need a thing like Neckbeard, but I don't know. This is what I know, so this is sort of how I I'm approaching it.

Dan Gerlanc: And and temporal are you talking about the durable state sys workflow system?

David Beale: Yeah. And and it's interesting because, you know, as a as a person who's been pretty bullish on Elixir and Phoenix for the past like seven or eight years, it's like, yeah, that's kind of what Erlang and the Beam is built on.

Dan Gerlanc: Yeah, I think that's there's definitely been a lot of interest in these durable state frameworks. I know there's temporal, I think there's another open source one I'm forgetting the name of, and then even things that were maybe more traditional workflow management systems like Flyte, Union, they also support durable execution. So it's definitely an area that's having a a renaissance right now, I think.

David Beale: Let's go, man. You know, I I think that now is really the time for functional programming languages. You know, the the the kinda rub against that it was is that it's hard to find people that know them well. But now we have agents that know them extremely well. And uh I think that it allows for more durable and predictable code, which is is what I'm I'm trying to accomplish. And and that's, you know, whether writing it myself and building it or using something like temporal or an open source equivalent thereof.

Dan Gerlanc: So you said now you're mostly working with the Erlang beam stack with Elixir, right?

David Beale: I am, yeah.

Dan Gerlanc: is the how did you get into starting to use that?

David Beale: Yeah, well I will say neckbeard is written in Go. Um, so but my my full-time day job, I'm a founding engineer of a startup here in Chicago, and uh I wrote all of that in in Phoenix and Elixir. So um I've been writing code for about twenty-seven years, which is crazy. I wrote my first couple lines of Python in nineteen ninety-nine, and I didn't really do a ton with it until I'd say like two thousand seven, two thousand eight, when a lot of my friends were getting graphic design degrees and they were getting work and they had, you know, WordPress sites and little e-commerce things or whatever, a website for a restaurant or a dentist office. And uh I just I I don't even know how I discovered Ruby on Rails, but I picked it up pretty early on and it was just so easy to like get from like idea to prototype that I just was like, okay, this is it. And that's that's pretty much all I messed with from you know 2007, 2008 until I moved to New York in 2014 and kind of pivoted into DevOps. But, you know, I was working on a Rails app a year and a half ago for f a full time job. So, you know, very fresh in my career. Um in twenty eighteen I was introduced to um Phoenix and Elixir. And so I had already, you know, I grew up in a part of Virginia that was very close to um an Ericsson facility. And there was just a weird like Ericsson vibe sort of within tech. And for some reason I had gotten my hands on an Erlang book in like high school. So I was like familiar with the concept of of functional programming. But

Dan Gerlanc: just leaving you know how they have those little outdoor library things people have in their yards? They just had those around with Erlang books just in case.

David Beale: Yeah, yeah. Just in case. We gotta make sure the next generation knows Erlang. Um But yeah, you know, I'd uh aside from from that, I played around with like a little bit of closure when that was super hip. And I'd tried just for like genius points to learn Haskell, but it never made a ton of sense to me. But Elixir, you know, it it it really looks like Ruby. It doesn't look that different from Ruby. It looks like Ruby that like you can do weird functional stuff with, which once you do that a little bit, you realize it's not that weird. And, you know, I could pretty much map everything that I do in Elixir to object-oriented programming. Um, I think that you could probably get a Ruby developer or a Python developer up to speed in Elixir in like a week. But the benefits of it, especially with Phoenix, are incredible. So yeah, long-winded Like everybody I mean, yeah, literally ninety percent of people that use Phoenix probably came from Rails and I'm one of those people.

Dan Gerlanc: Do you think in an agentic era that the choice of language framework matters as much as it used to?

David Beale: I think it matters more. and I I was very much on the like no framework bandwagon for a while. You know, I was really into Golang and and some TypeScript and I've I've written some Rust. Uh and in like a a very sort of like Kubernetes world where you have like unlimited Claude resources and you know, all that sort of stuff, uh, sure, be a polyglot shop. Write it in whatever makes sense, that's awesome. But especially if you're building an idea up from the ground up, like I think that having like a solid framework and a solid like foundation to build on is super important for anyone. And especially when you're outsourcing that labor to to agents, you really want to have guardrails. You know, I think of my agents as sheep. And I'm kind of just like a shepherd now, you know. I I try to keep them on track, try not to let them walk off of a cliff. You know, a misguided agent can write a spectacular amount of useless code if you let it. Um and so for me, having an opinionated language like Elixir, it's one of those languages where like there's kind of only one way to do things. There's different libraries, you can you can do this, that and the other, you can drop into OTP and Erlang if you want to, you know, whatever. But like there's basically one way to do things. And then especially when you add the opinionated layer of a Phoenix. MVC framework, um, it becomes even more standard. So all the creativity and the architecture and the business logic and all that sort of stuff, you know, that's up to me and how I build my prompts and you know how I sort of set up my agentic flow. But I basically know that I could hand this off to anyone, and if they're using frontier models and they're using, you know, all of the various documentation and stuff that I've written, they can contribute to my code base pretty easily. Um, if I had a bunch of just like disparate Golang or TypeScript services, it would be possible to do that, but it would be a little bit more difficult. You know, I have a monorepo a a Phoenix app and an Next.js app. All my infrastructure, everything is just right there. And I really like it that way.

Dan Gerlanc: What do you s why do you separate them into a Next.js app and the Phoenix app?

David Beale: I mean, so a couple things. Uh when I was it's it's funny how much things have changed since June when I started architecting this. I work at a company called Stock, and we're basically a two-sided marketplace. We uh we take in donations from warehouses and three PLs and brands, and we have a marketplace where nonprofits can claim that merchandise and pay freight. Super simple, but you know, marketplaces are always fun to build. And At the time I split it out mostly because I figured that as I scaled the team, I might have a hard time finding someone that is a really talented front end developer that is also down to like navigate an Elixir code base. But now things have changed so much and the agents have gotten better, the models have gotten better. Um, I wouldn't be so worried about it. So I have a little bit of regret in not building it with Hologram, which is like the just pure Elixir. front end framework. Um, but at the same time, it it is a nice clean, you know, Next.js React app. Uh there's there's virtues in in TypeScript and JavaScript. I'm not a I'm not a hater. Um and you know, I might bring on a front end developer that it really appreciates it being split out. Not to mention, I am trying to prepare for the costs of frontier models not being so heavily subsidized.

Dan Gerlanc: So you brought it in initially basically to have like a front end that hits the Phoenix back end, but that non AI to a non-AI developer could easily work with.

David Beale: A hundred percent. Yeah.

Dan Gerlanc: And is that you were saying thinking a bit about the changing cost of tokens AI, how is that something you're thinking about preparing for these days?

David Beale: Yeah, so you know, a couple things. For one, stock as an application only has one LLM call in it. You know, I did not build AI native inventory management and nonprofit donation. Mainly because you don't need LLMs for that. You know, there's nothing there's nothing happening there that you really need anything. I have a little bit of natural language processing for some some document stuff and it works great. And there'll probably be more, but I think that I'm using AI and LLMs as the tool to build. I'm not really building on top of LLMs and AI right now. Um, and it's it's just mainly because I don't need to. So that's one way. Um, you know, I'm super lucky we are we're venture backed and we did get a decent amount of credits from both Anthropic and Open AI. So really grateful for that. So I've kind of just been able to like let it burn for a while. But now I'm definitely um it's just starting to build a little bit better ergonomics. Uh I think uh you'll you'll hear me say it a million times, but context engineering is everything. So, you know, if you if you prompt well, you use less tokens.

Dan Gerlanc: How do you think about prompting well? Is there a set of principles, skills, frameworks you use?

David Beale: You know, I'm fairly low tech on this. I I don't use like a crazy harness. I I typically start all of my prompts in obsidian. Um and I you know, it every day I have like a daily obsidian note that just, you know, has the date and notes and stuff like that. But it really becomes just like a dump of like, what do I need to do? How do I need to do it? So I sort of just like it starts like a journal entry, honestly. And I'm kind of like This is what I need to get done. Here's the inputs, here's the outputs, like, you know, whatever. And then I start going through and I refine it. Mhm.

Dan Gerlanc: So will you write all of that yourself, just long form, like no AI assistance?

David Beale: No AI assistance, yeah. I just kinda ideate and and plot it all out. Then I'll copy and paste that into usually ChatGPT at this stage, and I'll say turn this into a really well-structured prompt. Right? And then I'll either give that to Codex or Claude. So my workflow is I use Codex to write code and Claude to review it, or I'll use Claude to write code and codex to review it. I tend to maybe go for like I've been splitting my work up into tranches. I d I don't call it tickets or anything like that, but I'll tend to do like a couple tranches of work, you know, with Codex driving and Claude reviewing. And then I might have Claude do like a big refactor of it. And then I'll do the next tranches of work with cod Claude r coding and codex reviewing it. And I found that that works extremely well. And I'm finding little oversights. I'm still the the last uh level of review. for every change. I I view every delta. I know everything that the application's doing. Um, but yeah, got off track from prompting a little bit there. But I'm I'm I'm ide ideating. I'm using the LLM to help form it into a better prompt, which I then give the LLM to write.

Dan Gerlanc: And when you're reviewing with Claude or Codex, when you ha have the code, when the code's finished generating, are you just putting in a prompt like, hey, review this now with Claude or review this now with Codex?

David Beale: No, uh I actually I still believe in Git and I have pre-commit hooks. So I use like the Codex and Claude. Uh I use the Claude plugin for VS Code, just so I do have uh an editor handy that I can still use as well. And then I just use the the ChatGPT, I think they rebranded, um, app for Codex,

Dan Gerlanc: Codex.

David Beale: right? But they're both smart enough to know that when if they make a Git commit and it was Codex driving, there's a pre-commit hook to for Claude to pick it up and and vice versa.

Dan Gerlanc: So you'll you have a pre-commit hook that will check essentially which agent was driving the change and then call the other agent and ask it to r review.

David Beale: Mm. Yeah. So like I'm I'm pretty old school in that regard. I still, you know, still using Makefiles extensively. I think Makefiles are huge. That's a great sort of intra repo harness. Um and I'm using uh pre commit hooks and I don't really touch Neovim that much anymore. That's one skill that's definitely gonna atrophy over the next few years, I think.

Dan Gerlanc: have to set VS code to use your uh Vim key bindings.

David Beale: You know, I used to do that, but anytime you're pair programming or like wanna be able to hand someone else your computer, uh, it's good to have an editor that is just human usable.

Dan Gerlanc: That makes sense. It's it's like trying to let anyone use my Kinesis keyboard.

David Beale: Yeah, I've I've been on the verge of buying one of those for a long time. I've I'm using a Lofree now, which is totally fine. Um, but that kinesis, it just looks cool.

Dan Gerlanc: Does look cool and it's an anti hacking device since no one can use your computer.

David Beale: That is true.

Dan Gerlanc: And do you still run CI? I know there's a lot of talk lately about I'm gonna guess yes, but I I know there's a lot of talk lately about, especially in larger teams, how do you manage these I'll call them kind of CI doom loops where people are constantly merging into main, then CI takes few minutes run, by the time you've rebased on main again and run CI, you're just never getting anything merged in.

David Beale: Yeah, uh I'm still definitely using CI. Um, I I think I don't know, maybe that's a good bottleneck to have. I'm I'm not on the in the camp of like let's use AI to like thousand X our productivity. I'm more like let's let's be amazing and get a lot of work done and and take some time back. So I don't know, man. Use CI. Keep things safe. Like Listen to an audio book. P you can pass the time.

Dan Gerlanc: Yeah, it's uh I mean I think once you're in a large enough team it may be unavoidable to have to deal with it. I don't know. But I mean I think back in the day I don't know, like I use subversion for pre-git and Everyone would run the tests locally ahead of time. Like we didn't have CI. And it was just you don't break the build. If you do, then fix it. And maybe we'd run all the tests every night, something like that, and fix things. But I I feel like that's gonna be more a path that we'll be moving back towards in a lot of cases is just do what's efficient, but I mean, before you cut a release, maybe then run make sure you run the test there somewhere, but uh main is might be broken intermittently, something like that.

David Beale: Yeah. And I mean that's uh it's funny. Uh when I was at Etsy we did trunk based deployment. So, you know, main was always broken. main was useless.

Dan Gerlanc: Yeah.

David Beale: Everyone pushed to main. Um you had to join an IRC channel to to cut a release. It's pretty crazy actually. Um and this was

Dan Gerlanc: That was to discourage people from cutting releases is you had to use IRC.

David Beale: Basically. Yeah. but uh yeah, you know, I think big enough teams, I mean, you know, feature branches and sort of GitFlow have always broken at scale. Right? That's like if you have if main is your source of truth and everyone's pulling and rebasing and pushing and you know, you're doing you're in this sort of CI/CD where you're deploying a lot, like it it GitFlow does become a bottleneck. I think I don't know. Getting back to subversion the the subversion way of doing things would be pretty funny. I think these local test suites would be insane now though. Cause I mean if you think about back in the day using subversion, it was a lot less code. You know God bless them, but the agents are verbose. It's not concise usually and it and they write really extensive tests. Like my tests suite for stock is is pretty exhaustive. So I don't know that that would s speed things up.

Dan Gerlanc: Yeah, and in those days I mean, maybe I don't know if even Linux containers were around then. I'd have to have to look, but yeah. People yeah,

David Beale: Yeah.

Dan Gerlanc: like there was no Docker like running you ran, you set up the database on your local machine, you

David Beale: Mm.

Dan Gerlanc: seeded it, and that was like you had the data there and maybe you're running Redis and a queue, but you set it up once. You were you weren't running it every time you ran your tests.

David Beale: Yeah. Yeah. I uh I remember when I first got Vagrant and did you ever use that? It was like one of the first HashiCorp tools.

Dan Gerlanc: Yeah, I s for running VMs and testing AWS builds, I've used it. Like building AWS images.

David Beale: It was pretty Yeah. It was really good for setting up uh sort of local dev environments and

Dan Gerlanc: Yeah.

David Beale: portable environments. I remember I used to use flash drives. So I like a freelance developer for a long time and I would build sites for like dentist offices and you know, just random businesses. And so I would just have like a USB flash drive and have like all of the data and everything running on that to where I could just pop it in and like mount I would basically like symlink all the like uh like you know, MySQL and everything else, um, to where it would just read from a flash drive and I could change which project I was working on based on which flash drive I put in my computer. I thought that was very slick in two thousand twelve. Um, kind of physical Docker containers. Uh

Dan Gerlanc: Yeah, that's pretty fancy.

David Beale: yeah, I think Docker's been around I I wanna say since twenty fourteen. Um But prior to that, BSD

Dan Gerlanc: Sounds about right, yeah.

David Beale: had a concept. I want to say it was called like jails or or something. I'm not gonna look it up because I just think it's funny to think that it was called jail. The idea of like, you know, containers have been around for a long time, but Docker definitely like capitalized on it. Well, they tried to. It's funny, Docker's been like a sort of a commercial product for so long now. It's like one day it's like, man, I think You know, maybe they're gonna make it. No, no. But they're still around.

Dan Gerlanc: Yeah, I'm looking up now. Linux containers are originally released in two thousand eight.

David Beale: Okay.

Dan Gerlanc: And yeah, I know like BSD or Jails like being able to chroot so that you can't escape out of the path you're in. I mean, there's been of course various ways to try to do this since the early early Linux days, I think. Some of it even if you need needed for kind of initializing your Linux system in some ways, but also were used then for security purposes.

David Beale: Sure. Yeah, I love that Linux is just files. That's my favorite. You know, I use a Mac for my daily driver. I'm not gonna like act like I'm some hardcore Linux dude. But it is so simple that it's it's just files. And like I I'd say like four or five years ago I could probably wax poetic on like cgroups and sort of the the the plumbing of containers, but probably from AI brain rot, I I can't do that now. But I do really appreciate that technology and and being like developer environments and and even production environments being portable is just really exciting to me. Like it's funny now having been a DevOps engineer for over a decade and I've had segues, but I was a DevOps engineer and then I was mostly doing like sales engineering, solutions engineering for DevOps companies for the past four or five years. And now I'm doing DevOps work, obviously, but I'm I'm the only engineer at my company. So I'm also like writing code and and you know, building applications again. And uh it's it's an interesting shift. It's interesting, like I almost feel like we won. Like DevOps was completed. We won the revolution. We built all the best tools, like great. And and now I'm getting to like enjoy the enjoy the fruits of my labor. It's like I was tuning instruments for the last twelve years and now I'm finally getting to play them.

Dan Gerlanc: So that's a good analogy there.

David Beale: Yeah, I mean I'm a musician too, so I I do tune instruments once in a while.

Dan Gerlanc: Tune and play them.

David Beale: Yes.

Dan Gerlanc: What what do you play?

David Beale: I've mostly played drums and bands. Um when I was about sixteen I broke my arm skateboarding and convinced my grandma to buy me a drum kit. I had had guitars and basses before that and you know knew the the prerequisite like pop punk songs of the day. Um but drums clicked and I've you know been playing and touring and recording and all that for over twenty years, which is wild.

Dan Gerlanc: You're you're in Chicago, right? So

David Beale: I am, yeah. And we have such an incredible music scene here. It's it's wild. Um, you know, skateboarding was like my entry point into technology and music. And this band Tortoise, who I heard in a skate video in the early two thousands, really it just blew my mind. And they're a local band here and I'm like friendly with a couple of them. And uh it's just been wild like getting to be here in this sort of like art and and music scene and the tech scene here is incredible too. Um it doesn't merge quite the way it did. Uh I lived in New York for about a decade prior to this and I do like the convergence of of technology and art and and music in New York. But I'm trying to kind of bring that to Chicago a little bit too. Like it's like everyone I knew in New York and tech like played in a band or had an art practice or, you know, did something and I don't feel that as much here.

Dan Gerlanc: It could happen.

David Beale: Yeah, we'll see.

Dan Gerlanc: What do you think is the next progression in DevOps and an AI world?

David Beale: I don't know. I've been thinking about that a lot. Um, you know, company wise, I think the next generation of like, you know, who's gonna be the HashiCorp, who's gonna be the AWS, who's gonna be the Right. Um, I think there's a couple things that I'm pretty excited about. Some of them are just sort of reappropriations of old technology. Um, I've always been pretty bullish on Kong and sort of seeing them Kong. It's like it's basically just a bunch of custom Lua on top of Nginx. And they've written basically the best like API gateway that you can, you know, just buy as a as a service, right? Um

Dan Gerlanc: And you can run it anywhere, not

David Beale: Mm-hmm.

Dan Gerlanc: just on using a cloud vendor like

David Beale: Correct, yeah, yeah. And it uh it's it's great. Um, you know, we talked about Temporal. I think they're a a really interesting sort of play on kind of a DevOps type product. Um Langchain, um, what's another one? BaseTen. There's a lot of like really like exciting companies popping up in in that space. Um I'm I'm really happy with what's happened with OpenTofu. Um You know, I I love HCL and Terraform and I have a a uh ton of respect for everything that HashiCorp did. But, you know, when you when you sort of enter that enterprise world in the way that they have, you know, getting bought out by IBM is the most enterprise thing that a tech company can do, in my opinion. Um, you already feel the changes in it. And so now with Open Tofu, we sort of had that back. Um, you know, I I think I I honestly think DevOps is going to be one of the most important pillars of AI. I think that, you know, I I talk a lot about the the boom after the bust and I do think that there's uh you know, just layers and layers and layers of speculation on AI right now and a lot of the the big companies and the neo clouds and all that sort of stuff, they're not all gonna make it. There's gonna be there's gonna be mergers and casualties and you know, all kinds of stuff, but The small companies that pop up on top of that, they're gonna need to productionize. They're gonna need to scale. And I think that at least for I would say the next ten years, infra DevOps, platform engineering, SRE, whatever you wanna call it, um, it's still gonna have like a a huge footprint and there's gonna be a lot of people needed and and skills needed and yeah.

Dan Gerlanc: So you did a report for O'Reilly called Context Engineering for Observability, and I bring it up now because I think about observ observability sometimes in the concept in the context of DevOps, SRE. Can you talk a little bit about that?

David Beale: Yeah, I mean zooming out to observability, uh, I've I've spent a lot of my career focused on it. And, you know, I've from the very bad old days of like Nagios and Zabbix and Monit, you know, custom scripts, all that sort of stuff, temperature probes in your data centers and you know, all these crazy data sources, up to like now where it's you know, you can get a SaaS offering that's pretty good. Um, I've been very, very happy to see OpenTelemetry become the standard. You know, that is just that is just the standard for observability now. When you build an application, you should build it with that in mind. Um I think that in regards to the report that I wrote and context engineering and observability, no one has ever wanted to like open up a web application and look through dashboards and look through logs and look through traces and stuff like that. Like that people kinda hate observability because when when you're in the position where you're using it, things are often like not good. You know, you're having an outage or you're having issues. So you're in this clunky application trying to like find the trace or find the log or whatever you need to sort of figure out what's going on. For me, context engineering is the quickest route to root cause analysis. And A lot of the platforms have it. I used to work at Dynatrace. They have a an AI sort of root cause analysis component. the company that sponsored that report is called Mezmo. They have Aura, which is open source. And you can connect it with your own LLM and do root cause analysis, you know, based on um traces that Aura, yeah. A U R A.

Dan Gerlanc: called Aura like A-U-R A-U-R-A.

David Beale: Yeah. Um I am using Honeycomb. at stock. I'm a part of their builder program and they're just like an epically good company from their values to their tech to the actual product. It's like there's a lot of uh endpoints that you can point your OTel at. You know, you can you can roll up your own, you can use Prometheus, you can use InfluxDB or you can use, you know, a myriad of of sort of SaaS products. And I think Honeycomb is the best. Um just from a usability standpoint and based on the company. Um, they have a great root cause analysis tool. And essentially what I think observability should be is knowledge of what's going on in your code and the ability to tell you what's wrong based on whatever context you give it. Um, you know, I get into some a little bit nerdier details and some history and things like that in the report. Um, but You know, generally speaking, we sh you should be able to go into your application, say this is wrong and and get that root cause analysis.

Dan Gerlanc: Today will you point an agent directly at these tools and be like, go at it, find out find out what the problem is or leave that running almost proactively.

David Beale: You know, I think I mean, you know, in in the instance of like right now at stock, we're using Honeycomb. So if I get an alert or, you know, something goes wonky in a deployment or something on their migration or something like that, and I start getting errors, um, I'll go into honeycomb and look at it. Um, but most of the time it's just sitting there. 'Cause, you know, we're still pre seed, we're fairly greenfield, we're not we don't have a ton of traffic, a ton of errors. Um, I don't know that I would point an agent at my observability now. I think I'd still want, you know, some sort of like single pane of glass to to view things.

Dan Gerlanc: What do you mean by that?

David Beale: Like a grafana dashboard or or just something that I can sort of see like a health page. Um, you know, agents are really, really good at writing code, but we don't have to use them for everything. If if we're using them behind the scenes in observability to do root cause analysis and stuff, that's great. But like, you know, I I don't have to be sitting at my terminal window all day. I can I can go into a a web browser once in a while and still look at a website.

Dan Gerlanc: Yeah, I would think it'd be good to have both you can see the dashboard, but also let's say your transactions or database queries are running slowly, like you can probably if if the agent can get the logs, get the traces, can probably point me to that information more quickly than me. Sorting through that, I would think.

David Beale: Yeah, a hundred percent. Um I mean in the instance of Honeycomb, when you go into their web app now, there's a there's just a a chat bot essentially. So you can just be like, Got an error, what's going on? And it'll it'll pretty much just go through and tell you. So yeah, you

Dan Gerlanc: So they're essentially building that in from first principles into the application.

David Beale: Yeah, but it's cool because you can just click right into the results and then you're just, you know, in that trace or you can kinda go through and see that transaction. it's it's especially helpful with like synthetics and and things where you're uh trying to weed out false positives.

Dan Gerlanc: What would you mean by synthetics?

David Beale: Um, I mean I tend to do quite a bit of like load testing and smoke testing and stuff like that, so um I have definitely like spent hours trying to like put out fires that ultimately I started and that doesn't happen anymore.

Dan Gerlanc: because of using honeycomb or from using agents.

David Beale: Just having that sort of LLM based root cause analysis, um, you can really quickly weed out the usual suspects. Whereas like there's a lot of times where I would spend a good chunk of time looking for like big errors and it was like I misspelled something. So, you know, it it's LLMs are really good at picking out the easy stuff that humans might overlook.

Dan Gerlanc: Yeah, that that's that's definitely the case. The uh ever present rubber duck

David Beale: Yeah. And you know, it's funny going back to sort of the prompting thing, I've always been uh a rubber ducker. Like I love to like sort of chat stuff out with myself. And before I used obsidian, I would just you know, typically I've had slack at every job I've ever had. So I would just slack myself things. And you know, I'd be like working on an issue or like architecting something or plotting out like how to like split something up into a couple different tickets or something and I would I would do that sort of as if I'm like referencing myself as a jab bot almost. So working this way has been a pretty natural progression for me. Like I tend to use AI as like an executive assistant and code generator. But like my life just feels very, very conversational.

Dan Gerlanc: So do you have ongoing bots or things you'll use now, like OpenAI has Dots or like Grok bot, things like that?

David Beale: Yeah, um I do I use I I would say that uh you know, just by virtue of of using it first and kinda getting used to it, I use ChatGPT the most. So, you know, I have my personal account that I pay for and then my work account and um I typically use my personal account for more creative stuff. I don't I'm not a big fan of like AI generated art. or AI generated content. But I do think it's a really good tool for sort of workshopping and and ideating. So I use it a lot for that. I use it for my finances. I use it for um you know helping craft a less passive aggressive text message to my wife if we're arguing about something. You know, there's a lot of really good creative and kind of existential uses for it. And I have some long running projects that have a lot of context and, you know, are are really useful there. Um for my work setup, I I do have a pretty constructed agent setup. So I have like a project agent. And you know, the way that I told you I will start out an idea Just in Obsidian, just typing it out. I'll put that into a LLM and help shape that into a prompt. And then I'm gonna give that prompt to my product or my project agent. And the project agent will split it up into tranches of work. And it'll put all of that in a notion page with just like a table for each tranche of work of like everything that I want to get done. And then my coding agent knows to just look at that notion page as the source of truth. I was using GitHub issues, but I wanted them to be more like public facing to other people and not just engineers. And getting non engineers to use GitHub is a fool's errand. But getting them to use Notion is pretty easy.

Dan Gerlanc: And do you have a set of skills that you use to transform the work through these separate steps? How how is that orchestrated?

David Beale: Yeah, so I do have a set of skills. Um but I mean really like AGENTS.md is my main harness. Um and and I have those at like the repo level.

Dan Gerlanc: So you have it all set here. We're gonna start out with somet something you pull out from Obsidian, then it's gonna go into get split up and then get converted into Notion Issues, like that whole workflow you spell out in your AGENTS.md ahead of time.

David Beale: No, um you know, my so the Project agent is a Claude project, right? So it knows when I put that prompt in to to create it and it says in the prompt like create this in Notion under this workspace, blah blah blah blah blah. And so it's it's not like all orchestrated. Um I I'm s yeah. Correct, yeah. And that's mm-hmm.

Dan Gerlanc: So you have that pre-configured in the Claude project as as like part of the Claude Project prompt for like some folks might not be familiar with Claude projects, for example.

David Beale: Yeah. And and then I do build skills into Claude. So like Claude has a skill where it knows like how I want my Notion pages formatted. You know, put each tranche in its own table and, you know, that sort of stuff. Um it has like our design kit for Stock, so we can build customer facing docs and, you know, sales docs and I can throw together a um you know, internal engineering document or something like that that's branded. So yeah, our our Claude is pretty pretty tricked out. You know, I've got it connected to Notion and Google Drive and you know all that sort of stuff. Um, but I don't have like a a crazy automated layer for that. And I I kind of like it that way. You know, I we talk about human in the loop engineering. I still very much adhere to like human in the lead. Like I I like that like I type out my thoughts. That goes into an LLM which articulates it. That is I can then take that prompt and put that into my my project uh agent and have that create the notion and then have my coding agents pick up from there. So, you know, I could automate it more and I could make it way more like efficient, but I like the oversight and the uh attention to detail that I'm giving each step of the way. And I I you know, I think it's the combination, right? I'm already like writing a month's worth of code every day. Do I really need to make it that much more efficient?

Dan Gerlanc: What do you think then about people who are saying we're shipping like two thousand PRs per person per month, things like that?

David Beale: Cool. How it like is that is that actually like resulting in more money, more deals? Like are your are your engineers happier? Are they making more money? If you're shipping two thousand PRs, then you should be making that much relatively more money than you were last year. Like if I was shipping five hundred PRs a month last year, I should be paid four times as much this year. So where's the real win there?

Dan Gerlanc: Hard hard to say is it tied to unless you tie it to what is some outcome, right? Like more more code is not necessarily better.

David Beale: Yeah, yeah. You know, I I one of my favorite quotes, um, make sure I get his name right, Larry Wall, the guy who wro who made Perl, uh, he was comparing Java and Perl and uh he said that, you know, Java's great because it's very verbose and you write a lot of it. And engineering managers really like that because they can say like, our engineers wrote all these lines of code. and Perl is a bit more succinct. You know, you can kind of get to the point you can write things easier. And he equated it to uh you can write you can eat a hundred pounds of shoe leather or you can eat a five ounce filet mignon. And you might feel a lot more purpose and and accomplishment in the shoe lever leather, but you'll probably enjoy the filet mignon a lot more. And uh I I think we're gonna get to a a tipping point as an industry. You there's only so much good code that a team can produce. And and I think that LLMs write great code. They write great syntax, right? I I'll back up. There's only so much good software that a team can produce. We can produce a ton of syntax. We can produce a ton of code and probably make a lot of it work. But yeah, I don't know. I'm excited to see what happens with like velocity and output because I just don't think more code is better.

Dan Gerlanc: Yeah, I have said this with other people before that I think in early stage companies where you're going from nothing to something, that's where there's a lot of the value here. But once you're in an established business that's already generating most of its revenue probably from a relatively small number of features or something like that. Adding more features isn't necessarily gonna give you more money or make the business work better or make people happier. Like it's the Pareto principle I imagine applies just as much with agent generated code as it does in any other domain in which it's applicable.

David Beale: Totally agree. Yeah, I think Yeah, I don't know, man. I've been I've been thinking a lot about like 'cause, you know, I I don't really think we were built to like toil away, you know, forty hours a week. I I in fact I know we weren't. Like the whole white collar, like, man, you should just be so happy that you have an office job. You should be so happy you get to work from home. Like you should be so happy that you get paid to just be on a computer all the time. Okay, well I am, but I'm also forty and like My lower back feels like I'm 80 because I've been hunched over a computer for 20 years. You know, I have repetitive stress injuries in my wrists. I should probably get a kinesis keyboard like you. Um there are a lot of drawbacks. There's emotional and psychological drawbacks to staring at gibberish all day, every day, moving things around until it works, making it work, and then the next day just finding some new gibberish to stare at. You know. I kind of I want a return on my investment. And for me that is finding a way to earn a great living and live in abundance without having to work as much as I've worked. You know? And so that's sort of where my head's at. I think that the gr you're as you said, new st new companies, startups, like I just built a c a company from the ground up in ninety days. You know, from zero to like a functioning production application in 90 days. And and yeah, I I probably put more than 40 hours a week in, mainly because I was just so excited. Like it's just so awesome how fast you can move. It's amazing that I can just build it exactly the way I wanted to from the ground up without any, you know, any argument or any like consensus paralysis or anything like that. Because, you know, my agents don't have opinions. But yeah, I think I don't know, we have to we have to like collectively as an industry and as a profession decide like how how much of ourselves are we gonna give away? How do we retain equity in the software we built and the skills that we built and and how much of this are we gonna give away? Because I think that humans are gonna need to be in the loop for a long time. Forever, probably. Um And we have to be really careful about how we devalue ourselves as this shakes out. And to me, automating your your setup to the nth degree and being able to just push out tons and tons and tons of code, you're not really setting yourself up to be a high-value individual. Like I think we need to really be focusing on our opinions and our taste and our judgment and also. Starting to think about how we you know, the bottom rungs of the ladder are are gone. They're just gone. You're y there's nothing that a junior developer can do to add value to a modern software company right now. Other than just be there. You know, morale is great. That's awesome. Like I I I love junior developers. I'm planning to hire one pretty soon. But we have to learn how to rebuild those bottom rungs of the ladder so that when we retire there's people that still want to do this and know how to do this. So Yeah. A lot of thoughts there, but I think I made some sense.

Dan Gerlanc: Yeah, how do you think the world looks for junior developers coming in today? Like what is the incentive to go and learn things or is there a place where going and learning things is actually being compensated to go and spend that time?

David Beale: Yes. So it's interesting. I you know, I'm I'm about to turn forty one and I was twenty two, you know, when two thousand eight happened. And I didn't go to college, I'm self taught, but I was definitely like getting better at programming and like trying to make some money around that time. And I think I was billing out at like twenty five or thirty dollars an hour when I got freelance programming work and still working like temp jobs at offices and occasionally working in restaurants and delivering pizza even up up to that point. Um it wasn't it wasn't as easy to get jobs then, especially for someone without a degree. Um and you had to do something to get some attention. So for me it was like I would work on some open source projects. I was pretty active on Reddit. You know, I I did what I had to do. That's so much easier now. You know, like Any kid can just build anything they want now. So for me, it's like it's harder to get attention. There's more people doing it. The signal to ratio or the signal to noise ratio is is much more skewed in the noise direction. But yeah, I mean, no one's gonna give it to you and no one's gonna make it any easier for you. But if you build stuff and you put yourself out there and meet people and network. You can still get a job. You know, like there's still there's room for people at the table that want to build and want to learn and are curious. Especially, you know, like I'm planning to hire someone relatively junior. And there's a few reasons for it. For one, I've got our flow pretty dialed in. You know, uh to scale it to another human being is pretty easy. And I don't really need another chef. I need a line cook. I need someone that I can just give the recipes to and they can run with it. And they're not gonna challenge me too much. You know, maybe they come up with a special for Friday, and that special's awesome and it's a new feature, and then I trust them to write more specials. And then, you know, maybe I'm like, hey, brunch is yours. I used to work in restaurants, so I like this metaphor. Um, and I think that we'll have to start seeing it that way. You know, s uh big companies, I don't think are gonna have a lot of value for junior developers. I think you really should be focused on startups and venture-backed companies because ah they take risks and they need you know they need energetic, excited people that are entrepreneurial and want to build. So I sort of hate this narrative is that's like, man, AI is going to revolutionize money and the world and everyone's gonna be an entrepreneur. But In the case of software engineering, you you kinda do have to view it from that point of view.

Dan Gerlanc: Would you tell people who are studying computer science or software to still do it today or to do something else?

David Beale: I don't I don't think there's a lot of value in studying computer science at an academic level. Now I do want programming languages to continue being, you know, patched and developed, and I want operating systems to be written and I want uh you know the low level things to continue happening, firmware. Maybe there's more value in in a computer science degree for someone doing that than web development. I think Maybe there's a bigger divide in the two now. It used to be like if you were a web developer, you probably could like hack on a little C and like sort of knew what a kernel was and like maybe you had done some like DSP or like Arduino stuff at least, right? Now you can very much be a web vibe coder that has no idea what the concept of firmware is or you know, no idea what a web socket is even and still be a pretty talented, like, you know, totally worth your your weight. developer. So maybe if you're really interested in like the lower level operating systems, firmware, you know, yeah, go to get your but even still, maybe a math degree makes more sense or a physics degree. If you want to be a creative software engineer, go get a degree in philosophy. I think logic and philosophy and learning how to think um in different directions will pay much greater dividends than like learning Java from twenty fourteen, which is what most computer science curriculums are made of these days.

Dan Gerlanc: Yeah, I think it's Challenging in that a lot of people went into it in the last ten, fifteen years because that's where the jobs were. I think kind of like always, if it's something you're innately interested in, then you probably and like doing it, then there's always gonna be jobs especially around. figuring out what is pushing the envelope of this, so then

David Beale: Yeah.

Dan Gerlanc: do it, right? But it's I think that general applies to most applies to most things.

David Beale: Yeah, you know, I and again, I I dropped out of high school. I grew up in a very like chaotic environment and I just I didn't have the stability that I needed to be a successful student. But I've always been, you know, just an autodidact and a polymath and you know, I have a lot of of interests and I'm always learning and always like growing. Um, so I'm skewed in that if you had asked me this question ten years ago, I probably still would have said like You know, you don't need to pay someone a hundred thousand dollars or more to teach you a you know, ten year out of date programming fundamentals. Like you can learn all the algorithms and big O notation and whatever on your own and and and that's fine. Some people really love school and they're really good students and they really love to be in class. My wife is an incredible student, she loves she loves being educated and and there's nothing wrong with that. Um, so I mean, you know If you I I sort of feel bad for discouraging that because, you know, yeah, go to college, have an awesome roommate, go to parties, like ha get your first girlfriend or boyfriend, you know, have have all of those memorable formative experiences. But I just don't know that a computer science degree is where it's at. Like again, if you wanna build software and and do interesting cutting edge things, I would probably study math. I think that especially with AI. You're better off understanding like really heady math than you are, you know, the the basics of like Python rag, which is probably the most cutting edge thing you'd get at your average computer science prog program.

Dan Gerlanc: Yeah, I think for sure don't do it because you want to just get a job writing software. Like there's other ways to do that. But if you're if you are interested in it because you like studying this, you wanna do research in it or get a PhD, something like that, then then sure. That's that's a different that's 'cause you're gonna if you wanna you have to do that, you have to go study it if you wanna do that. But I don't

David Beale: Yeah. A hundred percent.

Dan Gerlanc: think it's necessarily the shortest way, especially especially now, to get a job doing

David Beale: I think too in a

Dan Gerlanc: it.

David Beale: Yeah. And I think in a post AI world, your skills outside of software engineering are a lot more important than they used to be. Right? Like I think that you're we're gonna see a lot more people that are artists and are creative and are, you know, just a little more outside of the box thinkers becoming really successful in technology because you know, I've I'm an okay programmer, but I've never been great. But I'm a a pretty good technologist. You know, I'm good at like putting things together and architecting and like coming up with like technology solutions and especially explaining them. Um and yeah, having having AI and LLMs to sort of do the the diligent work that I've never liked doing, it it really has blown up my ability to create things and and I'm just having more and more ideas and you know, it to me creating software has started to feel more like an art an art form and less like a job. And uh and I encourage people to approach it that way, you know, like if you get a computer science degree, that's great. But like seriously, I would minor in philosophy, minor in history, minor in political science. Do something that like opens your brain up so that you're approaching this from not just like this sort of academic like textbook. programming sensibility, but like, you know, with some other worldview. The best software engineers that I've ever worked with in my life, without fail, had PhDs in philosophy. And I think that just reading so many different philosophers and their logical takes on like humanity and existence and consciousness, it changes the wiring of your brain. And it makes you think about problem solving in such a different way. So I don't know. That would be if I if I were like the snap of my finger just able to like have an education, I would definitely want like a cool bachelor's degree in some sort of like humanities thing with like a just a a little chef's kiss of technology and then a a PhD in philosophy.

Dan Gerlanc: Never never too late.

David Beale: I was a very bad student when I was eighteen.

Dan Gerlanc: Mm-hmm.

David Beale: I can only imagine how terrible I would be in my forties. But, you know, we'll see.

Dan Gerlanc: Well David, thanks for joining us. It was great to have you on today, discussing everything from your packaged neckbeard all the way to what we think software might look like going forward. So thanks again.

David Beale: Dan, thanks so much. It's been really great chatting with you and uh yeah, super excited for what you're doing here.

Dan Gerlanc: Awesome. Thanks again.

David Beale: Thanks.
