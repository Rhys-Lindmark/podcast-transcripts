---
{
  "id": "3913dfbeace080f4",
  "feed": "changelog-interviews",
  "show": "Changelog Interviews",
  "title": "Warp bets on the software factory",
  "date": "2026-11-24",
  "published": "2026-11-24T20:00:00.000Z",
  "link": "https://changelog.com/podcast/693",
  "audio": "https://op3.dev/e/https://pscrb.fm/rss/p/https://cdn.changelog.com/uploads/podcast/693/the-changelog-693.mp3",
  "duration": 6480,
  "description": "Zach Lloyd, founder and CEO of Warp, is back to talk about what he calls the company’s primary bet: Warp Factories, open infrastructure for running a cloud software factory, which he calls the new version of CI/CD. He explains factory as code, what’s inside an agent trace, why self-improving systems drift, and how his senior engineers went from guardians of the code to the biggest adopters once the models got good enough. Then he and Adam get into whether this is a pivot, why the best interface might be no new interface at all, coding as a team in Slack, and Adam’s case for continuous flow. Join the discussion Changelog++ members save 11 minutes on this episode because they made the ads disappear. Join today! Sponsors: ClickHouse Observability – Fully managed observability for SREs and their agents. Send OpenTelemetry to a managed OTLP endpoint; ClickHouse runs ingestion, schema, scaling. Full-fidelity logs, metrics and traces (no sampling), no separate cardinality charge. Public beta: $0.10/GB logs and traces, $0.05 per million metric points (half of standard), 30-day retention. Deepgram – Speech-to-text, text-to-speech, and voice agent APIs for developers building voice AI applications. Fingerprint – Detect threats, AI agents, and bots with device intelligence. Coder.com – Secure environments where devs and agents work in parallel. Open by design. Secure by default. Fly.io – The home of Changelog.com — Computers for agents, from sandboxes to production. Give your agent its own hardware-isolated Linux computer. Deploy what it builds without changing platforms. Featuring: Zach Lloyd – GitHub , X Adam Stacoviak – Website , GitHub , LinkedIn , Mastodon , X Show Notes: Warp Introducing Warp Factories Warp is now open-source code.storage Git at any scale (Cursor) Entire Software Is Made Between Commits (Zed’s DeltaDB) Why is it taking so long for cloud dev environments to catch on? Opus 4.5 changed everything (Changelog Interviews #678) Back to the terminal of the future (Changelog Interviews #555) Warp wants to be the terminal of the future (Changelog Interviews #487) Something missing or broken? PRs welcome!",
  "transcriptSource": "transcribed from audio (qwen/qwen3.8-omni-flash)",
  "words": 18360,
  "slug": "2026-11-24-warp-bets-on-the-software-factory",
  "summary": "Zach Lloyd, founder and CEO of Warp, returns to Changelog Interviews to explain Warp Factories, which he describes as open infrastructure for running a cloud software factory and the next evolution of CI/CD. He and host Adam Stacoviak discuss factory-as-code, agent traces, drift in self-improving systems, and how Warp's senior engineers went from resisting agents to being the biggest adopters.",
  "takeaways": [
    "Warp Factories defines the whole agent loop as code in a git repo, so the factory is branchable, versionable, and testable like any other artifact.",
    "Zach Lloyd says the factory is headless infrastructure with no new UI: teams trigger work from Slack, Linear, Jira, Sentry, Grafana, or via an MCP server from Claude Code or Codex.",
    "Warp runs its own coding work in Slack, with Lloyd estimating 60%+ of the company's coding happens as a group in Slack threads, including a Marketing Factory that builds the entire website.",
    "An agent trace is everything sent to the LLM: system and user prompts, tool calls, tool results, and metadata, stored as blobs in S3 and made pluggable so companies can own their own data.",
    "Traces become useful when paired with human feedback signals, such as senior engineers marking code review comments as off-base, which agents then mine for patterns and turn into PRs against the factory definition.",
    "Self-improvement needs guardrails: Warp uses scorers to detect regressions and is adding A/B testing of proposed skill changes over randomized task sets, because drift compounds at the system level.",
    "Warp benchmarks factories by re-running past real tasks against different model and harness configurations to compare cost and performance trade-offs.",
    "Lloyd dates the senior-engineer mindset shift to Opus 4.5/4.6, after an earlier period where strong engineers saw agents as producing worse code than they could write by hand."
  ],
  "topics": [
    "ai agents",
    "infrastructure",
    "evals",
    "open source",
    "developer tools"
  ],
  "guests": [
    "Zach Lloyd"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Warp bets on the software factory

**Changelog Interviews** · 2026-11-24 · 1 h 48 min · [Original episode](https://changelog.com/podcast/693)

## Summary

Zach Lloyd, founder and CEO of Warp, returns to Changelog Interviews to explain Warp Factories, which he describes as open infrastructure for running a cloud software factory and the next evolution of CI/CD. He and host Adam Stacoviak discuss factory-as-code, agent traces, drift in self-improving systems, and how Warp's senior engineers went from resisting agents to being the biggest adopters.

## Takeaways

- Warp Factories defines the whole agent loop as code in a git repo, so the factory is branchable, versionable, and testable like any other artifact.
- Zach Lloyd says the factory is headless infrastructure with no new UI: teams trigger work from Slack, Linear, Jira, Sentry, Grafana, or via an MCP server from Claude Code or Codex.
- Warp runs its own coding work in Slack, with Lloyd estimating 60%+ of the company's coding happens as a group in Slack threads, including a Marketing Factory that builds the entire website.
- An agent trace is everything sent to the LLM: system and user prompts, tool calls, tool results, and metadata, stored as blobs in S3 and made pluggable so companies can own their own data.
- Traces become useful when paired with human feedback signals, such as senior engineers marking code review comments as off-base, which agents then mine for patterns and turn into PRs against the factory definition.
- Self-improvement needs guardrails: Warp uses scorers to detect regressions and is adding A/B testing of proposed skill changes over randomized task sets, because drift compounds at the system level.
- Warp benchmarks factories by re-running past real tasks against different model and harness configurations to compare cost and performance trade-offs.
- Lloyd dates the senior-engineer mindset shift to Opus 4.5/4.6, after an earlier period where strong engineers saw agents as producing worse code than they could write by hand.

<sub>Transcript: transcribed from audio (qwen/qwen3.8-omni-flash). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

[ad]

Adam Stacoviak: What's up friends? This episode is brought to you by ClickHouse and their launch of ClickHouse Observability, a fully managed observability service for SREs and their agents. You send your OpenTelemetry data, they handle the rest. I'm here with Mike Shee, head of product for observability at ClickHouse. Mike co-founded HyperDX, which ClickHouse acquired, so he's been building this stack for years. So Mike, is this launch ClickHouse for a whole new kind of team?

Mike Shee: Yeah, I think ClickHouse has appealed a ton to the builders, and I think that's still going to be that core persona for us. Those are building applications, and ClickHouse is a great tool for that. However, I think one of the things that we're trying to allow for are for teams that maybe don't want to build every single bit of their stack, including their observability stack. How do we make sure that the teams are super focused on building their next application, don't have to worry about, hey, how exactly am I going to be scaling and tuning our ClickHouse cluster for our observability workload? And that's where ClickHouse Observability really comes in, in terms of taking that burden off these teams. Getting started becomes, you already emit OTLP, fantastic, plug into our endpoint, we'll take care of the schema, the scaling, the experience on top, the eval, MCP tooling so that agents can work really, really well with ClickHouse. We'll take care of all these things. We still get all the benefits and scalability of ClickHouse as well. And for the other things where you do have to worry about all those fine details, you're building something else on top of ClickHouse as well. But when it comes to observability, you don't have to sort of build on top of ClickHouse anymore. You can get something that works really great out of the box.

Adam Stacoviak: Yeah, out of the box is the part I like. So say I'm that team you're talking about. OpenTelemetry, it's already flowing, and I do not want to babysit yet another database. What actually comes off my plate?

Mike Shee: Yeah, so ClickHouse Observability is going to basically remediate a lot of the sort of operational concerns when it comes to running ClickHouse for observability. So things like, for example, hey, like how do I make sure my OTel collectors scale with our telemetry as we send more or less data? That's something that no longer needs to be a concern. How do we make sure that we have a great high availability pipeline between our ingestion endpoint and ClickHouse so that when we do have a massive burst in telemetry data, we don't overwhelm our clusters at any given point in time, and we don't lose any of those messages as well? So things like you might have a Kafka or something like that for historically, that's something that becomes again managed away from your end. Things like, hey, do we have the most updated schema when it comes to best practice for our workload? Is it tuned to the query shapes that my users are running? Am I optimizing my compression codecs and my sorting keys? All those sorts of questions no longer need to be a concern for the team as well, because again, those are kind of managed by the platform. So it really alleviates some of the biggest problems we've seen when it comes to users getting started with ClickHouse for observability, and kind of provides that in a sort of out of the box solution for them.

Adam Stacoviak: So friends, if you're sizing clusters, tuning schemas, and babysitting a Kafka pipeline just to see what production is doing, stop the pain. Stop the pain. Use ClickHouse Observability, send your OpenTelemetry data to their managed endpoint and start investigating in minutes. It's in public beta right now at half the standard price. Learn more at clickhouse.com/observability. Again, clickhouse.com/observability.

[ad]

Adam Stacoviak: Well friends, we're back. Zach Lloyd, it's been years. One of my— well, not one of my, my favorite terminal out there, Warp Terminal. You made it. You know who you are. Welcome to the show.

Zach Lloyd: Thanks for having me back, Adam. Good to be here.

Adam Stacoviak: Over the years you've gone from the terminal of the future to literally the terminal of the future, and then now we're in some crazy version of the future. When you look at how things have changed, and I think even you with Warp, you're not just terminal anymore. You have an agent CLI, you have Warp Factories you recently launched, we'll talk about that of course, but a lot has changed. Where's your headspace at right now in terms of this change?

Zach Lloyd: Man, the world is so different from when we spoke last. Yeah, the way that I think about like the arc over the last few years, and the way I think about it in terms of Warp, is like we started Warp pre-AI. So we started Warp, the company started 2020, the product first came out 2021, and it was just like, can we build a better, more usable version of the terminal? 2023, which may have been when we last spoke, I think agents were beginning to become a thing but not there yet. But as they became more capable, we basically were like, the terminal is a good place to actually put agents, which I think is borne out across the world. It's like one of the primary interfaces that people use, things like Claude Code or Cursor. So we built an agent in, as you mentioned, we did that like 2024. And then the general trend that I see happening now is that more and more of development is going to be automated, for better or worse. And you're going to have agents that do all the different parts of the software lifecycle. And humans are still going to be in there guiding them, reviewing them to some extent, but you're going to have some amount of stuff that literally just goes right from idea to shipped product. And so our company's mission has always been like, how do you help developers ship the best possible software as quickly as possible? And so more and more we're focused on like, what does this world of automation look like? What comes next? And the paradigm I think is catching on there is the cloud software factory. So this is, and I know we'll talk about this, but it's like an automation loop in the cloud where you have agents doing all aspects of the software lifecycle. And the really important thing, or the way that I'm thinking about it, is it's basically infrastructure. It's like the new version of CI/CD. And this is what most of our team is focused on right now, is like, how do you help teams and companies set up this infrastructure so they can measurably and sort of scientifically engineer the system that actually ships their code? So it's crazy. I don't know what will happen in the next year or two. I would just bet on models getting better and more capable and agents running longer and more and more automation coming. But it's like, I've been an engineer for over 20 years and there's been more change in the last six months than there was in the first 18 years of me being an engineer. It's crazy.

Adam Stacoviak: Yeah, I feel you. It got a little bit—I don't want to say exactly boring, but a little boring before this insane shift we're in. Similar playbooks, similar runs, similar stories, copy and paste, which is not exactly bad because in a world of, I guess I don't want to say monotony, but you kind of want to have some version of contentment, you know, and a version of stability. I feel like things are not unstable but unstably stable, if that makes any sense. Whereas the last 10 years has been for the most part pretty predictable. It's been pretty predictable, not a lot of crazy change. You've had new shifts, of course. You've got Kubernetes, I think what, Kubernetes is 15 years old now, something like that. Docker came about 15 years ago, but what have we really innovated on dramatically besides agents? Not a ton.

Zach Lloyd: No, it was all like, hey, there's a new JavaScript framework or whatever. It's like, yeah, that's all marginal change.

Adam Stacoviak: More churn, of course.

Zach Lloyd: Yeah, marginal change for a long time, and then very, very rapid dramatic change the last couple years. And I think everyone now believes that that rate of change is going to continue, like you said. So it's like, it's not stable. Like what people are expecting is it to keep changing.

Adam Stacoviak: Yeah, that's—I don't want to be cynical, you know. I don't want to sit here and be cynical about the past and hopeful about the future, although I am very, very, very hopeful about the future despite the FUD of no more engineering, no more developers, we're automating ourselves out of jobs. You probably know this quite well with how much Warp Factory says automated around, but I think it only brings more in with more intent, more care, more control. We may change, we may not care about memory allocation as much anymore, you know? We may do what the compiler did years ago and people thought, well, gosh, compilers are going to take everybody's job. No, it didn't. I think we're in this hockey stick era and GitHub's graphs are evident of that. How much do you pay attention to the ups and the downs daily with GitHub?

Zach Lloyd: Oh, a lot. A lot. Mainly because we keep getting hit by their outages. We get rate limited by their APIs. So I follow that really closely. And yeah, I agree with like, it's just like the job of the engineer is changing, not that it's going away. We're moving up a layer of abstraction. I tweeted the other day, I tweeted a question and I was like, do people like their job as engineers more now versus a year ago? And people like it more, which I thought was really interesting. Like overwhelmingly the comments that I got back were that people like it more. And I like it more. I'm curious if you like it more. I feel like I can just like build more. Like that to me has always been the thing that motivates me most is like, can I build really cool stuff? How long does it take me to do it? How hard is it to do it? Like how much annoyance is there along the way of building it? And I can just build more cool stuff more quickly now than I ever could before. It's easy to build like stuff that's not great, that's true. I think there's more bad software coming into the world. But if you really care about building something good, it's been like a super fun time to do that. And it's like, you have to learn a new way to do it is the other thing that I think is actually cool. Like what I—there is skill in working with these agents. There is skill in building the system that these agents use. And to me, that's just like still engineering. It's just a different kind of engineering. I think of it a little bit more like meta-engineering. It's like you're engineering all of the guardrails and like prompts and skills and like handoff points and ways agents should work. It's not writing code. I don't write code anymore. But it is still engineering. And it's very beneficial actually to have been an engineer for a long time in order to use these, the new agents well. Like I do find that people who are most effective on our team by far are the more senior engineers. I'm curious what you think about that, but like there's like a lot of skill in there.

Adam Stacoviak: Yeah, I think when people say they don't code anymore, I think I still think deeply about code. I still think deeply about, well, not the actual function or what it returns. I think about the architecture of it. I think about how I compose an application. I think about how things should think and speak to each other. What an interface should do, how it should present itself, you know, how it should be or not be headless, you know, is there a UI? I'm almost in this case where like there is no UI. Unless there needs to be a UI, a UI almost has to prove it deserves to be created before I'm like, okay, let's build an interface here. Because—and when I mean interface, I mean like literally a graphical user interface.

Zach Lloyd: I'm with you, by the way. Like our factories are like headless infrastructure and the interface is meant to be the tools that you're already working in because I don't think people want—it's like Slack is pretty good actually, and Linear is good, and GitHub if it were reliable is fine. Like, and so I actually agree with you. There's like a—

Adam Stacoviak: I feel bad for them though. Like, and is it their fault? I mean, it's kind of their fault, but it's also not their fault to be the epicenter of like all this scale. I mean, I kind of feel bad for them. I feel bad for the people, right? The engineers inside having to be like, oh my gosh, you know, one more day.

Zach Lloyd: I think it's probably really hard to have a certain pattern of usage that you have been like building around for—how old is GitHub? What, 15 years or whatever?

Adam Stacoviak: 15 years, 17-ish years.

Zach Lloyd: Yeah, to have like—and have like, I think probably a super predictable growth curve, and then you know, within the span of like six months to a year—

Zach Lloyd: That growth curve gets dramatically different. Like, I think that's hard. Like, I just thinking back, like, you know, I used to run engineering on Google Docs, and like we were always like running fairly close to the capacity of the thing because we didn't want to be wasting a whole bunch. And it's like to massively scale for a whole new usage pattern is not, I think that's hard. And I think that they've handled it. I think they've handled it decently well. I think they're fairly transparent. It just sucks. I hope they can fix it. And I don't know what the big architectural changes are that they need to make, but they probably need to do something. Have you tried any of these other, you know, source code, like code forges that are trying to compete with GitHub?

Adam Stacoviak: Okay, so full disclosure, I don't use GitHub anymore.

Zach Lloyd: Okay. What do you do?

Adam Stacoviak: So there you go. I'm a home lab nerd from way back in the day. I now call it my dev lab. It's no longer home lab. It's transcended mediocre, non-cool home lab. Now it's a dev lab. I do own the domain devlab.build, and at some point I'll do something around it. But I've been trying to like word mark, so to speak, this idea that it's no longer home lab, it's dev lab. And so because I have so much compute, like I literally have compute over here, compute over there. I've got 20 computers. I mean, I don't even know. My kids are like, Dad, how many computers do you need? I'm like, more. Always more. For something.

Zach Lloyd: You have GPUs, you start running them out.

Adam Stacoviak: So right over there is my dual GPU beast. Okay, so it's all caps, BEAST. Not Mr. Beast, but BEAST. I name all my machines, right? They're pets, not cattle in this case. Some are cattle, most are pets. In this case, just to gush a little bit, my future machine I'm going to build, hopefully sometime next week when my new motherboard gets in, is going to be called BEAST. It's going to be a dual GPU RTX 3090, 128 gigs of ECC RAM, Ryzen 9, I think it's 9550X, that CPU. Some of the fastest NVMe you can have out there, just to just really push the absolute boundaries. And I'm going to call it BEAST. And I think it's going to be where my agents live. Although, you know, you might say, hey, I just built a factory, Adam. Can you run your agents in my factory? Well, I'm kind of building my own. And that lends to the response of, I'm not using GitHub anymore. And the reason I'm not using GitHub anymore is not because of their downtime. It was simply because that loop wasn't required. Gitea is really good. You can self-host Gitea. It's really easy to run in Docker. It's really easy to back up. It's local. And if you're a Tailscale user like I am, then your Gitea can be anywhere. If you're using things like Amp Code, for example, their orbs give you the option to put your Tailscale OAuth in there so that you can spin up new orbs based on a Gitea that is only accessible via Tailscale. So for example, my self-hosted Gitea is only accessible, I mean, I guess it's accessible on the LAN, but from the outside world, it's only accessible via the Tailscale, which means only me, because I'm my only Tailscale user. And so you couldn't be more secure than that. It's also backed up, it's durable. All my stuff is there. It's super fast. I've written a CLI against it to make sort of pull requests and things a lot easier for agents to do. And so I sort of bypassed.

Zach Lloyd: You've got your own full internal system, yeah?

Adam Stacoviak: Yeah, pretty much. And it wasn't because I was like anti-GitHub. It was just because I was like, I can. I have the compute. I have the desire. Why not just own it from that respect? And Gitea is open source and makes it super easy. So that's my response.

Zach Lloyd: Do you ever code with other people? I mean, the primary thing that we get from GitHub is the collaboration.

Adam Stacoviak: Yeah. No, I don't. But I think if I had that issue, I'm a Tailscale user away from adding them to that loop. Although when I do collaborate, it is via GitHub. So if I'm coding with others, it's GitHub. If I'm coding with just my loops, then, and I mean like literally my loops from loops on different machines that are running their own loops that all have the same access, they all have their own things, they're talking to other machines, they're talking to other agents on the network. In that regard, no, those are my people, I guess now. Oddly enough, it feels really weird to say that. Those are my people now. You know, they have names and things, you know. And that's just the world. But if I'm going to code with other folks in the world, GitHub still, yeah.

Zach Lloyd: Yeah. That's the most of the value that we're getting. We also are now using for some of our user-facing features, like one of the ways our factories work is that we define them in code and we provision all the factories, get their own repo. We don't use GitHub for that. We use Code Storage. Are you familiar with that? The peer computing company, those guys.

Adam Stacoviak: I want to know more. I'm very curious, but I'm aware, yeah.

Zach Lloyd: It's like, it's just like if GitHub were API first, almost is kind of how I would describe it. And so it doesn't really give you any interface, like to our conversation about the headless. It's like GitHub, but it's very, very API centered and very, very good for agents to use it. And so, yeah, we've been using that and it's like, it's just much easier. GitHub has like a gajillion annoyances around authentication and like if you just want like a simple API for like create new repos, make changes in those repos, et cetera, it's much better.

Adam Stacoviak: Yeah. Well, I'm curious actually on that front because this is one of my curiosities is as you've built this factory. So as you answer this question, describe what Warp Factories is so that there's some clarity there. But I'm a little familiar because I've been paying attention, of course. And our audience may not have been that clued in. This may be the first time they're hearing about it. But I got to imagine like if you're building what you've built, which is amazing by the way, I watched the video. I don't know the fellow that did that video, but phenomenal job launching it, introducing it. I haven't used it, but it looks very compelling. I got to imagine that the next step for you is potentially to take that cursor blog post for origin and be like, well, hello, we're going to wall get our own git. Like why use Pierre's Code Storage versus, and maybe you will, versus just be your own, not so much a forge, but your own host because you got your own factories.

Zach Lloyd: It's a great question. So to first explain what it is, I think let me do that.

Adam Stacoviak: Yeah, what is Warp Factories?

Zach Lloyd: Yeah, so Warp Factories is infrastructure upon which you as a company or a team, if you want to start to automate more of like your internal development, it's a set of building blocks for doing that. And like we give you like an opinionated out of the box way of setting it up. So basically if you wanted to create a factory, what you would do is you would kind of auth into GitHub or GitLab, whatever your source code forge is, you'd auth into your task tracker like Jira or Linear, you'd auth into your communication tool like Slack or Teams. And then under the hood what we do is like we define a factory for you. Think of it as like a Terraform file, which says, okay, these are all of the agents and their roles in this factory. This is all the MCP configuration, all the skills, all the secrets that they need. And then what Warp Factories does is it sort of executes that for you so that people can then go into all these different knowledge work tools that you've set up and they can ask agents to do things. Or you can set up automation so that you don't even need a person to be the trigger. So it could be like, hey, there's a new crash that comes in through Sentry, have an agent pick it up and do the different steps of the SDLC. So it's like opinionated a little bit in how it does that. It will do a triage step where you have a triage agent. It will do optionally loop a human in to write a spec with you. It will write the code, obviously. It will review the code. It will QA the product. So it uses like, it has like built-in computer use verification so it can actually use it like a person. It will take videos of itself using that. It will work with CI to ship it and then it will monitor. And the reason I call it infrastructure is it's all like code driven. It's all code defined, I should say, and it's all API driven. And then it's very, very flexible. So you know, you can pick whatever models you want and you can even pick whatever harness. So like we're trying not to be in the token reselling business so much here as like the facilitation of this loop business. So you can literally have our factory run Claude Code for you or run Codex and we're going to add more harnesses. And then once you have this infrastructure set up where it's like it's running this loop for you, the really cool things that you get out of it are the ability to start like measuring and improving the throughput of code on your team. So for instance, like we provide a bunch of metrics around like, you know, what's it cost to be shipping with this, what's your rate of shipping. But then we also provide what we call scorers. So there's like a built-in eval system where you can have agents that are looking at how your factory runs are operating and suggest improvements. So it's like they could see like, oh, this part of code review isn't going very well. Like humans are giving a lot of feedback. Let's change the code review skill accordingly. And they do this by making PRs against the factory definition. So this is kind of like the magic of having it all in code. And so, yeah, you get like this like branchable, versionable thing that is your software factory. You can also test it, which is really cool. So you can do this thing called benchmarking where you can say like, okay, pick like five or ten of your past runs or whatever number you want and be like, okay, I want to rerun these with the exact same state of the factory and the code against different model configurations and different harness configurations, see what the cost and performance like trade-offs are. And so that's also like built in. And so, you know, really zoomed out, we're just, I think that the new way of doing engineering is like everyone's going to be tuning one of these systems. And so we're trying to build this infrastructure that's very like developer first, where you can, you know, you can adopt it and make it work for your team. So that's Warp Factories.

[ad]

Adam Stacoviak: I think it's pretty interesting too to have the git repository be the, I guess, factory as code maybe.

Zach Lloyd: That's literally what we call it, factory as code.

Adam Stacoviak: Yeah, I mean, that makes total sense to me. That is super interesting because you self-improve and then you obviously use the versioning of git to track all that change. So it's really easy to go back to a point in time or have a ref and, you know, these are immutable objects in git and all these different things. So you have a lot of determinism in a non-deterministic loop, really. So that's pretty interesting there.

Zach Lloyd: That's like, that's one of the key aspects of it, honestly, is like without that, there's like a gajillion moving parts in how people are using these coding agents and it's really hard to know if you're getting better at using them, if some skill change is positive or negative, if this model should work for this type of task or not. And so, yeah, I think when you step back and you're like, okay, how do you actually engineer this system so that, like I'm assuming everyone's going to invest more and more in like making their development more efficient and higher quality. So what's the tool set or the infrastructure they need to do that? And that's like what we're trying to build. And I think it's really cool. It's like we're using it internally, we're building benchmarks against our own coding workflows. This idea of like the benchmarks I also really love because it's like if you look at benchmarking in the agent world right now, it tends to be more like how does this agent do on SWE-bench or on Terminal-bench or on some set of like, you know, general purpose tasks across different languages, et cetera. But what's really cool is like the ability to create those out of your own real tasks, your own real data, measure.

Zach Lloyd: test and then improve. I don't know. I'm like super excited about it. Still in early access, meaning like we are onboarding companies and teams, but we're doing it in like a pretty controlled way just to really see how people use it and take the feedback and make the product and platform better. But people are really excited about it.

Adam Stacoviak: Yeah, I'm really into this build, learn, refine, repeat flow for me. That's what comes to my brain really. Makes me think about The Day After Tomorrow, that movie from Tom Cruise. Some version of that. I'm going to paraphrase, I'll jack it up right now, but it's like, you know.

Zach Lloyd: I actually really love that movie. You like that movie?

Adam Stacoviak: It's literally one of my favorite movies of all time, seriously.

Zach Lloyd: That's so funny. I love that movie. I think it's underrated.

Adam Stacoviak: I've probably watched it more than ten. No, yeah, I mean, it's embarrassing to tell you how many times I've watched it. Okay, I'm not going to tell you. It's more than ten. It's more than ten. Tom Cruise, you know, I look at my Plex and I'm like, oh my gosh, I must love Tom Cruise, man, because like if I go to his profile on my Plex, I've got 30 Tom Cruise movies over his career.

Zach Lloyd: That's funny. I'm a big Tom Cruise fan too. My wife gives me, you know, doesn't.

Adam Stacoviak: Dude's a good actor, man. He's a weird person, but he's a good actor, you know.

Zach Lloyd: Yeah, he's got a lot of charisma. I like a lot of his movies.

Adam Stacoviak: Yeah, for sure. But build, learn, refine, repeat. I think that's kind of the same loop you're thinking about with factories is you want to give, maybe the word is overused potentially, but maybe not, primitives. You want to give primitives in this new world. Like none of the infrastructure, not much of the infrastructure out there has been developed for this new world. It's there, it's highly capable, it scales to a bajillion and scales down to zero, but it's not agent friendly. It's not this new agent, this ASDLC loop, this agent software development loop. And that's the unique thing I think. There's so many things like Pierre and Code Storage, they built something for this era. They may win, who knows? But then you may have somebody who reads, and I said that in a sort of anecdotal way, did you read the Cursor post on their, you know, how they designed, you know, their wall-based origin, which a lot of people are taking that and running with it and making their own version of it. Are you familiar with that post by any chance?

Zach Lloyd: I know exactly what you're talking about. This is the one where Tobi, the Shopify CEO, took it and was like, this is the best engineering blog post I've read and I built a version of this internally in Rust over the weekend. Is this the...

Adam Stacoviak: Precisely.

Zach Lloyd: To be candid, I haven't read the post, but I'm familiar with it.

Adam Stacoviak: So I thought it was kind of interesting because I'll link it up in the show notes, but so the listeners can catch up, maybe you can pause and go check the show notes and go find the link and just glance at it, or maybe have an agent summarize it for you, whatever you want to do. But I thought it was kind of interesting because this post was very forthcoming with how Cursor is thinking about Git, how Cursor has to scale Git. I think the post is called Git at Any Scale. And it writes to S3 as a WAL log, it writes there first. I'm going to paraphrase some of the architecture.

Zach Lloyd: I'm super interested in this, yeah.

Adam Stacoviak: You're separating compute versus storage and, you know, like it's still using Git internally, so you're still using Git as the, as the, or you know, what do you call that? Well, it's just Git. Let's just say they haven't redone Git. They put all the abstractions around Git itself and the way you architect and the way that you push code into it. I wish someone was here because they would say it a lot better than I am, but read the post, okay? It's amazing. As Tobi mentioned from Shopify, it is amazing. And so you see more and more people, and as we have these superpowers really, say, you know what, you know, Warp Factories, we should have our own forge, our own host, not so much a forge but a host. And a forge is like GitHub, come host all your stuff with us. You're more like, because you're building your factory here, we can give you particular advantages if we host your repository. There's so many things you could bake in into the way you think about Warp Factories if you owned it. But at the same time, I haven't used Code Storage and Pierre's thing, so that may be perfectly adequate. Maybe an API and MCP server is all you need, but maybe not. I don't know.

Zach Lloyd: Yeah, it's a great question. I don't know if I'm going to answer this directly, but one of the ways that we're thinking about Warp Factories is in terms of like an AI sovereignty approach, like how do you let companies plug in all of the components that are necessary to drive a system like this? And so for instance, like, you know, Warp Factories, we store all the agent traces, right? So all the coding agents that are going through the factory, the agent trace is stored. And the reason we do that is because there's like a goldmine of data when it comes to looking at like how the agents are performing based on the prompts and skills. But what we think is that companies probably want to own this data themselves. And so like we made that piece pluggable. So it's like we don't want to store your agent data on our systems. Likewise, the code forge piece is pluggable. Like we start, like we use Code Storage because it's easy to spin it up, but like people probably want to own these factory definitions. And so there's a big thing that's going on right now where you're probably seeing this too around AI sovereignty, own your intelligence stack. And I think that's right. Like if I were, you know, running some really big company and even, you know, I do this at Warp too, it's like we don't want to be locked into any kind of walled garden. Like the exhaust that's coming out of our agents is like valuable for us to learn from and improve our own thing. And so I think that's like how I'm thinking about it is how do you make this whole system sort of composable and pluggable so that companies can still get value out of it, but they can kind of bring their own primitives and they can make sure that they're owning all of the data that comes out of it. And yeah, we're really like, again, in general, another big thing that happened since we spoke last is we open sourced the terminal. Like I'm just a bigger and bigger believer in terms of like, in terms of open winning in this whole, you know, world of agents. And so yeah, that's like, I don't know what the winning GitHub architecture is going to be. It literally could be that companies want their own forge. I think that companies are going to want to bring their own models. That's like a thing that I see happening. Like people are going to fine-tune models on their own data. And so we just want to support, we want to support that.

Adam Stacoviak: What are your thoughts then on Entire? So you got, do you have thoughts there?

Zach Lloyd: I haven't used Entire. I actually just met Thomas, you know, the founder, the other day and learned more about what they're doing. It seems really cool. It's in the same space. I haven't tried it, but it's a similar type of concept. If I, you know, I don't want to pitch his company incorrectly, but it's like you keep everything in Git and I think that that's right. There's a ton of value that comes from all this exhaust that is coming out of these coding agents. So I believe in that. What do you think? I'm curious. Have you used it?

Adam Stacoviak: I haven't, but I've looked at it because I think the interesting thing they're doing is around the way the context of the agent, and I'm not sure of the architecture exactly, but if I understand correctly, everything that happens with every commit. So if there's a new commit or a new, even if, I don't know if they have a pull request, you know, metaphor or not, but I think they probably do, or some sort of domain around pull requests. You have the agent context come with it so you can see the decision making and what led to it. And I think that's very similar.

Zach Lloyd: Yep.

Adam Stacoviak: I'm not sure if I agree with it being in Git, but I think Git adjacent, I mean, because Git is a ref, you can point to it, so why not have... I just don't want so much churn happening on the Git repo personally. Like to be blocked by software change because of a prose change. I don't know.

Zach Lloyd: Yeah, so we just store the agent traces as like blobs essentially in S3 and that's been adequate so far. I mean, there's, I don't know if you follow Zed, but they have like this DeltaDB thing. Do you know Zed at all?

Adam Stacoviak: I do know Zed. Big fan of Zed. Zed.dev.

Zach Lloyd: Yeah, I mean, I like Zed. I like Nathan a lot too.

Adam Stacoviak: Sorry, dramatic. My bad.

Zach Lloyd: And they have a new thing that like really gives you fully granular history of every like, I think, edit that the agent made. I guess the thing that I don't fully understand is like what's, how do you put that to work? Like what we are using, so for instance, for Warp Factories, we store the agent trace and that is super useful from a perspective of like...

Adam Stacoviak: What is an agent trace? Give me that. Break it down.

Zach Lloyd: Oh, sorry, if I'm being too much jargon. It's a conversation.

Adam Stacoviak: I know what you mean, but I want to know specifically. Like give me the schema.

Zach Lloyd: Oh, okay. So it looks like it's literally everything that gets sent to the LLM. So it's like the prompt from the, it's like the user prompt, the system prompt, the record of all the tool calls, and then like there's different metadata around like the tool call results. So if the tool calls are doing like code edits or web search, it's all of that stuff. And that stuff is really useful, especially when you start to couple it with like human feedback signals. So like just to give an example, like let's say you have a code review agent and that agent is like triggered when there's a new pull request, it goes and does code review and it leaves a bunch of comments, right? And then you could have a senior engineer who comes and responds to those comments and is like, yeah, this comment is great, please address this. And on the second comment is like, no, this is off base. Like we don't, you know, the way that we do imports in Rust is we never do fully qualified ones. We always put the import statement at the top. Please never suggest anything like this again, right? And so if you have all of that captured someplace, then what you can do is have an automatic loop that like goes and looks at like, let me pull the last hundred code reviews that our agent did and let me look for patterns where it could be like a one-off like that or it could be like more consistent patterns like agent stop giving me NITs, I don't want NITs. And then what the agent is, then because these agents are smart, you can feed them all that data and they can synthesize it and look for patterns and be like, oh, we need to change the way that we're doing agentic code review, right? And so they can make a PR. And so that's why I think it is super useful to have all this information. It's also useful from a like security and auditability standpoint potentially, like if you get prompt injected to see what happened, just have the record. It's useful from a, you know, you can grade how your agents are doing on like along a lot of different dimensions. You might look at this agent and be like, why the hell was it using Fable for this when it could have used whatever? Like maybe our model routing is stupid. You could, you know, you could look at it and be like, why is the agentic output here so verbose? Like we should be prompting it to be more token efficient. And so if you can see what's going on in the system, which I think is part of the premise of Entire and also the premise of maybe DeltaDB, and it's certainly a big part of Warp Factories, that really does open up a bunch of room for improvement. Does that make sense?

Adam Stacoviak: I think it makes complete sense. I mean, I think that's the holy grail to have, I think we all want some version of a context layer, right? You want context about your context in a sense. How do you, I guess maybe nerding out a little bit, how do you normalize that across different agents? Like Codex does this, Claude does that, XYZ does it this way, this harness does it that way, MCO does it this way. Like how do you normalize that trace, so to speak?

Zach Lloyd: It's an awesome question. I didn't build this, but I'll tell you like the general principle is that we, like the way that we get the traces is typically through hooks, right? So we have our own harness, for our own harness we get it natively, but if we're like, you know, using Claude Code or Codex in the factory, they put it out in file format on the disk as they go basically. Like what's the conversation...

Adam Stacoviak: JSONL file. Now it's in a SQLite file, I believe.

Zach Lloyd: Okay. See, you already know more about this than I do.

Adam Stacoviak: I don't know. I'm just sniffing around, okay? I'm a dog hunting for the bones.

Zach Lloyd: And then yeah, we basically are able to store that and like, I don't know, it's a really good question of if we force that into some sort of schema or not, or if we just like give it to the LLM. Like a lot of things we just...

Adam Stacoviak: Keep it all maybe. Just keep it all and like have...

Zach Lloyd: A lot of things we just give to the LLM at this point.

Adam Stacoviak: That makes sense. Do as it pleases. Well, then you get drift though. You get drift and you get some versions of hallucination, confusion. I thought you meant this, you really meant that. If I could speculate, the way I would probably build it would be some version of like an ETL type scenario where you extract the raw truth, so the actual JSONL file or the SQLite file if you want to, I don't know how you do that, I haven't inspected it, but some version of what they call the truth, then synthesize your own produced version, like a medallion type thing where you pull out the bronze version of it and then you got the silver version which is like your transformed version of it and then the gold version is what you put out to customers, for example. Or how you synthesize that trace up.

Zach Lloyd: We may be doing this. I just, I didn't build this.

Adam Stacoviak: I'm not calling you out. I'm just thinking out loud how I would engineer it. Because you want to capture some version of that truth. Because Claude's going to do it one way. And you want to, and that might even be versioned. You might even be able to pin that trace to, okay, you have Claude Code version whatever installed.

Adam Stacoviak: And so you've got a pin to a version, you've got some version of a trace at their version of it, your transformed version of it, which is your preferred schema and the way you present it back to your database and how you store it in blobs, and then obviously the version you give to customers.

Zach Lloyd: Yeah. No, that makes sense. I mean, you mentioned drift, I think that's interesting. So one of the—

Adam Stacoviak: Drift happens a lot.

Zach Lloyd: Yeah, one of the dangers of the system that I'm describing is that you can get these like... yeah, it can create drift. The agents could focus on the wrong things. They can start to like put a bunch of junk into your skills based on bad inferences. And so you need tests around this essentially, or like what we call scorers, right? So we basically have scorers along all different dimensions trying to see if things are getting worse or getting better. And you also, like we don't have this yet, but are probably going to add it, have the ability to sort of A/B test, like, hey, does this proposed change to the skill actually improve the situation if you do it over like a randomized set of tasks, not just like the one task that drove the change, right? So there's all sorts of ways that you can sort of like drive improvement and make sure that you don't get too much drift. But there is like a real danger if you... you've probably seen this, you let agents run for a long time.

Adam Stacoviak: Oh yeah.

Zach Lloyd: You ask them to do one thing, you come back, they've like done some other whatever, and it's like, uh oh. So you need to build into the system these like checks and balances to keep the agents going in the right direction and actually improving.

Adam Stacoviak: Yeah, I think the word or the phrase definition of done is pretty strong. I feel like every time... drift still happens. And so this is not... it is not the elixir that solves the problem. It is just a version of me trying to combat it. And you know, like everyone's talking about plans, PRDs, I call them PEPs. I stole it from Python. Python something, I forget what PEPs actually stand for. I call them project enhancement proposals. That actually turns into implementation. But I think you have this drift that happens, and so like if you have clarity around the definition of done and the agent has its own loops to check against what it thinks the definition of done is, it's your best antidote towards drift. It still happens, but man, like that's my biggest concern with extreme automation, that's what I'm going to call it, is like when you never look... I'm cool with not looking at code. I'm cool with not looking at a bunch of stuff. But if you are asleep at the wheel, there's some drift. There's some drift happening. And unless you have loops that check things that bubble up to a human loop of sorts, humans are required in this loop. I mean, there's just... today, this moment right now, extreme automation, I would say, should be checked and balanced.

Zach Lloyd: Yeah, I fully agree. And like you can get drift at the level of the individual task, and the spec will help with that. You can also get drift at the level of the whole system with like the more you automate it, where it's like the underlying skills start to get wrong. And so you need—

Adam Stacoviak: It's compounding drift.

Zach Lloyd: Yeah, and it's compounding drift. So you need like... I think for now you need humans. Like the way our self-improvement feature works is it generates PRs essentially, where people can review them. But even that, like what we want to get to is more like it generates proposed changes and then tests those changes, and only then like... I think the more data-driven you can get. But you're totally right. It's like if you just let the whole thing just like engineer itself with no human check, there's a high risk you end up with something that's not at all what you want.

[ad]

Adam Stacoviak: Well, since you mentioned that we're both Tom Cruise fans, I'm going to go back a little bit. Not to Tom Cruise, but to an analogy that I come back to. Are you familiar with the movie Interstellar?

Zach Lloyd: Yeah.

Adam Stacoviak: Okay. Is it one of your all-time favorites? How many times have you watched it? Just once?

Zach Lloyd: I've only seen Interstellar once, so I'm not going to be fluent in it, unfortunately.

Adam Stacoviak: Unfortunately, this won't land perfectly with you, but maybe some of the audience. Okay, so homework for you, Zach, is to go watch it more than once, okay?

Zach Lloyd: Okay.

Adam Stacoviak: And the reason why is there's a character named Coop, and that character is played by the actor Matthew McConaughey. And early in the movie, the very beginning, I'm not ruining any plots, this is just details that solidify my story. It opens up with him flying an aircraft. We later learn it's like a spacecraft. We think it might be an aircraft of sorts. And he has some version of a crash. And so that's a precursor, so to speak, foreshadowing, you know, the fact that he's got some skills. Well, then it cuts to him being a farmer. So it's like, well, what happened here, right? Well, later in the film, he's flying, he's landing a very specific maneuver that is fuel-efficient and, you know, borderline dangerous if he wasn't so skilled. And the onboard, I would just call it some version of intelligence, like this onboard copilot. Gosh, I hate that word now. Let's just lament about copilot for a sec. Anyways, let's not go there. Let's stick to my analogy here, okay? Coop is trying to... he's landing, and the aircraft... no, actually it's CASE, is one of these autonomous units next to him. Really cool thing. Like, do you want me to automate this, basically? And I'm paraphrasing, these are not the exact film's words. And Coop's like, no, I need to feel it. Right? That's where I think we'll get as engineers. I think we'll need to feel it. And I think that your case here where they're creating PRs and humans review them, and you kind of chuckled, I think, I'm not sure if that was on purpose or not, when you said humans review these PRs, I think we still need to feel it. I think until we can really get past this Uber scale moment that we're in, we do need to keep that we need to feel it in this moment. That's how I feel.

Zach Lloyd: Yeah. I... yeah, no, I buy that. The way that... yeah, the way that I still need to feel it is I still need to use the thing that's being built, and I need to make sure that it works. I don't have trust in the agents for that.

Adam Stacoviak: Yeah. Build it, but—

Zach Lloyd: What's that?

Adam Stacoviak: Humans got... they can build it, but the human has got to... they can even demo it. Great, you did the golden path demo. Thank you very much. But what about this case? Or when you want to import it from there? What if you wanted to do this? Or what if you had this error? What if you had a network concern, right? All these things come into play.

Zach Lloyd: Yeah, there's a lot of like subliminal context that we have as humans who are either building this thing or using it that is still missing. And yeah, like plugging that all up is going to be necessary if you're going to automate more of it. Otherwise, like the result that I really don't want is just more bad software existing in the world. You know what I mean?

Adam Stacoviak: Yeah.

Zach Lloyd: That's like the... that would be the bad outcome with all of this. And I think it's very easy to slip into that where it's like you're just like churning out slop that no one wants to use, that like makes our daily experience of using software worse. And I get it, right? Like I hate using bad software. I don't know how you feel. Like I have to go to like my bank's website or something.

Adam Stacoviak: Oh gosh. It's on purpose bad too. It's like we want you to hate this. This is a psyop, okay?

Zach Lloyd: It's like I don't even want to do it. Like please don't make me do that. Like that feeling of like this thing doesn't work. Who built this? They obviously don't care about my time. They don't care about the frustration that I'm having using this thing. Like that would be the really negative outcome. It's just like there's... everyone's just like, oh, it's so cheap to build software. Just put it through a software factory and out comes like a piece of B-minus like thing that's like really, really sucks to use. That's like... I don't think that will happen, by the way, just because I think that there is economic value in terms of like having great user experiences for things. And most of the software that I use has really good user experiences. Like I think if there's like this like sort of power law distribution. I use a few apps extremely heavily and they all tend to be really good. And then it's when I go use like these long tail apps that are not meant for like daily heavy use that I really feel the pain of bad software. So I think that there's enough value in making a really great user experience. I don't think that's going to happen. But I guess that would be one fear, just the way that you... you know, and even the word like software factory like creates this like... it's a metaphor that I don't love it because it's like, oh, it's just chugging out slop. You know what I mean? And so... but I think like... I think there's a way to build automation primitives that allow for creating incredible software. So I do think that this will happen, but yeah, the fear would be that it's like it'll be a piece of garbage.

Adam Stacoviak: You know, there's a lot of people saying AI slop, right? And I haven't met one software developer, software engineer, pick your terminology you'd like to best categorize them as. I haven't met one human engineer ever, developer ever, ever, that wasn't like, oh, my code last year sucked. When I look at... when I find this bug and I'm like, who did this? I'm like, oh, it was me, right? That's the classic meme, right? We've always had slop, y'all, okay? Now it's just at scale and with AI. So stop being so mean, right? Just stop being such a hater. Stop being such a hater. Like, wow, what a time to be alive and to be such a hater. Ugh, it just drives me crazy, man. Find more things to complain about? No, thank you. I'm very thankful for where we're at. It's fun again. In the pre-call, we were talking about how we're both a little... I said cynical, I'm assuming you agreed because you didn't say you didn't, towards the last 15 years. The last year and a half has been the most exhilarating time, really ever, in software development. And it's not because I can just delegate to an agent. It's because we now all have some version of superpowers. And you creating factories with Warp Factories is just one example of how to control it. There's the word harness, right? Harness to the agent. There's a reason. Because you want to control. You want to bridle a horse. You want to have a harness. That's what the terminology comes from. And we want to control this non-deterministic loop. We want to give it determinism. I'm for that. We're going to have more slop, but it's also because humans just are asleep at the wheel. It's probably not the AI's fault. It's the human's fault for not directing it well enough.

Zach Lloyd: Yeah, the way that I... the phrase that I like is I think we're all like digital gods now. It's like we all can literally just tell computers what we want them to do in our own language. They don't even make us learn their language or even their interface anymore. We just like speak to the computer and the computer does our bidding, which is like... is real science fiction. And that's amazing. And it is crazy how quickly people have gotten used to that and complained about it. You know, it's like there's this old Louis C.K. bit where he was on some late night talk show. Do you know what I'm talking about? The plane one?

Adam Stacoviak: I know the plane. Yeah, I love this analogy. Give us a paraphrase.

Zach Lloyd: Yeah, so he's on the talk show and he's like... his big thing is like everything's amazing right now and nobody's happy. And he's like, he gives this example. He's like, I'm on an airplane, and this is when they just got Wi-Fi on planes, right? And he's like, this is incredible. I have Wi-Fi. I'm sitting here, I'm up in the air, I can use my computer. And he like looks over to the guy next to him and the guy next to him is like, god damn it, this is so slow. Like complaining about the whole thing. He's like, what is wrong with everyone? This is amazing. And no one's happy. And there's a little bit of... it's just like our human nature, I guess, that makes us react to these changes. But it's like, it's incredible. It is really science fiction what's happening right now. You like that skit? That Louis C.K. thing?

Adam Stacoviak: I mean, that's spot on to describe things. And I love that.

Adam Stacoviak: And he's like, "You're in a plane!"

Zach Lloyd: Yeah, you're in a plane! You're in a chair! It's going to space!

Adam Stacoviak: That's right, it's this metal tube flying through the air like thirty thousand feet above the earth. Like, understand the magnificence of what this moment is. I mean, like, sure it's benign because you've done it a thousand and one times, but geez.

Zach Lloyd: Yeah.

Adam Stacoviak: Yeah, I mean, like, I agree. Like, AI slop sucks. I'm not desiring what that categorizes in terms of a human creating software without any intentional—they have intent, but no true skill in creating software. And that will change over time because agents will get better at guarding against that. But, you know, to be so negative about this day and age and, oh, AI slop, or one more AI slop thing—it's just like, you know, we've always—we've had human slop for ages, and you've never really complained. Like, you've been using software, right? You just say it's bad software. So just—I'm just tired of people being so complainy. Like, just stop complaining already.

Zach Lloyd: I mean, on the Warp team, there was a real period where some of our senior engineers were pretty unhappy with like how things were changing. And it's flipped now. Like, our senior engineers are like—it's not just that they're the biggest adopters, they're also just like, now, like, this is cool, here's how you actually make these things most effective. And like, it's been cool to see that.

Adam Stacoviak: Can you give me more details about some of that change? Like, what was some of the—like, timeframe, how long ago was it they were sort of, you know, somewhat unhappy?

Zach Lloyd: Yeah, so I think if you go back like early Claude Code—like, when did coding models really become decent? I think it was like Sonnet 4 is kind of what I would date it to. I don't know what you would date it to. Like, Sonnet 4, it was like—

Adam Stacoviak: Sonnet 4 probably changed the game. That was like September 2025 last year.

Zach Lloyd: Yeah.

Adam Stacoviak: So that's when things really began to get better. Before that, we were all doing it, but it was like, eh, you know.

Zach Lloyd: So that—that period—

Adam Stacoviak: Summer to fall was like a big change.

Zach Lloyd: So during that period, the senior folks on our team tended to not like it very much because the quality of code—it was like you could—you had this like thing you could point at any problem, and people were just like, oh, I'm just gonna point it at this and like have it try and do a thing. And it truly wouldn't do it very well. Like, it would do things that would cause like significant problems just because the quality of the models wasn't as high then. And it felt a lot to the senior engineers on the team like it was being kind of abused by the more junior folks to avoid learning how to do the thing for real. You know what I mean? And they—there was like a "we are the guardians of the code" like type mindset. You know, we are the line of defense here to prevent this system from becoming unmaintainable or crashing. Which is great. Like, in normal times, like, great.

Adam Stacoviak: That's their job, right?

Zach Lloyd: Yeah. And so it was like—so they—and it made it harder. They were getting—they would get PRs, and they were still—they had very little trust, right, in the quality of the stuff that was being created. So they would get PRs, they would look at it, and they'd be like, "What is this? This is not right. This is not good." And I think it was very, very frustrating, honestly, from like a day-to-day basis. I think it wasn't like an existential, like, "Is this replacing me?" type frustration. That wasn't what was going on. It was like a, "Oh, now I gotta deal with more bad code that's gonna break the thing that I've worked so hard to make good." That was the initial frustration with the whole thing. And then there was a sort of second frustration where when they would try to use it, it would produce stuff that was, you know, worse than what they could do by hand, right? And so they're like, "I don't want to use a thing that's like worse." And, you know, I remember if you—if it's interesting—if you were to look back at like Warp's marketing maybe a year, year and a half ago, it was all around like, "This is the best way for like humans to review and control the like the chaos of these agents." It wasn't about accelerating. It was about like—like our product feature set was like, "Agents are causing chaos. Can you control them and have the right primitives for using them effectively?" So that's like where the whole market was, I think. And then the models got way better. To me, the actual like—like watershed moment where things really crossed to like convincing the strongest engineers was, I think, Opus 4.5 or Opus 4.6, which was towards the end of last year. Where the code that started to come out of them, if used correctly, was like really good. And there were moments where the senior engineers on our team—it was like—I remember like, you know, one particular engineer like used it to solve something that he had been working on for a really long time to try to figure out how to do it right. And the agent came up with a solution that he really liked. And that was like a, "Okay, this is all like—it's kind of there. It's arrived. It's like—it's not an annoyance to me anymore. It's a thing that accelerates me." And then, you know, this engineer and same with two or three other ones started to switch into the mode of like, "Okay, now that this thing has this capability, and I believe it, and I trust it a little bit more, how do I actually get as much acceleration as possible out of it?" But for a while, the models just weren't good enough, is kind of my thesis.

Adam Stacoviak: Yeah. On that exact note, I mean, we're in Subotica here because Burke Holland from the GitHub Copilot team was on the pod—let's see when this was—earlier this year, February.

Zach Lloyd: Yep.

Adam Stacoviak: And I think it was because he wrote a post called "Opus 4.5 Changed Everything." And so we did a podcast literally called the same title.

Zach Lloyd: I mean, that was the model.

Adam Stacoviak: Yeah. Opus 4.5 did change everything. And, you know, when change happens like this—like this type of change—it is like a tsunami, right? You get maybe the early wind, and maybe that was like, you know, fall, summer of 2025 was the early wind. And then you see the wave. And you're like, "Man, that's Opus 4.5 coming," right? Not like a bad wave, negative—like tsunamis are actually kind of terrible. Totally terrible. Never mind. They're completely bad. There's nothing good about a tsunami.

Zach Lloyd: Tsunamis are bad.

Adam Stacoviak: So totally empathetic to anyone who's ever been affected by a tsunami. But I'm using this analogy to kind of like categorize like the coming thing for you. Like a wave of unstoppability. Like you cannot stop a tsunami. And that's what this has been. And Opus 4.5 was that sort of like crest where it's coming. Again, negative thing to talk about, but you get the analogy here. That is exactly what happened. And we've all been in this—I would say recovery period. And I still feel like I'm in recovery, right? I still feel like, how has the industry that we've been in for so long—twenty years in some cases—fairly boring. We talked about that before the show. Not so much boring like negative boring, but like not a ton of crazy change. This is like fire. This is like we're cavemen and this is fire.

Zach Lloyd: Yeah.

Adam Stacoviak: That's how I feel about it, at least. You know, like that's the world we're in. And we're in this recovery period of like your senior engineers last year, eh, kind of like not cool with it. Now like, you know, I totally get it. Let's wield, let's harness, let's control this fire.

Zach Lloyd: Yeah. Yeah, that's what's happened, a hundred percent. And yeah, it's like whatever—pick your analogy. It's like a superpower. It's like—it's, you know, it's magic. And yeah, I think everyone is trying to figure out how to most effectively harness it, to use your language, right now.

Adam Stacoviak: Yeah. We've been talking about the details here. I'm curious about this change for you, though. So I want to go kind of personal into your leadership. Warp Terminal—you know, ride or die forever. That's my terminal. Okay, I love it. Thank you so much for making it. Thank you for making it open source, comma, space, finally. We did tell you on a podcast many years ago when we first met—

Zach Lloyd: Oh, everyone always wanted it to be open source. We finally did it.

Adam Stacoviak: You know, I never faulted you for it. I mean, I think even then, like, you know, don't we all want these cool things to be freely available? Not so much to make it free so I don't have to pay you, but so I can understand the system, right? So I can change the system and augment the system to my liking. But love Warp Terminal. You know, if you go to your homepage today—warp.dev, by the way, everyone listening to this—you know, this announcement of Warp Factories, from the outside in, is not an announcement. It's a total change for your company. When did you see this need to have this and be like, "We should do it"?

Zach Lloyd: Yeah, so great question. So just for like—yeah, like the big picture context is like zooming out. We started working on factories over a year ago, mainly with the realization that the trajectory of the models was such that you were gonna get to a point where the mode—where it didn't make sense to be sitting there in your terminal working all day. Like, or in your IDE or whatever. Like, I just don't think the future of development looks like a developer solo on their laptop telling an agent to build a thing and then going back and forth with it a million times and then pushing a PR. And so once I had conviction that the trend of the models was such that that wasn't gonna be the future, you know, there's no point building the tooling for the old way of working. And like, just to be clear, we're still supporting Warp Terminal. Like, we're not in the future yet. We have almost a million developers who are using Warp Terminal, and now it's open source. We have hundreds of contributors. It's like sixty-five thousand GitHub stars, one of the most popular open source projects in the world. So there's no like forsaking that. But like, I really want to be doing what I think is gonna be most impactful for future developers. And, you know, we realized there's gonna be all of these benefits to an approach that's built much more around an automation loop that lives in the cloud. That what's missing is infrastructure for building this loop. We started to notice a bunch of companies building this themselves. So you've probably seen like Ramp Inspector, Stripe Minions, or Uber Factories. Like, there's a lot of companies that are trying to do this themselves. And we just thought that like, you know, not every team or company—it doesn't make sense to always build this from scratch. For some people it does. For some companies it does. But we were like—

Adam Stacoviak: Build versus buy.

Zach Lloyd: Let's get ahead of the trend here. And I'm like really proud. I think we're now like the, you know, at least one of the leaders in this new category. And that's hard to do when you have a thing like our terminal, which is really popular and working. And we're, you know, actually making—you know, we grew our revenue really quickly on the coding agent that's in the terminal. I don't know. I'm just like, I want to build for what's gonna be most impactful and matter most to developers. And so we, you know, we made a bet about a year ago that this was like the right direction to build towards.

Adam Stacoviak: Did you have to, as a leader, carve off a new team? Did you have to do some major convincing? Was it very difficult to sort of like the initial time of it? Tell me—give me the hard—show me your knuckles and show me how bloody and scarred they are.

Zach Lloyd: I mean, yes, it's all of that. So like, okay, so first of all, when you have like a thing that you have a lot of people using—and we're very fortunate to have a lot of people who love Warp Terminal, like you love it, which is awesome.

Adam Stacoviak: Yeah.

Zach Lloyd: Those users constantly want things improved in it, right? Like, I'm sure you have a whole list of stuff that you don't like about it, which we want to improve, right? And so, you know, there's a tendency to just be like, "Okay, I'm just gonna fix the thing people are asking about." And on the team, we're all spending our entire day in Warp Terminal, right? Like, that's like how we work. And so, you know, we didn't go—it wasn't like one day I announced, "We're not doing Terminal anymore. We're doing Factories anymore." I'm not like—I'm not that—I just didn't have that level of conviction. But I was like—

Adam Stacoviak: Did you go full Elon?

Zach Lloyd: I was like, starting today, we're making a bet on what the future looks like. The way that we built this, by the way, is we built it from the infrastructure up. So we actually launched something six months ago called Oz, which is a bunch of the primitives for the factory. So it was like the ability to launch cloud agents and coordinate them and have an API around them. So we launched—like, we started working on that first. And then we just got progressively more conviction as the models got better, as we sort of started to set up automation loops, to the point where I was like, "We gotta make this our main thing because this is like where the world is going."

Adam Stacoviak: It's a natural evolution.

Zach Lloyd: And then we—you know, when we open-sourced Warp, a big part of that open-sourcing was like, we're gonna do this in a very agent-forward way where we have agents that participate in the open-source process. So if you go and try to make a contribution to Warp, which I would love for folks to do, it's like you're gonna run into agents there. They're gonna be triaging. Agents are gonna be doing the implementation for the most part. You don't have to use our agents to do it, but if you do, we'll comp it. They're gonna be doing the code review. And so we're like, we have this incredible app upon which to build a sort of like proto-factory, which is the Warp Terminal. And we're like, let's do it. And then we just got more and more conviction the more engineers we talked to, the more engineering leaders we talked to, to the point where I was like, this is what the primary bet should be.

Zach Lloyd: For the company. Yeah. But you're right, you go to our website now. I mean, we still have right there, download Warp Terminal, but the messaging is not about the Warp Terminal anymore. It's really about, at least on the primary page, it's about open infrastructure for automating development.

[ad]

Adam Stacoviak: I wouldn't call it a pivot. I almost called, like in my pre-thought, like before the show, I'm thinking like, what am I going to talk to Zach about? I was like, is this a pivot? Because I made this realization myself, like, hey, when I go to your website now, it's not that terminal's gone by any means. I'm not saying that. But like, your entire perception, like from outside in, if no one was following you and they discovered you today, they'd be like, they build factories, right? They have Warp Factories. Right?

Zach Lloyd: Yeah, I mean, the pivot thing, so we talked about this internally, like is this pivot or not? I actually don't even care what we call it, but when you think of a pivot, or at least when I think of it for most startups, it's like you're trying to do X and then you realize X isn't really working, so you try to do Y. And you're like, the big difference is, for us, the outside world, it's really not just like the world has changed. All the things surrounding us have changed. And so if we don't change with it, we're just building an obsolete thing, right? Like in the extreme. And so it's like if we had never introduced any AI features in Warp and just ignored the changing world, sure we wouldn't have pivoted, but it's like you have to respond. Like we're in the dev tool space in the time in history in which dev tools are changing more rapidly than any other period ever. Like that's fair to say, right? And so it's like we have to change based on the surrounding changes in technology. And so we're just trying to like aim for how we can be most useful given all the changes that are happening in the world around us.

Adam Stacoviak: I mean, I agree with it. I wouldn't call it a... Yeah, I think people would associate the word pivot to like a negative outcome.

Zach Lloyd: That's why I don't like the word.

Adam Stacoviak: Wrong direction, you know? And I think it was the wrong direction, but it's not your fault. The world changed.

Zach Lloyd: Yeah, or it might have been the right direction two years ago.

Adam Stacoviak: Right, exactly. That's what I mean. It's not like you were like, oh, hey, we made the wrong bet. It was like, no, we made the right bet, and then the world changed and that bet was no longer true. And so you naturally evolve.

Zach Lloyd: That's how I feel about it. Like, I don't think that's like too much spin. I think it's like, that's the reality of the situation is that the world has changed tremendously and it would be sort of silly to keep plowing ahead into a vision that matches the world from two years ago or whatever.

Adam Stacoviak: And the terminal isn't the interface though. Like, where is the interface? Like...

Zach Lloyd: Okay, great question. Yeah.

Adam Stacoviak: Because it's not on the web, right? It's not the... Please don't say it's the web.

Zach Lloyd: No, no, no. In fact, we're not building an interface really. Like, it's like, it's where you're already working. So...

Adam Stacoviak: Wherever that is. However that changes.

Zach Lloyd: However that is. So just to unpack that a little so it doesn't sound like marketing speak. It's, if you're working in Slack or Teams, like talk to your factory there. If you're working in Claude Code or Codex, use our factory MCP, you can talk to it there. If you're working in Warp, you can talk to it directly from Warp. If you're working in your task tracker like Jira or Linear, you talk to it there. If you're responding to a crash in Sentry or looking at a spike in Grafana, you can talk to it there. And so like, to me this is headless infrastructure that you plug into with whatever interface you want. We do like, the one interface that we provide is one that gives you sort of like a bird's eye view of the operations of the factory. Because there's no, like you're not getting that in Slack or whatever. But for putting work in and like building products, I feel like people have an ample toolset for that today, honestly. And so we're not really trying to create that. Like, we're not trying to create a task tracker within our factory, at least not right now. Maybe we'll do that at some point. We're just trying to create something that works where people are already working. Which I think is kind of like, I think like OpenClaw has that like approach. Or like a lot of the personal assistants that are gaining traction aren't so much an app destination as like a, you know, a headless thing that coordinates all these agents to get stuff done for you. So we're taking the same approach.

Adam Stacoviak: Yeah, I could even see like, I'm not a Hermes user and I'm not an OpenClaw user, but I can see even that, like, oh yeah, Warp Factories...

Zach Lloyd: Use it from there.

Adam Stacoviak: Use it from there, yeah.

Zach Lloyd: Use it from wherever you want. And I firmly believe that's the... If you're building something today and it's like got some business logic associated with it or some data, I would fully build it for agents first. Like build it with API, CLI, MCP. And then if you want to put a UI on top of it for a human user, do it. But I think the world... I think you were saying this earlier, right? Like the world has enough kind of UIs. Did you say that or did I make that up?

Adam Stacoviak: My comparison is to the Matrix when Neo... Well, I think Neo learns through the kid, there is no spoon. So same quote, there is no UI. You know, like, there is no UI.

Zach Lloyd: And the truth is, like Warp Terminal is an awesome UI for interacting with it. So it's like I would encourage people who like using Warp to use that. But you know, one other like learning I've had building for developers for a long time now is that developers have intense personal preferences on the types of like tools that they like to use day to day. And I think you're much more likely to get agreement amongst developers at the infrastructure level than you are at the like hands-on keyboard tool level. And so I want to support, you know, if people want to like use Emacs to drive the whole thing or whatever. Like you will find people who want to do that. And I think that that is like one of the cooler things about developers is they just like, they want to customize and tinker and you know, make their own interfaces for things. And so we're trying to provide support for that.

Adam Stacoviak: Yeah. Certainly interesting times. You know, I was trying to think about this and I'm not sure if you would ever have a need for, maybe you would, an iOS app. And I think of it more as a projection of not the way that you interface with the application, but like what is the day to day, right?

Zach Lloyd: Yep.

Adam Stacoviak: Something I desire for everything that says the same thing, there is no UI, is in that same iOS app, give me some, because Apple calls them shortcuts, right? Give me some shortcuts that I can just speak into. I can just push my button on my iPhone and say, Warp, spin up a new factory for the marketing team, add Sarah, add Ben, add Donald, add Lucy. And it just, it takes this intent, right? It takes this intent and it synthesizes like, well, I know I've got all these team members, we got marketing, we know all these people, let's spin it up. It emails them all, you got a new thing happening. Or maybe even the factory's already created and you're just talking to your factory like, hey, tell me what's the latest on PRs? Do we have any PRs that are pertinent to me today right now? Yeah, you've got three things happening. It's kind of like Jarvis, but our phone is the same thing. Like it's everywhere, right? Your phone is in your pocket. That's kind of an interesting paradigm where you can talk... We're already talking to our code, but you could talk to your factory.

Zach Lloyd: Yeah, so as luck would have it, we are starting an iOS app. We're building it all on...

Adam Stacoviak: Put that in your feature list.

Zach Lloyd: We're building it, it's going to be open source. We're building it all on the public APIs for the factory. And that's like the use case is like what you said. It's like, I just want to be able to tell, conjure into existence products. It's like magic now. It's like you just talk a product into existence and like that will be possible with this. So yeah, we're doing that.

Adam Stacoviak: You know, there's so much you can do with that insane world, really. I mean, the intent there I think is the interesting bit. Because sure, you can sit down and push all the buttons. You can even sit down and type all the things. You can even sit down and speak to your terminal. But you know, if I'm on my phone, I'm walking from here to there, let's say I'm going to lunch or I'm going to the gym, I'm actually living my life as a somewhat healthy human being, right? I'm touching some grass. And on my way to touch that grass, I tell my Warp Factory to do something that just, I don't have to be at my desk for it. I don't have to really think about drastically because a lot of the automation is in place not to take away my human intent or my human ability, but to save me those moments, right? Save me those moments.

Zach Lloyd: Yeah. I mean, that's how, this is how we use it now. And if you were to look at like our Slack, like we're doing like 60% plus of our coding as a group in Slack, which is pretty neat. Where it's just like, yeah.

Adam Stacoviak: 60% plus of coding in your Slack.

Zach Lloyd: Correct. We do it all. I'll tell you some of the things that are cool about it. So you do it in, like let's say I wanted to build something, so, or there's a bug, maybe that's a better example. What I would do is I would grab a screenshot of the bug. I would go into Slack, I paste it in, and I would say like, at, you know, every one of our factories gets like a factory name. So I'd be like, at Warp Factory, can you investigate and reproduce this bug? And you know, tell me if it warrants a spec. And you know, it'll go off and do the thing, right? And then because I'm doing it in Slack, one cool thing is someone on my team might see that and be like, oh, you know, shoot, I caused this regression. I know what it is. And so it's like now you're working in like a team space. And because it's in Slack and it's all in the cloud also, it's like I can go on my phone now. Like I don't even need a special app and I can see the progress of the fix. And what it'll do, it'll like, let's say the agent is going off, it'll be like, oh yeah, I was able to repro the bug. Here are the steps. Here's a video of me reproducing it. Here, I don't think this one needs a spec. Here's a PR. Do you want to review it? And I can open it up and look at it and be like, this looks good or whatever. And so we're doing that and like everyone on our team is doing that. It can be a little distracting maybe, I guess would be like the counter. But it's like I can see what everyone is doing. If someone is like building a product in Slack, I can see how it's going and they can just be like, hey Zach, can you look at the, can you look at this screenshot of how it is and tell me if you think this is the right interface? And so it really does bring, it really is, the collaborative angle is pretty cool. And what's interesting, I'll digress a little bit, is like one of the things that I was very interested in when we started Warp was like, could you make development more multiplayer? We didn't really succeed in that in Warp Terminal. Like Warp Terminal has some multiplayer features, they're kind of cool, but it's like, it turns out people don't really want to get into the same terminal session that often. It's not like a really important user story. But with agents, when they're in the cloud and you're interacting with them in like a shared space like Slack or Linear or whatever, it really does make it so that we can build things together. Like another example is like we build our entire, our entire website, right, is built by one of these factories. We have this one we call Marketing Factory. It knows all of our styles and components and like has like a whole design language that it knows about. And I'll go in there and I'll be like, hey, I want to spit up a landing page that does X, Y, Z. And then our brand designer will come in there and be like, okay, like on the same thread, be like, okay, can we try some diagrams or visualizations that look like this? And it will do the build, give us a Vercel preview, we'll look at it. And it's really cool from a collaboration perspective.

Adam Stacoviak: Yeah, that's a uniquely different style of multiplayer too. Because it's like, it's how humans actually function today.

Adam Stacoviak: Right? I'm the same designer. I walk past, not negatively, but I overhear. I overhear you talking to somebody about X, Y, Z. I'm like, you know what, Zach? We were just actually wrapping up this thing and I can help you with that. That's the overhearing version of the water cooler that sort of left us with working from home since COVID and as engineers we've been working from home forever pretty much. That's the thing that has been this natural human interface that's been missing is this I overheard or I'm invited into a sphere and only when necessary from my input, I can hop in and there's no special invite anymore, you know?

Zach Lloyd: Yeah. I mean, it used to be the way that I would work is like, and I think most developers work like this and probably still do work like this, is like I would do all my iteration like a local Git branch on my machine, on my terminal. When I've tested and it looks good, I'll push up a PR. Maybe I would make like a Loom, like a video of what I did and share that out. And this does have like building the way that we're building now, it does have this cool benefit of like you do it in a public space. I don't want to like overcook the benefits of that. I don't want to like get eye rolls from developers because there is something nice also about like having your own like local area where it's like before you share the thing, you kind of perfect it and then share it. But yeah, I don't want to like overstate the benefits of the collaboration. I do think it's like pretty cool. And it is cool that it's all default available on the go when you do it this way. That's like another thing that I do really like. Like we also have this feature in Warp right where it's like remote control, like you can move a coding agent session into the cloud, but it's kind of nicer if it's just there to begin with from my perspective.

Adam Stacoviak: Yeah. Yeah, I think developing on a laptop is for the birds, you know, really. I mean, you might be on a laptop doing the work, but it's not literally on the laptop. You can close it, walk away, disconnect from the network and nothing changes with the work. It keeps going.

Zach Lloyd: Like, do you have that with your home setup with the tail scale? Yeah, that's really important, right? Yeah.

Adam Stacoviak: Yeah, absolutely. I mean, it's taken a bit to learn that that's the way, but it is the way. And you know, we've been fighting this for years. We wanted cloudy, you know, CDEs forever, cloud development environments. You know, one of our sponsors, coder.com, not trying to shill them by any means, but I like it. They've been pushing this idea for a long time. You've got secrets in your laptop, you got all these things that gets taken, shot, lit with, you know, DRM. There's just so much on the developer laptop.

Zach Lloyd: I'm with you 100% on this. And like, yeah, I wrote this blog like a few years back. It was about why don't these cloud development environments catch on? And the things I said at the time were like, it's like a way more frictionful experience to be remote. If you're doing any kind of like native development, like, you know, native device stuff, it's a real pain. And I was just like, but my bigger point was like, the benefits aren't that great. But with agents, that's also changed. It's like now it's like—

Adam Stacoviak: It's the killer app, man. It's the killer app.

Zach Lloyd: It's the killer app for cloud development because now it's like it really matters. I want these agents working even when my laptop is like not open. And so I think that that is the, like, I want them working when it's not open. I want, you know, the other big thing that you can't do if it's all laptop based, you can't do any automation. Like I can't have agents that are kicked off on my laptop from something happening in Sentry or GitHub. So I think it's like got to be in the cloud at this point.

Adam Stacoviak: Yeah, I agree with that. Okay, so let's talk about some business stuff real quick as we close. So Warp Factories, the last time you raised, I think it was in 2023, I think it was like $50 million. Not a lot of money, right? Not a big deal.

Zach Lloyd: In our world, it's like it's almost not. It's crazy.

Adam Stacoviak: It's still a big deal though. So congratulations on that raise. But I got to imagine with, what is your COGS? Like how do you, do you need to raise more money? Are you getting to a point where a fundraise is coming soon? If so, what will happen? What is like the inflection point for Warp?

Zach Lloyd: Yeah, it's a great question. So we've built like, we've built a coding agent business that has like substantial revenue and that revenue is margin positive, which is good, right? Like we're not selling, you know, $2 per dollar or something stupid like that on the coding agent side, which might sound crazy, but there's been a bunch of companies that have done that for growth. So we have like a little bit of cash coming off of that, but we, you know, we're not like a profitable company. Our focus is on growing and having more capital to grow would be useful. So I think realistically, like we will raise more capital. I don't know the exact timing, probably within the next year, something like that. But we feel like this market that we're in is huge and we have a super interesting position in it. Like we're one of the earliest people with like a really, really good cloud factory infrastructure. And then we have this really huge existing group of people who know and love Warp who are starting to like come in and get off the waitlist and use it and adopt it. And so like I think we have some real advantages in terms of distribution compared to some other, like if you're like a, you know, brand new startup entering this space. Like we have a known brand, we have a big user base. And so I think we're in a really, really cool position. You know, my focus is just on like continuing to grow the business, make sure that the factories business is growing really well because that's like what most of our focus is on. But I think we're in like a super cool position.

Adam Stacoviak: It is a good position. I'd imagine like if, I'm just speculating, you can nod or you can don't answer if you want to. I'm gonna speculate a little bit if you don't mind. If I were in your position, I would want to raise almost as soon as possible. I'm not sure how much, but the way I'd probably deploy that would be to spend more engineering time on building out this factory and not just marketing it, but like making it truly compelling. Sharing the story you just shared with me here on the pod, well, your entire marketing website is built around all this factory automation, that kind of thing. Get more people to buy into that because I fully agree. I think CI has a shelf life. And I think it's my philosophy, I'm gonna coin this right in this moment, okay? This has been in my brain, I'm sharing with you now. It's not continuous integration, it's continuous flow. And that's what I think the future is. Like we don't just integrate, we are there. We're flowing in this cloud, right? With these agents. And you got a unified set of agents, you got a unified set of people with intent that is all business driven with these agents. And it's a constant flow. And I think CI is dead and continuous flow is the next big thing. And I think you're on—

Zach Lloyd: Can I use that or no? Can I use that?

Adam Stacoviak: No, you cannot use that. You can point back to this.

Zach Lloyd: I will say when we pitch factories, a line that I often say is that this is the evolution of CI/CD. And I think this will be as ubiquitous as CI/CD. And like the world a bit is in the position of right now of like, you use this like pets versus cattle analogy earlier on where everyone's trying to like make these little pets for doing factory stuff and there's gonna be like a cattle moment where, you know, you're not using like Puppeteer and Chef and Jenkins to like, you know, babysit machines. You're gonna get onto a real system that lets you, you know, optimize how you're building software. And that's, I won't steal continuous flow, but I might, I like it actually.

Adam Stacoviak: Just don't like it too much. It is mine. I'm being very clear there. Yeah, it is. Well, I've been thinking about this quite a bit. And that's where I think the next evolution is. And you know, you're an early mover of that, not the only mover of that, but I think everyone's sort of going there, right? You've got Cursor doing the same thing. They've been doing this, gosh, with much bigger dollars than you and I've got, right? And they're backed by SpaceX. You got the most egotistical person on the planet with money to burn and wanting to win, right? So like, heaven help us all with the next level of Cursor.

Zach Lloyd: I'll give one comment on that, which is that I do think the second Cursor went to xAI, a lot of our customers start viewing them like Anthropic and OpenAI, like they're in the token reselling business, not in the help my company optimize our costs and productivity business. And so it's actually from the perspective of us like selling our product, companies don't want to necessarily like be like, okay, I'm all in on like one of these model labs as their main source of like, I'm gonna help manage my software development costs because the model labs want to sell them tokens. So even though Cursor has like a gajillion dollars, by the way, no shade to Cursor, Cursor is an incredible group. Like they're so smart. I don't, I think that—

Adam Stacoviak: A lot of great talent.

Zach Lloyd: Really talented. But I don't think that that actually helps their positioning in the market that we're going into.

Adam Stacoviak: Yeah, I agree. I think your perspective in terms of Warp Factories and Cursor as it is today in this very moment, similar in respects of what it does, not similar in its effect, its actual outcome.

Zach Lloyd: Or in terms of how someone's gonna evaluate it. Because like when people evaluate these options, it's more than just based on like the pure product. It's like, who am I getting into bed with from a business relationship and like a longevity perspective? And how do I make sure that I have AI sovereignty and that I'm set up with something that's like neutral in the long term? So I mean, there's obvious, like again, Cursor's a great product, Anthropic and OpenAI have great products, but I think there's some advantage to being like a, you know, more of a neutral open player.

Adam Stacoviak: Do I have my notes right that notable Asians from your lineage is Sam Altman, Mark Benioff, Jeff Weiner, Toby Lütke from Shopify, which you talked about earlier, and Elad Gil? Are those all true? That's not AI slop?

Zach Lloyd: That's all true. They're all angel investors. Yeah.

Adam Stacoviak: So you got the right kind of people to call upon.

Zach Lloyd: Oh yeah, no, we have incredible investors. Like we have Sequoia did our B, GV, you know, I was at Google for a long time, they did our A. Dylan Field, the Figma founder, is a big investor. And so yeah, I think we have like, we have the right people supporting the company for sure, which is pretty cool.

Adam Stacoviak: Well, from the outside in and what you've shared here today, whatever level of disclosure that was from this podcast, I know it's challenging, right, to be in your position to like, how much can I share? How much do I want to disclose about what we're thinking about? And I do the same thing too with my own, you know, like even with telling you continuous flow, like I almost kept that back just because I've been thinking about it for so long.

Zach Lloyd: I won't use that. I promise I won't use that. I do like it. Unless you grant me some sort of permission, yeah.

Adam Stacoviak: But CI had it right. It's just not CI anymore. Now it's flow. That's how I feel. Man, I look forward to your next chapter. I'm ecstatic about Warp Factories. I think you're in the right position. Whatever button you have to push, push it super hard and take Warp Factories to the moon. And anyone out there listening to this, you have a waitlist, is that right? So you can request early access right now, is that right?

Zach Lloyd: Yep.

Adam Stacoviak: How soon are you letting people in?

Zach Lloyd: We're letting people in. So what we're doing right now is you come get on the waitlist. I don't know how long it will take for you to get off, but what we're doing right now is like we're kind of manually onboarding people. So just doing like a walkthrough with them. We want to see how people like come into the product, how they use it. And then we're doing like some higher touch stuff where it's like once you're in, we want to be in a Slack channel with you. We want to, you know, get feedback just because we want to make sure the product is awesome. I don't think we'll be in this like early access phase for too long and we are letting people off the waitlist for sure. So would love for people to come register interest and we hopefully can get you in.

Adam Stacoviak: Yeah. Well, cool. Go to warp.dev if you have a need. Who is, maybe give it a lens. Who would be the best to let in now? Like what kind of problems do they have? It might be obvious. Like who are you looking to really serve in this moment?

Zach Lloyd: Yeah, so the people who we would love to come in are people who are working on like automations at their companies, honestly. And it could be like anything from a 10 person company to a 10,000 engineer company. If you are someone who is like, okay, I want to try and put, you know, Claude Code in a Docker container and automate this and that. And if you've already tried to play with it, like play with this mode of building, of trying to build your own automations. Or if you're on a team at a company that is doing this, like on like a dev platform team, that's like our like real target is people who are like really trying to do this for their companies and measure the productivity of these different approaches and want to try out different infrastructure for it. That's like the highest signal. But we'll onboard all sorts of people, but like that's like what I think of as the best fit.

Adam Stacoviak: Very cool.

Zach Lloyd: It's like whomever the person would be who is like choosing whether to use like Sentry or is choosing to use like, are we gonna use Postgres or MySQL? Like whoever picks infrastructure and evaluates that specifically for developer platforms is like a great person to come try this.

Adam Stacoviak: So pretty much every platform engineer on the planet.

Zach Lloyd: Platform engineers. I should have just said that. Sorry. Yeah.

Adam Stacoviak: Well, I was thinking about that. I was like, you know, what is that title? Because like we all kind of like—

Adam Stacoviak: Give it a name to tame it. It's a common thing, like name to tame it. Give me a title, not because you want to pigeonhole me or make me this thing, but like give me a sphere that is my realm. Platform engineer, right?

Zach Lloyd: I'll be more precise next time. Platform engineers, please come try it.

Adam Stacoviak: There you go. Yeah, very cool, very cool. Anything left unsaid? What, anything whatsoever, Zach?

Zach Lloyd: No, this was awesome. I really appreciate you having me on. This was like a super fun chat. Yeah, I would love to talk again when things are even crazier and more different.

Adam Stacoviak: Even juicier?

Zach Lloyd: Yeah, for sure.

Adam Stacoviak: All right, cool. Zach, I'm a fan. I use Warp Terminal. I'm not a user of Warp Factories just yet, but I am a fan of what you're doing, so keep doing it. Thank you for coming on the pod. Appreciate you.

Zach Lloyd: Thanks, Adam. This was awesome.

Adam Stacoviak: Well friends, what stays with me from this episode is Zach admitting that for all this automation, he still has to use the thing himself. He doesn't trust agents to do that for him just yet. We still need to feel it. Factories put the whole loop in code so you can measure it, test it, and let agents propose their own improvements, and that is real progress. But drift compounds, and the more a system tunes itself, the more someone has to keep it honest. Zach's fear isn't that software gets cheaper, it's that it gets worse. B-minus software nobody wants to use. And he's betting that great experiences are still worth paying for. And let's be honest, we've always had slop. Now it just comes at scale. Here's a few questions to take with you. Where in your own work do you still need to feel it? What would a factory learn by watching your team? And when the loop runs without you, who decides what good looks like? Of course, a big thank you to my sponsors for this show: coder.com, clickhouse.com, deepgram.com, fingerprint.com, and of course our friends and partners at fly.io. And to the mysterious break master cylinder, those beats always banging. Well, that's it, the show's done. Thank you for tuning in. We'll see you on the next one.
