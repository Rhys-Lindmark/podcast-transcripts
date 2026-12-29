---
{
  "id": "80cee744dccb52fa",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Perplexity’s AI Agent Infrastructure",
  "date": "2026-12-29",
  "published": "2026-12-29T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/perplexitys-ai-agent-infrastructure/",
  "audio": "https://media.transistor.fm/f9adb0b1/7d6520fd.mp3",
  "duration": 1672,
  "description": "AI agents are increasingly taking on complex, autonomous tasks, from researching a question across many sources to carrying out long, multi-step jobs that unfold over hours. Doing this work requires running code the agent generates on the fly, coordinating many models that hand off to one another, and drawing on outside tools and data through connectors. These requirements create hard engineering challenges around isolating untrusted code, orchestrating many models, and keeping sensitive data under the user’s control. Perplexity is a leading AI search engine that also develops agentic tools that take on real work for users. This has brought the company into contact with some of the hardest problems in AI infrastructure. To make that work reliable, the team has invested heavily in the layers beneath the product, from safely running AI-generated code to deciding what should run in the cloud versus on a user’s own device. Nate Kupp is a VP of Engineering at Perplexity, and he previously worked in data and infrastructure at companies including Apple, Dagster Labs, Thumbtack, and Instacart. In this episode, he joins Gregor Vand to discuss sandbox isolation, snapshotting long-running agent sessions, and how Perplexity splits work between local devices and the cloud to balance cost, privacy, and capability. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Perplexity’s AI Agent Infrastructure appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/12/SED1996-Perplexity.txt",
  "words": 4954,
  "slug": "2026-12-29-perplexity-s-ai-agent-infrastructure",
  "summary": "Nate Kupp, VP of Engineering at Perplexity, talks with host Gregor Vand about the infrastructure behind Perplexity's agentic product, Computer. He covers SPACE, Perplexity's in-house Firecracker-based sandbox platform for running AI-generated code, how long-running agent sessions are snapshotted and resumed, and how the company splits work between local devices and the cloud for privacy and cost reasons.",
  "takeaways": [
    "Perplexity built its own sandbox platform, SPACE (Sandboxed Platform for Agentic Code Execution), on Firecracker microVMs orchestrated with Kubernetes after finding off-the-shelf sandbox providers didn't meet Computer's requirements, and plans to open source it.",
    "Secrets never enter the sandbox: a sidecar outside the sandbox boundary intercepts network traffic and injects credentials at request time, which Kupp says gives flexibility and stronger security guarantees.",
    "SPACE snapshots full session state, including memory and disk, roughly every minute using Btrfs, stores them in S3, and retains at least a week of snapshots so long-running sessions can pause, resume, and move between nodes.",
    "SPACE is designed to be deployment-agnostic, wrapping AWS-specific dependencies like S3 behind pluggable interfaces so it can scale down to local devices as well as run in the cloud.",
    "Perplexity co-designs its agent harness with post-trained models rather than reaching for an open source harness like LangGraph; Kupp credits this full-stack investment for better task completion and says connector extensibility matters because every customer's Salesforce instance differs.",
    "The default cloud Computer uses a primary orchestrator model (GPT, Claude, GLM, or Kimi) that delegates to roughly 15 sub-agent models, each backed by SPACE sandboxes and connectors.",
    "Hybrid compute (built with Apple) starts in the cloud but runs a fully local PII classifier on the user's documents and prompts them to switch to on-device processing when sensitive data is detected, keeping that data off the cloud.",
    "Portable Computer (built with NVIDIA) runs the harness and a post-trained Qwen 27B orchestrator entirely locally with speculative decoding, requires 24GB of VRAM on RTX devices, and prompts the user for approval before escalating a task to a cloud model."
  ],
  "topics": [
    "ai agents",
    "infrastructure",
    "open source",
    "evals",
    "privacy"
  ],
  "guests": [
    "Nate Kupp"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Perplexity’s AI Agent Infrastructure

**Software Engineering Daily** · 2026-12-29 · 28 min · [Original episode](https://softwareengineeringdaily.com/podcasts/perplexitys-ai-agent-infrastructure/)

## Summary

Nate Kupp, VP of Engineering at Perplexity, talks with host Gregor Vand about the infrastructure behind Perplexity's agentic product, Computer. He covers SPACE, Perplexity's in-house Firecracker-based sandbox platform for running AI-generated code, how long-running agent sessions are snapshotted and resumed, and how the company splits work between local devices and the cloud for privacy and cost reasons.

## Takeaways

- Perplexity built its own sandbox platform, SPACE (Sandboxed Platform for Agentic Code Execution), on Firecracker microVMs orchestrated with Kubernetes after finding off-the-shelf sandbox providers didn't meet Computer's requirements, and plans to open source it.
- Secrets never enter the sandbox: a sidecar outside the sandbox boundary intercepts network traffic and injects credentials at request time, which Kupp says gives flexibility and stronger security guarantees.
- SPACE snapshots full session state, including memory and disk, roughly every minute using Btrfs, stores them in S3, and retains at least a week of snapshots so long-running sessions can pause, resume, and move between nodes.
- SPACE is designed to be deployment-agnostic, wrapping AWS-specific dependencies like S3 behind pluggable interfaces so it can scale down to local devices as well as run in the cloud.
- Perplexity co-designs its agent harness with post-trained models rather than reaching for an open source harness like LangGraph; Kupp credits this full-stack investment for better task completion and says connector extensibility matters because every customer's Salesforce instance differs.
- The default cloud Computer uses a primary orchestrator model (GPT, Claude, GLM, or Kimi) that delegates to roughly 15 sub-agent models, each backed by SPACE sandboxes and connectors.
- Hybrid compute (built with Apple) starts in the cloud but runs a fully local PII classifier on the user's documents and prompts them to switch to on-device processing when sensitive data is detected, keeping that data off the cloud.
- Portable Computer (built with NVIDIA) runs the harness and a post-trained Qwen 27B orchestrator entirely locally with speculative decoding, requires 24GB of VRAM on RTX devices, and prompts the user for approval before escalating a task to a cloud model.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: AI agents are increasingly taking on complex, autonomous tasks, from researching a question across many sources to carrying out long, multi-step jobs that unfold over hours. Doing this work requires running code the agent generates on the fly, coordinating many models that hand off to one another, and drawing on outside tools and data through connectors. These requirements create hard engineering challenges around isolating untrusted code, orchestrating many models and keeping sensitive data under the user's control.

Perplexity is a leading AI search engine that also develops agentic tools that take on real work for users. This has brought the company into contact with some of the hardest problems in AI infrastructure. To make that work reliable, the team has invested heavily in the layers beneath the product, from safely running AI-generated code to deciding what should run in the cloud versus on a user's own device.

Nate Kupp is a VP of Engineering at Perplexity, and he previously worked in data and infrastructure at companies including Apple, Dagster Labs, Thumbtack, and Instacart. In this episode, he joins Gregor Vand to discuss sandbox isolation, snapshotting long-running agent sessions, and how Perplexity splits work between local devices and the cloud to balance cost, privacy, and capability.

Gregor Vand is a security-focused technologist, having previously been a CTO across cybersecurity, cyber insurance, and general software engineering companies. He is based in Singapore and can be found via his profile at vand.hk or on LinkedIn.

Gregor Vand: Hello and welcome to Software Engineering Daily. My guest today is Nate Kupp. Welcome, Nate.

Nate Kupp: Hey, great to be here.

Gregor Vand: Yeah, so you are the VP of Engineering at Perplexity, a company that I think a lot of our listener base will be familiar with. Equally, if anyone is not familiar with Perplexity, we'll get there in just a moment. As we like to do, it'd be great just to hear a little short TLDR of your background before actually joining Perplexity. A couple of companies there I think some of our listener base will be familiar with.

Nate Kupp: Yeah, so I've been in engineering and in infrastructure, particularly my whole career. I started off at Apple after my PhD and I've worked on all flavors of infrastructure, spent a lot of time on data infrastructure, especially. But a couple of hops along the way, I spent quite a few years at Thumbtack building out the core infrastructure team. And then most recently was at Instacart for about four and a half years, leading the data infra team there and building out a lot of our data systems and tools. And yeah, been over here at Perplexity for about a year. I look after infrastructure and enterprise engineering here and just been a ton of fun so far.

Gregor Vand: Yeah, amazing. So I'd love to just sort of get straight into it. I mean, if I think of my initial understanding of what Perplexity was back in, I don't know, maybe three years ago, it was the sort of AI search engine, if you like. That was how it was received as an end consumer. Now we fast forward to today, a whole bunch of very exciting things to talk about. Things like sandbox infrastructure and post-trade models and local inference. So I'm curious, when did that shift happen, I guess, with Perplexity?

Nate Kupp: Yeah, what's been really cool to see over the past year, you know, earlier this year, we launched Computer, which is our agentic platform for knowledge work. And from an engine perspective, an awful lot of the foundational primitives underneath the computer were part of our search product, too. Right? And so from the infrastructure platform perspective, in many ways, I view computer as like a very natural evolution of what existed in our search infrastructure, right?

So we continue to really invest in building kind of a world-class search engine, crawler, ranking, retrieval, all of that machinery. But then the other primitives in play of agent harnesses and inference across embeddings and models across sandboxes, all of these kind of core components we've just been continuing to invest in. And at the end of the day, the product experience that we're delivering is really just an orchestration of a lot of underlying platform primitives that we assemble together to get you to done in terms of whatever task you might be trying to do with computer.

Gregor Vand: Yeah, okay. Makes a lot of sense. I'd love to start with SPACE. That's like actually an acronym. Stands for Sandboxed Platform for Agentic Code Execution. And sandboxes in general are becoming - I mean, understatement to say they're becoming a bit of a hot topic across many AI companies and many non-typical AI companies as well. Could you walk us through like what even is SPACE? Why did it come about?

Nate Kupp: Yeah. As we built Computer, we originally were using other sandbox providers to support the Computer experience, and we quickly realized we had pretty unique requirements in terms of how Computer works and then what that means for our sandbox platform. And so early this year, we made the call that we really needed to build this ourselves and build it in-house. It's just like a really critical component of making computer work well.

What SPACE is, a sandbox platform. Many companies are building this right now. Ours is Firecracker-based, and we basically use Kubernetes to orchestrate running things on Firecracker VMs as kind of the core cloud-based implementation of SPACE. And a lot of the work this year has been just driving hard from getting from initial version towards really getting our reliability and performance to a place that we want it to be from a product perspective.

It's been a really cool journey along the way. I mentioned earlier, some of the requirements look pretty different in terms of what we needed from Computer. But the way the Computer works is we have many very long-lived sessions. We have a lot of like pause and resume behavior. We want to be able to take a sandbox and spin it down on one node and bring it up on another node. And so a lot of the work that we did was around supporting all of these behaviors across the platform.

I'd say then we also built this in mind with, over time, we really want to be able to support sandboxes across a really wide range of environments and deployment targets. And so the core version that we've launched with is really oriented around a cloud-based deployment with this Kubernetes orchestration. But we've built this to scale all the way down to local. And I'm sure we'll talk a little bit about some of the work that we're doing on local Computer. But in our view, I think the way that we wanted to support Computer is to be able to go really broadly across a really wide range of deployment targets.

Gregor Vand: Yeah. I guess just going into some of the technical bits there, like you already mentioned, Firecracker, micro VMs. Just for those that aren't familiar, what does that kind of kernel-level isolation unlock that say a container cannot?

Nate Kupp: I'd say I think it's conceptually pretty similar to containers, but you can think of it as providing a greater level of isolation. Right? And so we sort of think about it this way, right? When you run JavaScript in your browser from the web, it's fundamentally untrusted. And someone on the team once said you kind of think of it as like all this code is always trying to kill you and you need to make sure that you've really locked it down.

We think about it the same way, right? Is it like anything can run in a sandbox, any user or any LLM can go spin up whatever code there. And so we really want to make sure that we have kind of the highest level of isolation we can kind of provide around this.

Gregor Vand: Yeah. Okay. And in terms of the credential model there, my understanding is sort of like secrets effect. We never actually enter the sandbox. They're sort of injected from outside just at that moment that they're needed. How does that actually work in practice?

Nate Kupp: So we're intercepting requests going in and out of the boundary of the sandbox and adding off material there. And that model has been great for us in terms of of really letting us have a lot of flexibility in how we handle security and ensuring that we can provide guarantees around behavior of the sandbox in production. But yeah, I mean, that's fundamentally it, right? Is it like, okay, there's effectively like a sidecar running outside of the sandbox that is going to be handling all of the network traffic so that we're never putting any sort of off material into a sandbox directly?

Gregor Vand: Yeah, makes a lot of sense. And then like in terms of - I guess it's a micro VM, so it's a VM. Actually, snapshotting the states there, I believe. It's like you're actually snapshotting almost every minute. Yeah, how does that, I guess, scale? And how are you actually doing that?

Nate Kupp: Yeah. We use Btrfs. But at the end of the day, yeah, we snapshot these. We save them to Box source S3. Our rolling snapshots are landing there. Yes, we capture everything of the full session, right? Memory, disk, everything. And then we hold on to about a week of snapshots at least in terms of the full snapshots on S3.

Gregor Vand: Okay. I think, yeah, just as a wrap up on SPACE, it was also designed to be back-end agnostic effectively. It can run anywhere. Is that like -

Nate Kupp: Yeah, so I'd say the core design is around - we primarily run on AWS. So the initial version that we've launched is anchored on AWS, but we've built with other deployment environments in mind. And so that each of these places where we depend on, say, S3 or other AWS-specific technologies, we wrap those so that that's pluggable. And our intent is to support a pretty wide range of deployment targets. One of the things we just shared recently, that we're planning to open source SPACE in the next couple of months. And so we're pretty excited about sharing this broadly and getting this out in front of the broader community.

Gregor Vand: Amazing. I'm curious, we've had many companies where this has happened. They've had a product and then gone through the motions of open sourcing it. What does that sort of look like inside Perplexity and how did that decision come about?

Nate Kupp: Yeah, I think we've been pretty excited about going down this path for a while In our mind, I think it's a great, valuable thing to have more eyes on the code. And the more that we can all work on a shared platform of this layer of the stack I think is super valuable. And for us, it's felt like a very natural extension of this path that we are already on of like, okay, we've designed this to be pretty flexible and to be able to run in a lot of different environments. And so with that, we've kept the Perplexity-specific pieces to a minimum anyway, right? And so it made a lot of sense that we were sort of already on a very natural path to make this happen.

Gregor Vand: Yeah, that's really exciting. So yeah, definitely look out for that. Moving on, definitely want to get onto - you've hinted at it, but portable computer and hybrid compute. And I think there's a lot to sort of dig in there. But before we get there, the actual harness and connectors that have been put together by Perplexity. A lot of teams would just like reach for, say, LangGraph or like an open source harness, but you've actually co-designed the harness and then post-trained a model from scratch. Who is that with and how does that all work?

Nate Kupp: We end up having to do quite a lot of work in the whole stack, right? At the end of the day, what we're trying to deliver with computer is the best possible experience that you can get in terms of doing common knowledge work tasks. And to achieve that, then we're sort of working at all the layers underneath of, okay, we need to work on the harness and the models and inference and our search infrastructure and our connectors infrastructure and all these other pieces.

But as you just alluded to, I think there's been a lot of value where as we've gotten into it of almost co-designing a lot of these pieces and post-training different models as part of the stack of investing in the way that we bring connectors into the harness, et cetera. And I'd say one of the things I've been learning for me along the way is there's just like so much complexity there of even you pick one specific connector that are like plugging into Salesforce or something like, well, every company's Salesforce instance is completely different, right? And so then how do you build the right extensibility points and ways that you can kind of accommodate that has been super interesting from a platform perspective.

Gregor Vand: Yeah. Could you just like walk through some of those connectors and like what's the purpose of those and like how - I guess also comparing this again to if someone was to have just reached for, say, LangGraph or anything open source, what does the computer harness bring that those don't?

Nate Kupp: It's funny to think about how best to express this. I'd say the thing that I've been most impressed by is, at the end of the day, all of this investment across the whole stack just gets you to done, gets you to a better outcome far more often than any of the other tools that I've seen. And it's been really cool to see all of the work come together. And often it's, yeah, we'll see it in quantitative results in terms of performance on evals and whatever else. But I'd say even just in the qualitative, hey, I asked Computer to do X and it came back with something that's pretty good and I can iterate on it, right?

And so I find that most often that's where it shows up to me most viscerally is like the trust that I've built up in the tool that it's generally going to do better than the other tools at my disposal. But yeah, I think that's the end result. And then underneath, it's been a lot of this work, the different layers that I talked about.

Gregor Vand: Yeah. And in terms of the model selection, I believe it's Qwen, a local instance of Qwen, and then gets escalated to Opus where needed. Is that the right way to think about it?

Nate Kupp: Yeah. The way that we've been - I'd say, honestly, we've been on this journey of exploring a bunch of different ways that we can kind of provide the best experience across what's happening locally on a local device versus what's happening in the cloud. And so I'd say the default computer experience is entirely cloud-based. We'll use a primary orchestrator across one of the GPT models or Claude or GLM, Kimi, etc. And then that model will orchestrate across, say, 15 other models as sub-agents that can go and do work. And underneath each of those, then they're using space for sandboxes, they're using our connectors, they're using other inference, etc. So that's kind of the default experience in computer where we're orchestrating across all of those different components.

And then I'd say we brought that down to a local environment in two different ways. One is where we've done what we call hybrid compute. We've done this with Apple where we start off in the cloud and our default is cloud, but if we identify that there's PII or sensitive information that you're working with, we'll prompt you first if you want to do that entirely locally rather than sending that up to the cloud. And so in that context, then that data is never leaving your device and working on your local Mac. That's like the hybrid model.

And then more recently, we've been doing a bunch of work with NVIDIA on what we call a portable computer that is like a fully local version. And so for the portable computer, this is both the harness and the model, like everything is running locally. And in that context, we're using Qwen 27B as the core orchestrator inference that's running locally. We launched with DGX Spark and then today released more broadly across RTX devices across Windows and Linux. And so in this model, then it's kind of a fully local experience and it can go up to the cloud if you ask it to or if it recognizes that it needs frontier intelligence for a particular task. But otherwise, everything will stay 100% local.

Gregor Vand: Yeah, definitely have to dig in on both of those. Maybe starting with portable computers. So as you said, it ships the entire stack on NVIDIA DGX Spark. For those that aren't aware, that's sort of like just a super server box from NVIDIA. I couldn't quite figure out, do you go to Perplexity and buy the Spark with this all loaded? Or do you buy the Spark separately? Or how does that work?

Nate Kupp: Yeah, if you buy the Spark separately, then you can go to our website and download it. And then if you have a Perplexity Pro or Mac subscription, then you can use this. For me, what's cool about this is we've bundled all of the work. Usually getting inference, et cetera, running on Linux is a whole thing. It's kind of this cool out-of-the-box where you just hit go, and it downloads all the models, and it sets everything up, and then you can just go and essentially use zero tokens in the cloud. It's all running on your local DGX Spark. We launched with DGX Spark and then now we've kind of extended where any RTX device with at least 24 gigs of VRAM will be able to run this.

Gregor Vand: What was the kind of user customer profile that sort of was in mind? I mean, this is quite like a big investment, obviously for you guys, but also for the customer as well. I'm curious what the typical use case for this is?

Nate Kupp: Yeah, we're pretty excited about local. And I'd say it's obviously like early days, but I think there's a ton of momentum here. And seeing just how quickly the models are getting better, the hardware is getting better. And there's obviously a pretty wide range of scenarios where maybe you have like very sensitive data, whether it's like financial information or health information where you'd prefer to keep this local and not send it to any cloud provider. And this sort of use case, now you can do this fully at home, right?

Gregor Vand: I guess then looking at - again, from my understanding, portable computer is where it starts local and then escalates it to cloud when needed. And then we'll get onto hybrid in a second, which is kind of the other way around. So when does that escalation - what is that escalation decision, I guess, on portable computer like?

Nate Kupp: Yeah, so I'd say we really focus first and foremost on getting as much as possible to run fully locally as possible, right? And so we work on a post-train Qwen 27B model with DFlash 2 speculative decoding. And with that, we were going to get quite far in terms of a pretty wide range of tasks that can just be fully local. But as part of post-training that, we also post -trained in this escalation. In scenarios where a particular task is going to be beyond the local model, it can prompt the user, "Okay, do you want to go and escalate this to a cloud-based model?" and then ask for approval.

Gregor Vand: Okay, yeah. And I think we just got the note from you guys that it's also now available on NVIDIA RTX GPU PCs as well.

Nate Kupp: Yeah. And that's where we started with DGX. It's obviously a great platform and a lot of firepower to run something like this. But from the beginning, we wanted to build something that would be as broadly accessible to RTX users as possible also. And so that's where we launched it to RTX across Windows and Linux and with that 24-gig kind of VRAM minimum. And really, it's all about just kind of where we notice is given the current landscape of models, that's about the sweet spot of where you can get really great performance locally without compromising too much on inference speed.

Gregor Vand: Yeah. I mean, I think that's kind of clear, this being a local first and then escalate up to cloud, up to cloud, down to cloud. Yeah, that is where the user wants to do the lion's share on their local device, and obviously with the hardware that NVIDIA can provide for that. If we then look at the hybrid compute, that is kind of the other way around, which you start cloud first, but it can then come down to local. Yeah, could you just walk us through that architecture? And then you touched on it earlier, but this idea of a PII classifier, because that's kind of how this, I guess, can only work at all in practice is like how to understand what is a very sensitive piece of data versus not as well.

Nate Kupp: I think you actually captured it pretty well, right? It's sort of the mirror image of going the other direction, starting with this cloud-based orchestration and then bringing it down to local for sensitive work, right? And in that flow, then we have this fully local PII classifier that makes that kind of decision based on the documents or files that you're processing and then prompts the user in terms of making a decision.

And maybe what I say here is across the board, our motivating principle as we've been exploring this space is really we want to, as much as possible, put privacy and security governance in the hands of the user and give a lot of control to our users in terms of what's happening with their data and how all this is working. I think we're in a really exciting time, where now as the capabilities of local devices are getting quite good, there's a lot of these different ways that we can go and put this together into like some pretty cool product experiences.

Gregor Vand: Yeah. I think it was a couple of weeks ago, it was hybrid compute very much on Mac specifically. Or was it before Mac? And then, I guess, what was the decision to make it Mac possible that I think, okay, everyone runs Mac basically. But what, I guess, challenges from the pre-Mac to the Mac version were there?

Nate Kupp: I'd say maybe it's less challenges and more - we've been on this kind of journey and it felt like a very natural evolution of before portable computer, hybrid compute, we had kind of local clients that run on Mac and Windows, etc. But we're just kind of clients pointed at the cloud-based computer. And so I would say all of this work is representative of us as we've been exploring what's possible and kind of creating these kind of more local product experiences and bringing more - kind of pushing leftward the experience to the clients where we can do a lot more there rather than everything going directly to the cloud.

Gregor Vand: Yeah, that makes sense. So I guess looking beyond, I guess, portable computer, hybrid compute, what can you share is Perplexity kind of thinking about? Where are you thinking of taking things? You've kind of covered off all the, I would say, major bases now, like with computer itself and then sandbox and then local. Where do things go next?

Nate Kupp: Yeah, one thing I'd say that we're really excited about is just open source and open-weight models in general. I think it feels like the whole world is moving in this direction and in a lot of places, especially seeing NVIDIA's work here, and we work really closely with them, but with the Nemotron series of models and everything they're doing there. There's just a lot of really exciting stuff going on, I'd say across the board on open source in the AI ecosystem. And so very excited about everything there.

And for us, because we sit in this layer of the stack, we're orchestrating over everything that's happening underneath. We're pretty excited to see as any of these things develop and get better, then we can kind of just directly fold that into the computer experience and improve the quality of experience or reduce the costs or both, right? That's one direction that I'd say I think we're pretty excited about.

And then second, yeah, I think as the ecosystem develops, being able to flexibly orchestrate across a pretty wide range of local devices and hybrid cloud environments and being able to give our users kind of that full dynamic range of where they want to run inference and where the harness can run and connectors and all these other pieces. I think there's a lot of really cool stuff that we can do there to fit together the pieces of how we're meeting compliance and governance and security and privacy needs while managing the costs around inference and AI deployment. And kind of thinking across the full gamut of consumer to enterprise and business context where you have a lot of constraints in terms of where data lives and data sovereignty, et cetera.

Gregor Vand: Yeah. You touched on obviously all the open-weight model relying on what - Qwen being one of them. But just sort of how that ecosystem is developing. We've talked about it quite a lot on the podcast itself. And based on when we're recording the whole NVIDIA buying Hugging Face obviously is quite interesting. Sort of how did you choose Qwen, or how do you think about evaluating this quite huge ecosystem now of open-weight models, and sort of how do you see that evolving with the Perplexity product?

Nate Kupp: You know, I think honestly, one of the biggest investments that we've made along the way and the work around Computer is evals and benchmarks and really understanding the performance of different models underneath of Computer. And so that motivated a lot of the work on portable Computer and Qwen, et cetera. And so I think as the ecosystem continues to evolve, we'll continue looking across these. And I expect we'll continue to be bringing whatever new models come out to bear on the computer product. And that's across both the local context and cloud.

Gregor Vand: Where's the best place for users to kind of get started? I guess, which product? But you just start with Computer. And then what's the best -

Nate Kupp: Yeah. I mean, if you've got a DGX Spark or an RTX device. I think just the portable Computer experience is super cool. It's like pretty wild to like go in on a device that's not even talking to the internet to have a large swath of human knowledge available to you on a five by five-inch box. It's pretty cool.

I think for me, I tend to use Computer just like very heavily in day-to-day work. And I think it's quite cool to see how far things have come in terms of our ability to orchestrate, especially like very, very long running tasks. I was actually doing something over the weekend. I was digging up a kind of family history of my grandparents and their grandparents. And it's just amazing to see, it goes through all sorts of government databases, et cetera, and digs up all sorts of documents that I had no idea existed. And so just very cool to see. I think for me, what I'm most impressed by is as we've gotten these agentic tools to a place of just persistence over tasks that now are hours and days, timeframes. Yeah, it's pretty exciting to see where it's all going.

Gregor Vand: Yeah, absolutely. Does Perplexity have a conference coming up or anything like that? Or where's the best place for people to get to experience Perplexity beyond the platform?

Nate Kupp: No conferences that I'm aware of at the moment. But yeah, I'd say primarily just go check out the product and try it out there.

Gregor Vand: Amazing. Okay. Well, thank you, Nate, for coming on. It's been great to hear all about the products. It definitely piques my interest on all of them. I can't maybe quite find the investment for the DGX Spark right now, but I do like that it's coming kind of downstream through the NVIDIA GPU. So that's good to see as well.

Nate Kupp: I'm sitting in the same position looking at the DGX station with NVIDIA, but yeah.

Gregor Vand: Yeah, very cool concept so. Yeah, well, thank you again for coming on. And we'll be following along.

Nate Kupp: Okay. Thanks so much. Yeah, thanks for having me.
