---
{
  "id": "b32d92fb293bae24",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Uber’s Approach to Running a Software Factory",
  "date": "2026-12-01",
  "published": "2026-12-01T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/ubers-approach-to-running-a-software-factory/",
  "audio": "https://media.transistor.fm/43f6c305/4a0bf228.mp3",
  "duration": 4423,
  "description": "The tech industry is actively working out the best way to organize around agents to speed up software development. It’s a challenging problem because agentic coding produces code far faster than classical SDLC practices were built to handle, and that mismatch creates friction at nearly every stage. The concept of a software factory has recently emerged as a way to frame the problem, treating software delivery like a production line where agents do the work and engineers design, supervise, and improve the line. Uber recently published a viral blog presenting their approach to running an enterprise-scale software factory. Their approach is to build a set of foundational, model- and harness-agnostic building blocks so agents can safely take work from spec to PR at scale while every step stays observable and cost-controlled. Uday Kiran Medesetty is a VP and Distinguished Engineer at Uber, and he’s also the author of the software factory blog. In this episode, Uday joins Matt Merrill to talk about the move toward a supervised agent factory, the foundational building blocks that make it work, keeping cost and quality in check through observability and spend tiers, and the engineer’s changing role as taste, judgment, and fast reviewing replace time once spent typing. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Uber’s Approach to Running a Software Factory appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/11/SED1984-Uber-Software-Factory.txt",
  "words": 12824,
  "slug": "2026-12-01-uber-s-approach-to-running-a-software-factory",
  "summary": "Uday Kiran Medisetty, a VP and Distinguished Engineer at Uber, joins host Matt Merrill to describe Uber's \"software factory\": a set of model- and harness-agnostic building blocks that let agents take work from spec to PR at enterprise scale while staying observable and cost-controlled. He covers the model and MCP gateways, the golden skills repo and AIFX wrapper, the context graph, spend tiers, and how the engineer's job shifts toward taste, judgment, and fast review.",
  "takeaways": [
    "Uber routes every frontier and open-weight model through one model gateway and every MCP — internal services plus SaaS like Slack and Google — through one MCP gateway, so harnesses (Claude Code, Codex, OpenCode) can be swapped without re-integrating tools.",
    "All skills live in a single Git repo split into centrally owned core skills, domain skills, and team folders, auto-installed through Uber's Go-based AIFX wrapper, which Medisetty says was done early specifically to avoid skill proliferation.",
    "The AIFX wrapper registers pre- and post-hooks in each harness and emits OTel metrics, giving Uber per-skill and per-MCP token cost (P50/P90), invocation counts, and adoption data used to decide which skills to invest in or consolidate.",
    "After engineers accumulated 50-100 MCPs and blew out context windows, Uber exposed MCPs as CLI calls through the gateway (\"AIFX MCP call\") so skills discover schemas on the fly instead of registering tools, and bulk-updated all skills with one or two engineers.",
    "Uber caps context at 400K by default because a cache miss past that point is extremely expensive, and it moves controls like subagent pinning from hard to soft defaults so engineers can override when the harness allows.",
    "Spend is managed through monthly tiers: one shared tier across all interactive harnesses with a status line showing month-to-date spend and per-session dollars, plus a separate, deliberately higher tier for managed/background agents to push spend toward automation; upgrades are a ticket with manager approval.",
    "Medisetty reports ~70% of Uber PRs are now built by agents and the background coding agent alone closed ~17% of all PRs last month, while AI code review produces ~40% of all review comments at a 70% addressal rate — addressal rate being the metric used to reject noisy reviewers.",
    "The context graph is a graph database of Uber metadata (services, owners, APIs, Kafka topics, derived tables, full lineage) plus derived intelligence mined from design docs and post-mortems, queried via Cypher as grounding before agents read code; it is refreshed by daily offline jobs, not real-time ingestion."
  ],
  "topics": [
    "ai agents",
    "developer productivity",
    "platform engineering",
    "observability",
    "cost management"
  ],
  "guests": [
    "Uday Kiran Medisetty"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Uber’s Approach to Running a Software Factory

**Software Engineering Daily** · 2026-12-01 · 1 h 14 min · [Original episode](https://softwareengineeringdaily.com/podcasts/ubers-approach-to-running-a-software-factory/)

## Summary

Uday Kiran Medisetty, a VP and Distinguished Engineer at Uber, joins host Matt Merrill to describe Uber's "software factory": a set of model- and harness-agnostic building blocks that let agents take work from spec to PR at enterprise scale while staying observable and cost-controlled. He covers the model and MCP gateways, the golden skills repo and AIFX wrapper, the context graph, spend tiers, and how the engineer's job shifts toward taste, judgment, and fast review.

## Takeaways

- Uber routes every frontier and open-weight model through one model gateway and every MCP — internal services plus SaaS like Slack and Google — through one MCP gateway, so harnesses (Claude Code, Codex, OpenCode) can be swapped without re-integrating tools.
- All skills live in a single Git repo split into centrally owned core skills, domain skills, and team folders, auto-installed through Uber's Go-based AIFX wrapper, which Medisetty says was done early specifically to avoid skill proliferation.
- The AIFX wrapper registers pre- and post-hooks in each harness and emits OTel metrics, giving Uber per-skill and per-MCP token cost (P50/P90), invocation counts, and adoption data used to decide which skills to invest in or consolidate.
- After engineers accumulated 50-100 MCPs and blew out context windows, Uber exposed MCPs as CLI calls through the gateway ("AIFX MCP call") so skills discover schemas on the fly instead of registering tools, and bulk-updated all skills with one or two engineers.
- Uber caps context at 400K by default because a cache miss past that point is extremely expensive, and it moves controls like subagent pinning from hard to soft defaults so engineers can override when the harness allows.
- Spend is managed through monthly tiers: one shared tier across all interactive harnesses with a status line showing month-to-date spend and per-session dollars, plus a separate, deliberately higher tier for managed/background agents to push spend toward automation; upgrades are a ticket with manager approval.
- Medisetty reports ~70% of Uber PRs are now built by agents and the background coding agent alone closed ~17% of all PRs last month, while AI code review produces ~40% of all review comments at a 70% addressal rate — addressal rate being the metric used to reject noisy reviewers.
- The context graph is a graph database of Uber metadata (services, owners, APIs, Kafka topics, derived tables, full lineage) plus derived intelligence mined from design docs and post-mortems, queried via Cypher as grounding before agents read code; it is refreshed by daily offline jobs, not real-time ingestion.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: The tech industry is actively working out the best way to organize around agents to speed up software development. It's a challenging problem because agentic coding produces code far faster than classical SDLC practices were built to handle, and that mismatch creates friction at nearly every stage.

The concept of a software factory has recently emerged as a way to frame the problem, treating software delivery like a production line where agents do the work and engineers design, supervise, and improve the line. Uber recently published a viral blog presenting their approach to running an enterprise-scale software factory. Their approach is to build a set of foundational, model-and-harness agnostic building blocks so agents can safely take work from spec to PR at scale while every step stays observable and cost-controlled.

Uday Kiran Medisetty is a VP and distinguished engineer at Uber, and he's also the author of the Software Factory Blog. In this episode, Uday joins Matt Merrill to talk about the move toward a supervised agent factory, the foundational building blocks that make it work, keeping cost and quality in check through observability and spend tiers, and the engineer's changing role as taste, judgment, and fast reviewing replace time once spent typing.

Matt Merrill is a software engineering leader with over 20 years of experience building and scaling software teams across enterprise and product-focused organizations. His background is in backend development, cloud architecture, and distributed systems design. He currently architects and delivers software products and leads a team of engineers at DEPT Agency. You can learn more about his work at code.theothermattm.com.

Matt Merrill: All right. Hello and welcome. My name is Matt Merrill, and we are here today with Uday Kiran Medisetty from Uber. He is a VP and distinguished engineer. And we're here to talk about Uber's software factory that they've set up with AI tooling. Can't wait to dive into this. Uday, if you want to quickly give an intro in your background. You have a very impressive background. So I would love to just hear briefly how you kind of came up and ended up at Uber.

Uday Kiran Medisetty: Awesome. Thank you so much, Matt. Excited to be here today. I've been at Uber for more than 11 years. Before that, I used to work at VMware for four years. When I joined Uber, we used to have around like 500, 600 engineers. Even our whole marketplace org was pretty tiny at that point.

The first couple of years, I started working on our mobile backend API protocols. Our whole infrastructure used to be pretty simple right then. We used to have just one endpoint called ping for rider and driver. They would hold that endpoint every four seconds and it sent the whole state of the world.

My first task at Uber was to change our rider protocol. We worked on our API gateway. We moved from this one ping protocol to a whole bunch of APIs back then. Then we had to work on creating a proper IDL for all of the APIs so that the client code is generated from it. Then one thing that was interesting for Uber was everything is so dynamic. The whole state of the app, if you look at the app, cars moving around every four seconds.

I worked on our - we call it push protocol, where syncing the state of the app across all of the parties involved. If the driver does something, it gets updated on the rider app or vice versa. Through that, I got a lot of experience both on the rider side and on the driver's side on how our end-to-end trip flow works.

And around 2018-19, when we had to rewrite our core trip fulfillment platform, then I kind of moved down the stack into that business platform layer. We used to have like a notion of one single rider being on one trip. But then we were expanding to mobility, delivery, all kinds of flows. Then we had to create notion of orders, jobs, waypoints, tasks, create like a data model that allows us to represent all kinds of mobility flows all kinds of delivery flows on the same stack. And even for our drivers, then we started calling them earners so that they can earn any kind of thing on our platform. That's how then we have like one common representation for earners as well where they can discover any opportunities, enroll to them and get the orders from the consumer side.

I kind of then moved from this changing the order platform to changing how earners onboard to uber. Then creating an abstraction for that. Then I moved to our fares platform, pricing platform. It's like I kind of moved around like various business platforms over the years from onboarding all the way to trip fulfillment. And I also worked on U4B. Then we had to change a whole bunch of our stuff to make it work for b2b clients.

Matt Merrill: Does that all-encompassing data model, I would assume that includes Uber Eats as well?

Uday Kiran Medisetty: Yeah. That was the main intent. Because if you think original Uber was primarily on demand, point to point. But then we had to go to Reserve, to Moto, to HCV. Now you have not just one rider, you have a bus full of riders. You have multimodal trips. Then you need to also represent three-sided marketplace on the Eats with merchant side and also the courier side. So then we have like an order with a merchant job and a courier job.

Matt Merrill: Oh my goodness.

Uday Kiran Medisetty: And then we can have a large order where you have one single merchant job and many courier jobs so that many couriers can pick up the same order. It's flexible enough to represent a whole bunch of verticals. And that's how even today, almost all any order that goes on our platform goes to the same stack.

Matt Merrill: Wow, I'm a data nerd. So let's change topics and just talk about that data model for an hour and a half. No, I'm just kidding. That sounds fascinating. I love that stuff. And what an interview question, like design the Uber data model. It's not what you think.

Uday Kiran Medisetty: Yeah, we had to write down a whole bunch of past and future use cases back then. We had a list of 200-plus use cases back in 2019 that you would have to represent in one data model. Yeah. And then in the last one year, I've been, maybe first time in my Uber career, not working on a specific business platform, but working on agentic AI for engineers. Then kind of expanded to agentic AI for all employees. Through that, once I got enough footing in that space, also working on some user-facing AI projects, user-facing agents on and off.

Matt Merrill: Yeah, I was going to say that that transition to kind of managing almost a platform. Was that something that you kind of fell into? Were you offered that? Tell me a little bit about that story because that's not something you see every day.

Uday Kiran Medisetty: Yeah. And it was not something I was actively planning about. Last year I was working in our mobility marketplace team. It was something new in my 10 years like working with ML folks, working on how they do pricing, how they do matching. I was getting a lot of kick from that team, trying to learn completely different area than what I used to do in the past.

And around the same time, we were trying to understand, okay, as the - it was like early days offline when Cursor was kind of a thing. This was in Q1 2025. And we were trying to figure out, "Okay, how do we improve the productivity of our team?" And, usually, I would always have one deep specific project. And I also work on a bunch of horizontal areas, whether it's reliability, whether it's productivity, things like that for our org. And I was trying to dig into things are changing. This thing called Cursor is picking up. Then I was kind of the engineer number zero in Cursor trying to get that enabled at Uber. Then I did like a live session with all of the entire org trying to talk about the features of Cursor. How we can utilize that? I wrote the first MCP at Uber. Like, "Oh, this is some cool thing. We can now give it all kinds of tools so it can do things beyond just coding shop."

And then throughout the year while I was still working on mobility marketplace, this was kind of my side job trying to figure out how do I get rest of engineers on board to this. And every month, we used to host a showcase events talking about various use case, various demos, new things that we built.

It was one of the Uber wide six strategic priorities that Dara had laid out on we need to be a generative AI-powered company. Now agentic AI-powered company. And since it was a company-wide priority, and then it became my CTO's priority as well. Starting this year, it became my P0, like my main effort. So now this is what I spend almost all my time on. AI across engineers, employees, and user-facing agents. Yeah, I think it's all one thing led to another.

And then, also, in some sense, in my 10 years, in my total career, this is probably the most amount of change that is happening to how you work ever. And every week I feel like, "Oh, there's something new that even I'm learning." It felt like a thing that it cannot be a side job. It has to be like this is so important for us, so important for the company that this has to be 100% focus for us.

Matt Merrill: That's great that they're making that investment. And as we get into this, hopefully people see you guys are way ahead and it sounds really impressive. So let's dive right in. So you recently did an AI - I think the name of the conference was AI Engineer. It was an AI engineer conference talk, and you also did a follow-up blog post. And basically, you have what you call a software factory that's basically a safe and scalable cost-managed AI system, not only for engineers, but really for the whole company. But since this is a software engineering podcast, I'm going to focus on an engineer. What does an engineer's morning actually look like right now that it didn't about 18 months ago?

Uday Kiran Medisetty: Yeah. Some context, this was around in June, end of June in AI Engineer Conference. We kind of we presented our vision for software factory and where we think engineering is heading to and what kind of building blocks we invested. Some context, we have around few thousand engineers across 12 global tech sites. And if you think about last year, we used to operate in this mode of we first went from autocomplete. Okay, basic Vanilla AI autocomplete. And then what we would call is we were in like delegated phase, whereas after November, after Opus 4.5, the models gotten so good that you could give like a full spec and you can let it execute the whole task.

And then as we started thinking around, okay, how do we get to the point where we kind of move from engineers initiating work to agents initiating work and picking up the work and getting engineers in the loop. That is where we get into supervised factory where agents are ambient, they're picking up events. When alert comes, they resolve it. When CI fails, they resolve it. When spec gets created, they go and start creating the PRs for it and so on. And that we would call as supervised factory. And then the last level you see in kind of the nomenclature in this world is, oh, maybe autonomous dark factory where everything is set up so perfectly that if you just decide what to build things will get built. I don't know when that would happen. But this one is just setting a trajectory of where we are and where we need to go.

And if you think about life of engineers at Uber today, which is more than - we don't have like perfect visibility even on some of the coding agents. But with the visibility that we have, we know at least 70% of all PRs are built by agents, whether it's interactive or whether it's cloud agents. And we have our own background coding agent so that we can switch across different harnesses, different models. And last month, it did close to 17% of all of the PRs at Uber, where engineers just give the spec and then they move on and it does the whole work and creates the PR.

Matt Merrill: That was one of my questions. The engineer does the spec. How does that look? Do you have somebody working on some sort of business level spec and a technical spec or is it a combination?

Uday Kiran Medisetty: This one is once you get into maybe a task level, not the full design doc spec level. Right now, we are figuring out what is a good form factor for PMs, designers and engineers to work on one shared spec bundle that gets translated into a whole bunch of task board that gets picked up by all of these background coding agents. We have a whole bunch of explorations around this done by different engineers in different teams. And now we are trying to pick, okay, what are some good paths that we should platformize and iterate on that?

But our goal is trying to go from bottoms up. Let's build the foundations that we would need no matter what orchestrations we did in the past. Because without having the right foundations, then whatever we build at the top won't necessarily work. But the minimum foundation is, okay, you need a really good background coding agent that has all of the tools it needs to go from a spec to a PR.

The reason I say that is, when we first build that background coding agent, it was really good for creating simple migration, simple upgrade, simple refactor, simple test. But it wasn't great for building real feature task where you want to look at your app before and after or your web app before and after. For that, we need to then integrate with emulators, integrate with an environment where it can deploy the changes, self-validate the changes. Now we have some of that in place, whether it's web or mobile or backend, it can deploy changes to an environment, check the APIs before, after, check the web screenshots before, after, and then give us proofs. Because then we can start getting into automating the full feature development. Otherwise, we'll get into more or less doing all the maintenance kind of tasks.

That was one big area of work. And we are still heavily iterating on this. Because once you go into the depths of that, you'll uncover, okay, what are the things you need. Okay, if you want agent to verify if you made a change to a specific module, then you need to also tell it how to provision the test accounts, how to go from login screen to that screen in the app. Our app is very complex. How to set up all the things that engineers would normally do to sanity test? What kind of integration test exists for that? What needs to be updated? This whole bunch of - I mean, we have probably thousands and thousands of tests. We need to like get all of this in a mechanism where agents have access to this context so that it can work on that. That is kind of our coding face, coding agents. Whether we give access to a whole bunch of interactive harnesses. We have Claude Code, OpenCode, Codex. Engineers can pick any of that.

Matt Merrill: Oh, they have choice. Okay, that's cool.

Uday Kiran Medisetty: Yeah. And then we have the background coding agent. The 70-plus I mentioned is cumulative across all of these agents whether running locally or background in our cloud. The other thing we worked a lot is, okay, now that you have a PR generated, how do we break it apart into all of the pieces? And how do we give it a boost using AI?

First thing is whole bunch of CI failures that used to happen in the past. We moved more and more to inner loop. So that when the agent generates a PR, it can go and it knows how to get lint coverage, what kind of checklist it needs to create a PR, run some simple AI code review so that it can go and quickly fix all of that before it create the PR, so that the probability of any CI failures dramatically goes down.

Then we already talked about the visual validation, which is API, web, mobile, visual validation before and after. Then AI code review. We've been spending more than a year on this. We have our own AI code reviewer. Right now, I think across all of the comments, human or AI, probably like 40% of all comments are AI comments with 70 % addressal rate, which is if we post a comment, did that comment got addressed or not?

Matt Merrill: Oh, I see.

Uday Kiran Medisetty: Because we can track the change to the code that was made in the next iteration. So we can track if the comment got addressed or not. That's one of the outcome metrics we track. Because if the addressal rate is only 10%, that means all of your comments are like noise. So then they're not good. So then we want to make sure high addressal rate for these comments.

Then the big whole bunch of toil used to happen is just getting all the CI jobs to be green. We have a whole bunch of CI jobs that fail for all kinds of reasons. Looking through those logs, getting them green is a lot of work. So then we have like a self-healing CI now, which will go and look through the failures. And then we are trying to go from the highest failing CI jobs on that list so that we can have good ROI quickly. And for each one of them it will decide, okay, this looks like a quick fix. I should apply it. Or you can also give it configuration. You can ask it to automatically fix or you can ask it to tell you the change so it will ping you on Slack, "Hey, this is the failure. This fix would fix it. Do you want to apply it to your patch or not?" If you say yes, it gets applied and then the job will become green. All of these things would help a lot.

The other big thing which is often underappreciated is amount of time engineers spend on Slack channels answering support questions. We have hundreds of support questions, probably getting thousands and thousands of questions every month. Then we have now a support agent. You can create team specific support agent, give all of the team specific context. We got our P50 answer SLAs by a lot compared to last year. Then the last one is trying to eliminate as much of the migrations out of the team's hands to central. We probably in the last two years did more than 250 migrations fully handled centrally.

Matt Merrill: What is that? I don't know if I appreciate what that means when you say teams instead of central. Can you describe that?

Uday Kiran Medisetty: Oh, I see. When I say central or decentralized, let's say if we want to do a library upgrade, and if 200 teams across Uber, nature would do that.

Matt Merrill: I see.

Uday Kiran Medisetty: It is not necessarily a good idea to create a Jira ticket against all of them, asking them to understand how to do this, do that, test it and validate. Our goal is trying the team that owns repositories or language platforms, they can drive it centrally. That means they create like a spec for the agents. And we have a mechanism where you say, hey, this is what I want to upgrade. We can go and discover how many modules are impacted, and create a campaign across all of those modules and create the PRs. And then as a campaign owner, I can track, okay, how many are approved, how many are open, and then I can go through them.

Matt Merrill: That's awesome. It splits the difference there. So the team still has control, but most of the work is done for them.

Uday Kiran Medisetty: Exactly.

Matt Merrill: That's awesome.

Uday Kiran Medisetty: So then you have all of your PR is created with the right test, right proof. So then if you think there is any nuance that the central team missed, then the on-call of the team that is impacted, they can give any input saying, "Hey, you need to consider this as well." But in majority of the cases, 90% of them would be straightforward. There might be some corner cases. In those cases, then you go back and improve your agent spec so that it knows how to handle those kinds of nuances.

Yeah, I mean, we had this before. Even before AI, we used to write open rewrite rules that said, "Oh, change this method signature from this to this." So we used to do this kind of more deterministic signature changes that can be done just by parsing AST. But now once AI came, we kind of morph that system to add. You can add your skill and then it will go and update all the modules.

We did one more interesting thing on top of that. Oh, why do I need to create one-time campaign? Then we create a concept of longer running campaigns where dead code cleanup could be a longer running campaign. We create this - it's kind of a managed loop. I go to the system, I create a dead code cleanup campaign. I cross a whole bunch of services. And then every week, it will go and find something that it can delete and then create a PR.

Matt Merrill: And this is across, maybe not all, but many of the code bases at Uber?

Uday Kiran Medisetty: Yeah. It's currently in an opt-in mode. At some point, we'll switch to opt-out. But I can go and say, okay, on my module, I want to opt into dead code cleanup. I want to opt into noisy logs cleanup. I want to opt into performance efficiency. Then it will go and look at your logs and see what is noisy. It can go and look at the CPU profile to see, "Okay, what optimizations it can apply on this service from the past learnings that we had?" Yeah. So you have a whole bunch of this automated managed loops that can - if you once enroll, it will keep creating a new PR every week.

Matt Merrill: That's awesome. In terms of like an engineer sits down and is going to - it sounds like a lot of their work right now is creating a spec. And so what is there to this system? I'm kind of talking in generalities because I don't really know what it looks like, but I'm hoping you can kind of paint a picture for me and the listeners of like, "Okay, so it sounds like they have their choice of harness." And they can hook into these coding agents via that. And is there also some kind of dashboard? What does the tooling look like for an engineer?

Uday Kiran Medisetty: Yeah, so I think going back, we try to focus on foundational building blocks that we would need irrespective of which model ultimately wins or which harness ultimately wins so that we can swap these capabilities across them. And then a few things that I would say more the foundational blocks is, one, we have one model gateway for all of the open weight or frontier models behind that one gateway. And no matter, even if you're using Claude Code or Codex, all of the models go through the same model gateway.

Then we have a notion of MCP gateway. We recently published a blog about that last week. So all of our internal services or even our SaaS vendors, think of like Slack, Google, everything, all MCPs go through the same gateway. Then we have a skills repository. All of our golden skills or team specific skills are in the same repository. Then we have like one context graph that maps all the uber specific metadata information into one queryable graph for the agents.

Then we have like a dev pods, which are remote sandboxes, remote agent workspaces. You could imagine where agents can execute. And then we have like a wrapper across all the harnesses, which makes it easy for engineers to install plot code Codex any of the harnesses, whether on their laptops or whether on their cloud developer environments.

Now, once we have these things then engineers can switch harnesses. Because we have our own wrapper and we manage all the settings, once you install any MCP, or a skill, or a plugin in one harness, it will show up in your other harness. And we can change any default settings centrally. It will show up on all engineers. We manage the status lines for you across different harnesses.

Once you have this standardized thing and standardized set of building blocks that are available, so then whether you are using your interactive harness - in some sense, if I want to diagnose on any alert, I can use the alert RCA skill in my Claude Code, or our managed agent will use the same skill in our skills marketplace and triage the alert. It's essentially the same skills. The only difference is whether you are initiating it or it's wrapped in a managed agents running as a managed service that is triggering it. Even the dead code cleanup I mentioned, I can trigger it from my Claude Code/dead code cleanup, or the same skill is running as a managed loop.

Matt Merrill: You probably just have some sort of dashboard or something like that to do the managed loops and campaigns and things like that.

Uday Kiran Medisetty: Yeah. And then there's a dashboard, which I just go and say, "Okay, I want to use this skill on this service weekly." And then it will do other stuff like rebasing the PR, fixing the CI failures and stuff like that. The thing we try to do is even our self-healing CI that I mentioned where it fixes CI failures, I can use it interactively in my hardness or it is listening to GitHub events and then fixing the CI failures.

We try to make it compatible for your interactive usage or managed usage. That way it makes it easy. So as we've improved various managed agents, it is quickly available in your interactive harness. And then over time - and we get the data. So then we can improve the intelligence or the specs of these agents more quickly, right? Otherwise, we would have to rely on managed agents adoption or usage. Now, even interactive usage also helps it.

Matt Merrill: That's awesome. So the wrapper, that's just some sort of lightweight utility that developers have on their laptops that kind of manages all that? It goes and fetches from the golden sets, golden configurations and applies them, or do I have that wrong?

Uday Kiran Medisetty: Yeah. Our wrapper is called AIFX AI Foundations. If I'm doing on local, I do brew install AIFX. And then if I want to run Claude Code, it's AIFX agent run Claude Code or agent run Codex. When you do that, it will install it. And then we have some defaults. So it will automatically set up some default. Our skills marketplace is auto installed. Some of the default plugins we think are useful for all engineers are added by default. So then you don't even have to do like all of that setup.

And we have a remote cloud environments as well. Most of our engineers create PRs there because we have like mono repos, which large repositories, which you can't run locally. So in our cloud environments, this is auto-installed. So auto-installed and auto-kept up to date. So then you don't even have to do that initial install of the tool.

Matt Merrill: That's really nice. These components, the industries catching up to a lot of this? Are a lot of these homegrown? Are all of them homegrown from Uber? I'm thinking things like the skills repository, the MCP gateway, things like that.

Uday Kiran Medisetty: Yeah. I mean, for context, even though we published the MCP gateway blog last week, we worked on it last March, 2025. I don't think at that point there's that many at-scale established MCP gateways that we could use. And one thing that we try to do is the team that works on our edge API gateway, that team worked on the MCP gateway as well.

And if you think about Edge API Gateway, what do they do? We have a few thousand services. Each one of them expose APIs on Thrift or Proto. And all these APIs, anything I want to expose to our mobile apps, I have to expose that configuration through Edge Gateway. And Edge Gateway is doing protocol transformation from what we use in our service fleet to what mobile understands.

They have access to all the IDLs. They've been doing a whole bunch of protocol transformations for years. So we could kind of create MCP Gateway in exactly similar manner where take all the IDLs and provide an easy-to-use setup where any team can go to a UI, take their existing API, and enable that as an MCP tool -

Matt Merrill: That's awesome.

Uday Kiran Medisetty: - with one click config change. Because we know the ideals. We can discover the ideals. The MCP gateway also looks at their documentation and generates an LLM optimized documentation so that you don't have - maybe if you have large documentation, you don't eat up a lot of tokens. Because you have all the ideals, you could like just run - we have ideal crawler. But we know the full magnitude of all of the tools exist. And then any engineer can go and then enable their tool on as MCP. It's just a UI config change.

Matt Merrill: Wow. And how about the skills repository? I'm sure there's things out there that I'm not aware of, but what does that look like? If a dev wants to create a new skill, what does that look like? How's the tool managing it?

Uday Kiran Medisetty: Yeah. We provisioned our skills marketplace in November 2025. That's when we had the first skill or the repository was set up. And we are used to in Uber, all of our repositories are monorepos. We have one for Go, one for Java. We knew early on that, okay, if we don't have one golden skills repository, there will be a whole bunch of proliferation, and we would have to try to start cleaning up.

We have a single repository which is split as the core set of skills that the central teams manage and domain-specific skills which individual teams can add. And within that core skills, as in maybe engineer developer flows, creating a PR, babysitting a PR, stuff like that. And then domain as in like maybe rider team has some specific skills for their specific team workflows. Then you have team folders for different teams where they can manage their team specific workflows.

Matt Merrill: It's a Git repo?

Uday Kiran Medisetty: It's a Git repo. The things that we do on top is making sure the access patterns from all these skills to the MCPs is standardized to be more efficient. And then we have a skill to evaluate any skill. So then if I'm a skill author, I can run the skill. It will tell me, "Hey, these are the things you can do to improve your skill. Then because all the skills are in one repository, they are auto installed. We just need to install that one marketplace, that one plugin marketplace with the AIFX wrapper that I mentioned before.

Matt Merrill: I was just going to say that wrapper is really powerful. It's such a small thing, but very powerful.

Uday Kiran Medisetty: Because then it will make the discovery of new skill very easy because it's all there. And then from that wrapper, we also emit OTel metrics for skill usage. Who triggered a skill? What tools got used? So then we have good visibility into who triggered a skill and what was the total amount of tokens used for that skill execution.

Matt Merrill: The wrapper does this.

Uday Kiran Medisetty: Yeah, the wrapper is emitting. The skill got triggered. And then, essentially, the wrapper is registering pre-hooks and post-hooks to harnesses. So that when before the skill gets triggered, then we can register the pre and post-hooks. And then we know every request that happened within that skill. So then we can have an accounting of the P50 token usage for this skill is this. The P50 token usage for this MCP is this. And these many engineers are using this skill. These many invocations happened. That way, we know which skills to invest in. And we have observability into all of the skills that exist. Even if they're not there in our golden repository, we know how many variants of code review skill exist at Uber and which ones are used the most. So then we can go and start to consolidate that or improve the efficiency of that and so on.

Matt Merrill: Wow. What's the name of the wrapper again? AIFX?

Uday Kiran Medisetty: Yeah, it's just like internal name.

Matt Merrill: Yeah, just morbid curiosity, what is that written in?

Uday Kiran Medisetty: It's written in Go, Golang.

Matt Merrill: Yeah, okay. I figured. Okay. It's an executable. You don't have to answer this if you don't want. Any chance that Uber can open source that someday?

Uday Kiran Medisetty: Yeah, I think we could. See, I mean, also this thing is evolving so quickly. We just don't have time to even go through our list of features that. Yeah, but we open sourced our agent detection and response, one of our security toolkit that is similarly collecting all the tool calls and agent sessions so that security teams get good visibility into what the agents are doing. That we felt, okay, this is like so important. One of the teams, the security team open sourced. But if not open sourcing, we are at least trying to share as much playbooks or runbooks wherever we can.

Matt Merrill: I was just being selfish. I was just like, "Boy, I could really use that. Maybe you could-" it sounds awesome. That is fascinating to me that that little Golang tool kind of, it really kind of is the linchpin. It pulls everything together that allows you to do so much of this. It feels like to me.

Uday Kiran Medisetty: And because all the settings are managed. For example, see, one of the things - initially, we used to have everyone directly installing MCPs. This was like maybe Q3 last year, Q4 last year. We saw like some engineers having 50 MCPs, 100 MCPs. Then you are starting context window itself is like 100,000, 150,000, and you're not getting any useful thing out of the model.

So then because we had MCP gateway, all MCPs go through that. We projected all of the MCPs as a CLI pattern. And then because all the skills are there in one single repository, just one or two engineers could go and bulk update all the skills to switch to the CLI pattern. Now all the plugins and skills are not registering any MCPs. They just use dynamically the CLI for whatever tools it needs.

Matt Merrill: And that's managed through the wrapper, right?

Uday Kiran Medisetty: Yeah. And then the wrapper, we added one more command on the wrapper, AIFX MCP call. Essentially, it's a way to trigger any MCP through CLI on the same wrapper one more command. But it's going through the MCP gateway to do that call. And all the skills now say that, "Hey, if you want to use this MCP, use AIFX MCP call this tool with these parameters," and it can discover the schema and execute on the fly. And because we had the manage settings, then we could see who all still have explicitly MCPs defined. And then either ask them to update or then we could update and then remove the MCPs and then ask them to switch the CLI pattern.

Matt Merrill: Wow. I want to get back to the context graph, but something is making me think of - it sounds like a lot of decisions are being made for engineers. What I was reading about in the blog post was there's prompt caching, choosing weaker models for sub agents, things like that. And so I'm going to get to adoption, right? Do engineers welcome this or is there resistance to it? But how much autonomy? If you need to go outside this box, how much autonomy does the average engineer have?

Uday Kiran Medisetty: I mean, I think we try to - see, one thing is, at least going back to the previous example, we try to invest a lot in observability and metrics. And we try to make data-driven decisions wherever we can. There's only very few cases where it's not possible. But all of our decisions, we invest in the data.

And we could see, for example, 400k context limit. We could see from the total amount of hotel metrics across all the harnesses. We could see what is the cost per request for engineers at different context window size. And then what is the cost of a cache miss if you go beyond that. Then we could run some data analysis of what would be the ROI if we go from 1 million to 9k and so on.

And then when we set it to 400k, at that point, even you would see some of the labs also saying, okay, there is a point at which the model degrades. So 400K is a good compromise of getting really good, useful work out of the model. And especially for longer sessions, once you cross 400K, let's say around 800K, and then if you had a cache miss, the cost of that cache miss is extremely high. And then if you if you are not actively looking at your cost, you won't realize it. But if you explicitly saw this is the cost of that - because now everything adds up. You're accumulating all of the context so far. So every single request cost is much higher. So it's better to just compact and then be within 40k.

In general, yeah, we try to make data-driven decisions and then show what data we used for it. And we also try to make it a default setting. If for whatever reason, if you need to override in majority of the cases, there is ability to override if the underlying harnesses provide that ability. In some cases, if the harness doesn't provide the ability, then we might ask a feature request from them. And at some point, if they provide that, then we kind of go from hard default to soft default so that engineers still have ability to override.

For example, even pinning the subagent. Before, if we pinned a subagent for Opus to Sonnet, it was on force mode, but now we are able to change it to soft mode, where by default it's there. If you are in the prompt, if you say I use Opus subagents, then you'll use Opus subagents. But again, these are some things where we look at the data and see like what works, what doesn't work. I mean, there's no easy win, right? Some are very hard decisions, but you have to take the call. Okay. What will give us a good ROI for the total amount of money we spend?

Matt Merrill: That's great, though, because an engineer's brain is like, "Well, why? Why did you make that decision?" And having the data hopefully helps, especially when it comes to speed or running out of your token budget, which that's something I want to get to, too, is you mentioned that this wrapper manages your status line in the tools. And that's something that I thought was awesome is - I'm just going to try to describe it. But it's got your model. It's got what your pool is and how much you're working towards a budget that you have, which I don't know what period of time that is. Is it daily, weekly?

Uday Kiran Medisetty: Yeah. The status line, that is on your monthly tiers. So we have a concept of spend tiers. We have many tiers as a default tier. And then you can go up the tiers. It's a simple ticket with the manager approval. So the status line that you're describing, it shows we have one tier across all of the interactive harnesses. So then if across Claude Code, Codex and OpenCode, you are sharing that tier. That way you can easily move across them and it will show you how much your total month-to-date spend on that specific harness and across all of the harnesses that you use.

We also have separate spend tiers for our managed agents. So the background coding agent that I mentioned, that spend tier is mutually exclusive from your interactive one. And we also give slightly higher thing there so that you can move more of your spend to managed agents so that we can optimize that even more than what we could optimize on the interactive harness.

Matt Merrill: And one thing that is just awesome is it has a session count in dollars. I mean, that's fantastic. You mentioned before of adjusting the context size. And I would assume that using this, engineers could actually see that difference of like, "Oh, no. When I compact and I use something different, oh, it's using a lot less of my token budget," which is great.

Uday Kiran Medisetty: Yeah. If you're using 800k, you have a cache miss. You'll immediately say, "Oh, it went up by $7, $8."

Matt Merrill: Go look at your status line and see what this default actually did for you. Yeah.

Uday Kiran Medisetty: Yeah, now that Claude Code has mods, we recently added either working on ability to show how much time left before a cache miss and what would be the cost of that cache miss before the cache miss happens. So then you can do stuff around it.

Matt Merrill: Yeah, that's crazy. Wow. So I don't want to dive too deep into this, but just really quickly, you mentioned that you're supporting this for non-technical users as well. How does it overlap and how does a non-technical user submit a skill or something like that? Or is it still through Git? Or how are they doing something like that?

Uday Kiran Medisetty: The landscape shifts a lot like once we have to think of AI for everyone, because we have all kinds of functions, right? From operations, finance, legal. And I think one, even the team that works on developer platform, which is called developer platform, now that org got renamed to builder infrastructure. Because now, we see eventually everyone is a builder, right? Even if we see across all of the other non-technical functions as well, we see pockets of people who organically taught themselves how to use Git, how to write skills, how to provision these things and doing all kinds of amazing things. That's why one of the things is, okay, how do we enable everyone in the company to be a builder not just the engineers?

So then even within non-technical, non-engineers' population, there's a whole bunch of spectrum, right? There are people, what I mentioned before, who are hackers, who are trying to go above and beyond. And so there are pathways for them to go through kind of the parts of the training that engineers go through so that they can get access to Git, they can get access to some of the tools. And we also made it easy for them to - since we have cloud developer environments, we have like an AI cloud and developer environment. If I'm not an engineer, I can go to a ui and set up this environment and I have everything installed. So then I don't have to worry about setting up my laptop where it has all of the stuff needed, all of the artifact needed to install these things. Within 10-15 seconds, I can provision myself an environment that has Claude Code, Codex. Everything is enabled. Cursor is enabled. So then I can like play with it.

Then there is a whole bunch of folks in between who might not understand the concept of Git, who doesn't know -

Matt Merrill: Or CLIs.

Uday Kiran Medisetty: A CLI, SSH into these remote environments. For that population, we have an internal assistant called Cortana. It's essentially, think of Claude Code as a service or like any agency as a service. It's triggered through Slack. You can trigger it through a web. I can go to a UI and it has access to all the skills. I can go and create new skills on that UI. And I can ask it to create a skill. It will create my personal skill there. It's not backed in Git. It's backed in like an internal SC kind of file system. So that is kind of our current solution for non-technical people to create skills, to share skills within their team.

And behind the scenes, we can then see which skills, which functions are using, what are popular, and then we can figure out how do we create better versioning. But they can use that environment to at least create skills, use skills.

Matt Merrill: That's awesome. Yeah, you're kind of focusing on the engineer's case, touching the edges of the people that are interested in it, and then kind of providing a lighter solution that can still tap into a lot of that stuff.

Uday Kiran Medisetty: Yeah, providing a lighter solution where you don't have to do a lot of setup and a lot of provisioning. Because if you go through Cortana, then you don't need Git, you don't need to go through any of the engineer specific setup. I can just use it on Slack and say, "Hey, trigger. Do this thing." And then, behind the scenes, it will trigger a skill and give an answer.

Matt Merrill: Let's shift to the context graph. That sounds fascinating to me. What is it? Is it a graph database? Is it something else? And actually, I should step back and talk about what it is because I'm - if you've read the blog post, you'll know what it is. But yeah, maybe start with what it is and then what is it? How is it built?

Uday Kiran Medisetty: Yeah. And I think it might be good to share some motivation behind how we ended up here. We're just talking about Cortana, right? It was initially started as a hackathon project by one of the engineers in December last year. And we gave it access to all of our repositories. And if I ask it any question, it can go through all of the repositories. Try to find the relevant code snippets and give an answer. Because the ultimate root for anything isn't code, right? It can go through various repositories, try to find the code and then give you an answer. That enabled everyone to kind of talk to it, kind of broke the boundaries between teams and orgs and functions where anyone can go and ask any question about how something works.

Then we gave it access to a whole bunch of skills. But then, because it has access to so much information, if you ask any question, it can spend hundreds and hundreds of turns before it figures out, "Oh, this is the module that I need to pay close attention to, not this other module that has similar name in this other repository, because this is where I need to spend more of my time." This kind of led us to, okay, how engineers have some mental map of the world? I can go to Jira, find some information. I can go to our service dashboard, go find some information. How do we provide a mental map to the agents of how Uber is organized? What services exists? Who owns those services? Who exist? What do they work on? What is the relationship between different services? A uses b, and metadata about that.

First we try to do, what we call as layer one, which is all of the metadata about any system at Uber. I mean, as in any company, you have so many source software systems, right? You have to go to some system to understand what data tables exist. Go to some other system to understand what services exist. Now, here, since we have metadata across everything, you can go from a screen in the app to what analytics events are emitted by that screen. What API endpoints are used by that screen? In that API endpoint, which service is handling the logic for that and what other services it depends on? What is the Kafka topic that service emits? From that Kafka topic, what is the derived table that gets generated? You have full lineage of everything encoded about people, services, offline tables, mobile data, all of that. Now, to Cortana, then the graph grounding becomes a initial perimeter, where if you ask any question, it can say, "Find me. Use the graph." It's similar to Neo4j or Anygraph, right? You can create -

Matt Merrill: Okay. It is a graph database, basically.

Uday Kiran Medisetty: Yeah, it's a graph database. All of the nodes and edges are encoded in a graph format. It's much harder to write Neo4j style cipher queries, but all of the latest models are really good at creating all kinds of cipher queries once you give it the schema for the full graph nodes and edges. So then, once if you ask a question, it can then know the schema and create cipher queries, then understand which nodes or edges it needs to pay close attention to. Then it can go and look at that specific folders in the repository. Or to answer this analytics question, these are the three tables that seem the most popular, and these are the sample queries people have written. So then it will try use those queries or those blush tables to create a new query for your use case.

Matt Merrill: That's so simple. It's just such a great way to cut down on context. And so I would assume the tools are just configured, prompted to use that graph database as a first step in its context instead of searching through code or whatever. Yeah.

Uday Kiran Medisetty: Yeah. Once we have all the data there, then we provide - there's a default skill that has the full graph schema and you can use to ask any question. To some of our managed agents, like Cortana that I mentioned, we integrated that into the system prompt so it will use graph for grounding. We also provide this as an MCP so that any skill order at Uber, if they want to ground some part of their skill using graph, then they can ask and to look part of that graph and then do the other thing.

Let's say if I want to write a good RCA agent, I need to understand, "Hey, what alerts exist? What are the dependencies? What's the nature of those dependencies? What storage systems it depend on? What are the blessed health metrics I can use to get the health of these storage systems?" All of this encoded in the graph so then I can really build a good RCA agent on top. This is one building block, where once I give this, it can make many, many skills much better than both on accuracy and also on token efficiency.

Matt Merrill: Wow. How did you populate it and how do you refresh it?

Uday Kiran Medisetty: Yeah. I mean, we have daily - right now we are not doing real-time ingestion, but we have like some daily offline jobs that update all of the metadata around that. This is only for the layer one, what I would call as the metadata kind of system. Then layer two is kind of our derived intelligence where this is not there in a source of truth system, but we can derive based on tacit knowledge that exists. Like, okay, I can go and look at all of my design docs, all of my incident post-mortems, and then come up with these are the domain best practices for this domain. These are the past failure patterns and encode that as additional set of nodes and edges in the graph. This is more a derived intelligence, right? Then we can look at the function source code and generate documentation for that function. So then I don't have to read the whole code. I have documentation of the function.

Matt Merrill: Yeah, you have the shortcut, basically.

Uday Kiran Medisetty: Shortcut.

Matt Merrill: And the connections, too.

Uday Kiran Medisetty: And the connections, exactly. Then this is like a whole bunch of this layer to derived intelligence that we try to then add all of that. And then now we also generate embeddings out of this node. So then now the agents can use semantic search or lexical search and then use it to better find the right nodes and edges quickly.

Matt Merrill: Wow. That's amazing. And so we mentioned before, you guys are building this stuff custom. Let's say in a year or two, the industry catches up to this. Do you have that on your mind? Are you going to replace it with something off the shelf? Has that thought crossed your mind? Is that not something you're thinking about right now?

Uday Kiran Medisetty: Yeah. I mean, I think for all of the - historically, we use build versus buy. There are a bunch of tools that we use from vendors, a bunch of tools where we invest. And we also have like really good history of building a lot of things kind of ahead of the curve and either open sourcing. And many companies have been formed from some of those, right?

If you think about back maybe 10 years ago, we built on our metric storage, which was open source to M3DB. And there's like a full-fledged company around that. We worked on our durable workflow orchestration, which is Cadence, which is now an open source project. And there's like a company around that. The engineers who worked on that built successful company around that.

Yeah. And wherever possible, I think once they become stable, we might open source some of them. And if there is a better solution, then we will swap it. If it meets our feature set, if it meets our cost expectations. Because we're also not small enough that we need to worry about the scale and cost of some of these tools.

And now, it's also more and more easier to build bespoke tools for your needs. The amount of time you might spend integrating some of these, if they don't have specific mode, you could potentially build it yourself with an engineer or two. And it's more deeply integrated into your ecosystem. So now the landscape is evaluation criteria is much more complex than like maybe two, three years ago.

Matt Merrill: That's a really good point.

Uday Kiran Medisetty: Before, we would be more worried about longer term maintenance or time it takes to build. Now it's much more easy to build some of these things.

Matt Merrill: Really good point.

Uday Kiran Medisetty: And one thing that we try to also do is the team that worked on Context Graph is a graph platform team that maintains a production graph that has users and like all the data. So it has like billions of nodes. For them, this is like, "Oh, it's a very small graph." You have like maybe 100 million nodes and edges. It's so small.

Matt Merrill: I'm forgetting what your business is. Yeah, much like the MCP gateway server. The gateway that you have a team that does something very similar. You have a team that does something very similar for that. That's awesome.

Uday Kiran Medisetty: That also helps a lot because then that team can - then they have already the expertise and they can then figure out. Then it's up to them whether they want to use homegrown graph technology or open source graph technology. But at least for all of the teams using it, they have the same API spec behind the team. This team can figure out what is the best graph technology at that point in time and in the future.

Matt Merrill: Yeah, there's definitely some economies of scale there. That's cool. One thing that came up in the blog post was the concept of code mode and running deterministic code and loops. I don't know maybe. I'm just not reading the right things. but I feel like that's not talked about enough, right? Or at least there's a certain aspect of this AI hype that forgets the fact that you can save a lot of money, a lot of tokens, a lot of energy by just running deterministic code that is probably created by AI. Can you talk about what code mode is and how it came about?

Uday Kiran Medisetty: Yeah. So we were talking about skill observability and cost per skill, and tool observability and cost per MCP tool. Once we had enough visibility around cost of a skill, cost of a tool, we could see the P50, P90 cost of certain skills. And then the goal for us is, okay, how do we get to a point where the cost of execution of any skill is below a certain number, right? And then we can go at the top skills and see how do we optimize.

Maybe a simple example. Let's say if you want to run any analytics query, so then you have to compose that query, you have to poll for the results, you have to fetch those results, and you have to read from that data. Whether you run the query or I run the query, it's exactly the same set of tool calls and flow. The V0 of that skill might have said, "Oh, do this," and then ask the agent to create a poll. Then analyze the results. Then later, like, "Hey, can we merge some of the common parts into deterministic scripts?" Then at least part of that skill is deterministic. And if there is some nuance, it can always fall back to going doing things one-off. But at least parts of that become deterministic. And that way, cost per skill also goes down.

So then what we do is we look at all of the top costing tools and top costing skills and we try to create variants of that that are token efficient. And then they're all installed in one code mode plugin, which is auto installed. So then if you want to run queries, it will use the efficient version of running that tool instead of trying to use it inefficiently.

For example, if you want to work with Google Docs or Google Slides, we have a Google workspace plugin, but it has a whole bunch of Python scripts with all of the Google workspace APIs and functions. So then it will essentially use those Python scripts to be very efficient in managing working with docs and slides. Otherwise, it would spend a lot of tokens. Same with even like Slack tools.

Matt Merrill: Yeah. Again, such a simple idea. But I don't know. I keep coming back to that wrapper at being like the coordinator that can help you make better decisions about those things. That's awesome.

One thing I want to go back to is rollout and adoption of this, right? It sounds like the journey for this was just like so many other companies is, just year and a half, year ago, it just kind of skyrocketed. What was adoption like? Was it you've got thousands of engineers, 5,000 engineers approximately? I can't imagine that you can make 5,000 engineers happy with doing this. What was it like? How did rollout go? Is there still resistance?

Uday Kiran Medisetty: Yeah. See, I think one is, at least, we spent a lot of time creating many, many avenues where engineers can share learnings and like best practices for the engineers. And then you kind of get motivated to use this or change your ways of working. Because sometimes you kind of need to know the success stories of the engineers you trust before you doing yourself. For example, just in the last one year, first, we have AI Eng Slack channel where engineers constantly post new things they discovered, new tools they built, new workflows that they have.

Matt Merrill: It's so funny. My company has the exact same channel. We created it because there was AI channels that were very like not engineering specific. That's funny. I'm sorry to interrupt you.

Uday Kiran Medisetty: Yeah, totally. I think all of these, I feel sometimes there's no one single strategy. Also, you need to like go on this problem on many different angles. One is the ability to do that. And then we used to have central team running monthly AI showcase events. We'll like demo new tools, demo new offerings and show how they work. We send newsletters on what's going on across various phases and what are the new things we have.

Across all of our sites, we asked the regional site program managers to have AI show and tell series where engineers within those sites in brown bag sessions share how their workflows have changed, what are the things that they have learned. We did a tech-wide hackathon last December where we asked - maybe 200 teams were formed. These teams were able to use all of these tools to build new ideas within three, four days. But again, once you do things like that, how you approach your work from January completely changes because you kind of experience new ways of doing things.

Then we used to have a yearly tech day where we do all kinds of lightning sessions and workshop. This year, we took over that to only agentic AI. Whole day of workshops, lightning talks, presentations, poster sessions. The individual engineering leaders have their own specific custom sessions, custom learning sessions. So we have a whole bunch of bottoms-up things, top-down things, organized events, all of this kind of adds up into this culture of constantly learning things.

And because the landscape is shifting, it cannot be a one-time thing. You have to continuously be at it at different angles so that we keep the momentum going. And so I think then that is one. And then second is then identifying the champions across different orgs and then enabling them and then learning from those use cases so then we are well aware of what is working, what is not working. And then that gives us good insights into what are the tools that we need to double down on that will empower more number of teams. So that way, there's kind of going bottom, like building the foundations and then going up the stack. All of that gives us good visibility into, okay, what are some things that we need to invest centrally and what are the things that teams can experiment and iterate.

Matt Merrill: Yeah. I want to get into finances and things like that of how these tools are charged back. But regarding that, I would have to imagine that some of the more unpopular decisions were probably driven by costs. What's an example of one of the decisions that maybe didn't go so well and how you managed it, if you're okay sharing that?

Uday Kiran Medisetty: I think in general, we try to - I mentioned before, we try to have choice wherever possible and then have the right set of balances. And then we also try to enable ability to override defaults wherever possible. We do data-driven so then we know what might be the ROI if we do this. I mean, even when we switch to 400k, a bunch of engineers were unhappy who were used to 1 million context. But then it's very hard to always solve for everyone. But then that's why we try to make sure, okay, can we provide some ability to override defaults possible if they to do this or give them the insights into why we came to that decision.

And with the visibility into cost and with having spent years, then there is a culture of responsible usage and efficient spend. So then teams also know, okay, it's not always this. And even our baseline spent year, we try to keep it at like P95-plus so that the friction is only to few number of engineers and not to vast majority. If you put it at P30, P50, then almost everyone is constantly trying to - a lot more unhappy.

Yeah, I think we try to do wherever we can using a lot of central controls and a lot of - we try to find technical solutions for many things. But in some cases, if we feel strongly, okay, some defaults are worth for the ROI, then we go after that. Because we also want to increase - my goal is like trying to increase the number of agent sessions and agent requests across Uber and it has to grow every month like a rocket stick. But then we want to keep our cost stable.

Even in the blog that we published, since Feb this year to even like last month, maybe our agent requests went more than 10x, 15x. But then since April, our cost is more or less stabilized. The goal is, okay, how long can we stay each month with the same spend envelope while increasing the total amount of usage across the company?

Matt Merrill: That's awesome. Regarding the cost, how does the money for this work at Uber? Whatever you're comfortable sharing, right? I mean, I would assume somehow it rolls up to teams and gets down to individual people. But this is a lot of money, right? And I'm curious, especially for like the managed agents, what does that model look like?

Uday Kiran Medisetty: Yeah, I think the answer is one is we try to manage the overall across all of the AI spend, right? Across your interactive usage, managed usage, and also the user-facing agents. Across all. Then we try to plan some envelope around that. And that way, we can - because you'll always have opportunities for optimization in one of the three buckets. And wherever we can optimize, we can grow the usage in somewhere else. The more higher envelope you have across many things, then you can move usage across, right?

And in some cases, let's say for managed agents, our AI code review where we know what is the cost of one single AI code review. So then we might take some time to optimize it before we roll out to 100%. And in some cases, we might say, "Okay, let's roll it out." And then in like a month, we know we have a line of sight to optimize it. That way, we can make - at least for all of the managed agents, we go by cost of the outcome for that and see, okay, is it reasonable? Does it pass the smell test? And do we need to optimize it before we scale out further?

If the ROI - for example, AI code review. The cost of an incident is like much higher than maybe the cost of the total AI code review. So it's maybe better to roll it out and then optimize. In some cases, okay, we could take some time rolling it out before and then optimize it and then roll out to 100%. So at least we can have that conversation at a managed agent level.

And for interactive harnesses, we give managers and the teams showback. We don't charge back to individual teams, but they have visibility to see what is the cost per engineer, what is overall cost for their team and then manage that. That way, they have full visibility into their structure. But they don't have to necessarily worry about - every director is not doing a planning of, okay, how much of interactive usage I'm spending next quarter or next year. It's managed centrally.

Matt Merrill: Got it. And is it spread out evenly or somehow by business unit or -

Uday Kiran Medisetty: I mean, across all the engineers. Across business units and across engineering and not engineering, there we try to do chargeback to different functions. But within engineering, it's like one bucket.

Matt Merrill: Got it. That makes a lot of sense. And so showback versus chargeback, but it's all managed centrally. That's cool. Let's close it out. Let's try to help this audience figure out how they can apply some of this to their own roles. The role of a software engineer pretty much anywhere has changed in the past year and a half. But what does the job look like today? And what makes an engineer great at Uber now in this new world?

Uday Kiran Medisetty: Yeah, there's never been this much change to how we work. We used to look at all of our developer experience and developer productivity metrics. No matter any metric we pick, the year over year metrics are all over the place. Usually, they change by a little bit. Now every metric is off by double digit plus or minus percentage. Yeah.

I think that like the main thing - and there's so many unknown things as well. The second order effects, we have not gotten into. But at least the main things that I see is like the amount of time that we spend on in-focus working versus now, it's all about specifying and reviewing and less typing. Now you need to get really good at reviewing the output quickly and passing your smell test quickly.

Before, maybe i'm reviewing x amount of output, whether it's documentation or code. Now it's like gone maybe 5x or 10x. Because the amount of output that's produced across code and even non-code artifacts is a lot. So you need to get really good at reviewing. And some of this you also learn of many years of doing it manually. It kind of you build those intuitions. So then the challenge is, okay, for the next set of engineers, how do we help them build those intuitions? Because you have not gone through the hard struggles of doing these things manually. Again, it's hard to know.

And second is multitasking. At the amount of multitasking even I do has gone up so much year over year. There's only so much. There's a physical limit to how much you can multitask and then where it would land. And what would be the second order effects of your burnout and stuff with so much multitasking, because you're constantly trying to figure out, okay, what do you do next, what do you do next across so many things. Before, I could be in the flow on one task for a while. Since it's typing, you are artificially limited by how much you're -

Matt Merrill: You have a finger bottleneck. Yeah, you can only go so far.

Uday Kiran Medisetty: Yeah, now you don't have a finger bottleneck. Now you have a thought bottleneck. And then that means you're multitasking so many things at once and reviewing so many things in parallel. And there's a whole bunch of new learning, right? Now, trying to learn some of these agentic concepts and engineers who learn the art of getting the most out of these intelligent models and maximizing them, have much higher productivity and much higher overall ROI. So then how do you become good at like context engineering?

Half the time, I first try to figure out this is how I made a decision for this. What context I used to come to this decision? How can I package all of this context for the agent so that it can come to the same decision? That way, my decision making is kind of formalized or kind of you have created a runbook for it. So the next time, it makes it easy to do this kind of decisions either by you or someone else in the team.

Matt Merrill: What I heard the theme and what you were saying is critical thinking. You have to be able to criticize that output. You have to be able to criticize what you're giving as input to get good output. And you also need to be critical about how much you're doing, right? Because you said, there's a bottleneck there. And at a certain point, your critical thinking is going to go out the window if you're trying to do too much at once.

Uday Kiran Medisetty: Yeah, taste and judgment becomes so important. Taste of, okay, what do we need to work on? Judgment of, okay, is this passing my quality bar before I can ship this? Because even though it's agent produced, ultimately the accountability is on me, the person who's shipping it. So then it has to pass your quality bar as well. Then engineers who have good taste and judgment, those are some really good skills.

Matt Merrill: Yes. Let's close it out with what's the area that you're most excited about in AI and LLMs that we should be on the lookout for in, let's say, the next six months?

Uday Kiran Medisetty: Yeah, I think the area internally where I try to spend most amount of time is a context graph and the derived intelligence. I kind of went from metadata layer and then the derived intelligence. The next area for me is how do we get to the point where it becomes kind of the brain of what's happening? And how is it continuously updated with new learnings, where it can learn from ongoing sessions and see, oh, there are some deviations to the existing precedent in this area. Can I learn new thing?

And then we have now a whole bunch of managed agents for different parts of the lifecycle. Then how do we stitch all of these things together, where once I have an idea for a feature, how can it go from an idea to a production ready change across all of the modules with everything baked in, observability, where it does whole thing end-to-end. In the same quality bar that you would expect out of any engineer at Uber. I think these two are like some things at least - and they're kind of related. The more knowledge of how everything is built, the better the output quality also happens.

And then I don't know if you heard the word capability overhang, right? Even if models don't improve for the next 6 months to 12 months, if we just keep the models constant, we can easily spend next 6 months to 12 months on building the orchestration harness layers on top to continuously extract more incremental value out of them. So if there is no new update, we still have 6 months to 12 months of work. And then the models are also improving. So then there's like more work on top.

Matt Merrill: Okay. That is fascinating. Capability overhang? That's what you said?

Uday Kiran Medisetty: Yeah.

Matt Merrill: Yeah. Okay. We'll look into that. Well, Uday, this was fascinating. I learned a ton. Thank you so, so much for being here. I really appreciate it.

Uday Kiran Medisetty: Awesome. And thank you for having me.
