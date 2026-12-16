---
{
  "id": "e4b3f3ffd7d6ae56",
  "feed": "heavybit",
  "show": "Heavybit Podcasts",
  "title": "Ep. #47, When Coding Agents Choose the Stack with Caelean Barnes",
  "date": "2026-11-25",
  "published": "2026-11-25T08:10:00.000Z",
  "link": "https://www.heavybit.com/library/podcasts/open-source-ready/ep-47-when-coding-agents-choose-the-stack-with-caelean-barnes",
  "audio": "https://media.blubrry.com/heavybit/d3aeja1uqhkije.cloudfront.net/podcasts/open-source-ready/20261108-open-source-ready-047.mp3",
  "duration": 2540,
  "description": "On episode 47 of Open Source Ready, Brian Douglas and John McBride speak with Caelean Barnes about what a coding agent looks for when it evaluates an open source project. A comparison article might get a tool mentioned, but a code example can answer the question that gets it installed. Barnes shares how teams can test their docs, command-line tools, and signup flows against real development tasks. The post appeared first on Heavybit .",
  "transcriptSource": "publisher (episode page)",
  "transcriptUrl": "https://www.heavybit.com/library/podcasts/open-source-ready/ep-47-when-coding-agents-choose-the-stack-with-caelean-barnes",
  "words": 7150,
  "slug": "2026-11-25-ep-47-when-coding-agents-choose-the-stack-with-caelean-barnes",
  "summary": "Caelean Barnes, co-founder of Gauge, joins Brian Douglas and John McBride to explain \"answer engine optimization\" (AEO) and \"agent-led growth\" — how coding agents like Claude Code and Codex research, choose, and sometimes silently install tools like Supabase or Resend into a stack. He describes how Gauge runs thousands of simulated coding sessions to trace what models read and decide, and what teams can do to be the default pick.",
  "takeaways": [
    "Coding agents behave differently from chat assistants: Barnes says Claude Code and Codex dig deep into documentation during a session, while chatgpt.com-style experiences mostly read marketing pages, listicles, reviews, and Reddit — so docs and code examples matter more for installation decisions.",
    "Model searches are much longer-tail than human ones — Barnes cites roughly 14 keywords per model query versus about 3.4 for humans on Semrush — and models page deeper into search results, so long-tail content is the fastest lever for small teams.",
    "Gauge's method is to run thousands of real simulated coding sessions and prompts, then trace which sources and decisions the model made and reverse-engineer a strategy from that trace.",
    "Barnes recommends investing in CLI, MCP, SDK, API surfaces and agent skills, then testing which versions agents use successfully and hill-climbing on the ones they fail at least.",
    "Supabase published a public eval set showing how coding agents use Supabase — Barnes calls it worth reading as a model for evaluating your own agent experience.",
    "For agent onboarding, Barnes points to Stripe Projects and a similar Vercel launch, where an existing account supplies identity and billing so agents can provision tools without a human signup; Mux tried open ephemeral onboarding and immediately got illegal World Cup streams, so it isn't solved.",
    "Barnes argues open source is an advantage for agent-led growth: transparency answers an agent's questions about how the product works, and the community presence on GitHub, Reddit, and Stack Overflow plus generous free tiers already match what agents reward.",
    "Gauge's session data found Claude and Kimi agree on 93% of tasks while Opus 5 and GPT-5.6 Sol agree on only 80%, so teams can run AEO/agent-led growth testing on cheaper open models that cluster with the frontier model they care about."
  ],
  "topics": [
    "ai agents",
    "developer marketing",
    "open source",
    "docs",
    "evals"
  ],
  "guests": [
    "Caelean Barnes"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Ep. #47, When Coding Agents Choose the Stack with Caelean Barnes

**Heavybit Podcasts** · 2026-11-25 · 42 min · [Original episode](https://www.heavybit.com/library/podcasts/open-source-ready/ep-47-when-coding-agents-choose-the-stack-with-caelean-barnes)

## Summary

Caelean Barnes, co-founder of Gauge, joins Brian Douglas and John McBride to explain "answer engine optimization" (AEO) and "agent-led growth" — how coding agents like Claude Code and Codex research, choose, and sometimes silently install tools like Supabase or Resend into a stack. He describes how Gauge runs thousands of simulated coding sessions to trace what models read and decide, and what teams can do to be the default pick.

## Takeaways

- Coding agents behave differently from chat assistants: Barnes says Claude Code and Codex dig deep into documentation during a session, while chatgpt.com-style experiences mostly read marketing pages, listicles, reviews, and Reddit — so docs and code examples matter more for installation decisions.
- Model searches are much longer-tail than human ones — Barnes cites roughly 14 keywords per model query versus about 3.4 for humans on Semrush — and models page deeper into search results, so long-tail content is the fastest lever for small teams.
- Gauge's method is to run thousands of real simulated coding sessions and prompts, then trace which sources and decisions the model made and reverse-engineer a strategy from that trace.
- Barnes recommends investing in CLI, MCP, SDK, API surfaces and agent skills, then testing which versions agents use successfully and hill-climbing on the ones they fail at least.
- Supabase published a public eval set showing how coding agents use Supabase — Barnes calls it worth reading as a model for evaluating your own agent experience.
- For agent onboarding, Barnes points to Stripe Projects and a similar Vercel launch, where an existing account supplies identity and billing so agents can provision tools without a human signup; Mux tried open ephemeral onboarding and immediately got illegal World Cup streams, so it isn't solved.
- Barnes argues open source is an advantage for agent-led growth: transparency answers an agent's questions about how the product works, and the community presence on GitHub, Reddit, and Stack Overflow plus generous free tiers already match what agents reward.
- Gauge's session data found Claude and Kimi agree on 93% of tasks while Opus 5 and GPT-5.6 Sol agree on only 80%, so teams can run AEO/agent-led growth testing on cheaper open models that cluster with the frontier model they care about.

<sub>Transcript: publisher (episode page). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Brian Douglas: What's up, John? How you doing?

John McBride: Hey, I'm doing good. I'm calling in from AI Engineer World's Fair, New York. It's a good time.

Brian Douglas: Excellent. I'm here out in Oakland, but what's the topic du jour there?

John McBride: Lots of finance, but I am very surprised how advanced some of these places are already with AI enablement and AI permissions, RBAC, and the agents be flowing. They're everywhere.

Brian Douglas: Yeah, indeed. And so we're here to talk to Caelean from Gauge.

Caelean Barnes: Yeah, thanks, Brian. My name's Caelean. I'm co-founder of Gauge. We are a YC Summer 24 venture-backed company focused on helping companies and especially developer tools get recommended and implemented by agents.

Calling in here from our offices over in San Francisco in the Presidio.

Brian Douglas: Yeah, I was going to ask, are you still in Presidio out there?

Caelean Barnes: We are, yeah. Pretty happy with our space out here. It's a nice day, can't complain.

Brian Douglas: Yeah, I mean, there's quite a few folks that have been out there in Presidio offices, a lot of VCs as well. I always find that unique when I get invited out there.

The nice part is I can take a Waymo, so I get some pretty solid working time on the way out there. But yeah, it's quite the commitment to be all the way next to the bridge.

Caelean Barnes: Yeah, a little bit on the west side, but we're happy to be here for sure.

Brian Douglas: Cool. So can you explain Gauge, I guess, a bit more detail? Because obviously, you guys were pretty early around the... I guess it's AEO. Actually, what does AEO stand for?

Caelean Barnes: AEO stands for Answer Engine Optimization.

Brian Douglas: Okay, got it.

Caelean Barnes: In a lot of ways, it's kind of like the new SEO. So we've seen a huge shift in user behavior and search intent from Google and traditional search engines into AI answers. Think ChatGPT, Claude, et cetera.

Even Google, when you make a search these days, is giving you an AI answer above all of those blue links. And so that's really changed user behavior. It's changed traffic on the internet.

And what we're actually really focused on now is even beyond helping folks get recommended in these AI answers, especially for the open source community and for developer tools, focusing on helping companies actually get implemented by these AI agents. And so one of the ways that we do this is actually quite straightforward.

We run thousands and thousands of prompts, coding sessions, real simulated user experiences to get an understanding of tracing how the models are thinking, what decisions they're making, what they're looking at, and reverse engineering that into strategies to help promote your brand.

Brian Douglas: Yeah, so you've been working on this a while. So full disclosure, we were a customer at Continue of Gauge pretty early, and extremely fascinating stuff where we were really just getting ChatGPT to recommend us. And we worked with Ethan and you as well.

There was effort to be put in there, but also we were so early that we kind of saw the fruits of our labor pretty quickly, which just took a little bit of paying attention. How competitive is it nowadays, that I guess maybe people are now aware that you can get the agent to recommend you?

Caelean Barnes: Yeah, competition is certainly stiffer. We do still see a lot of opportunity for small startups to disrupt incumbents.

To even take that to a technical level, the reason we see that is when agents or AI engines search the web, they'll typically pull many, many more search results than you as a human would.

So, Brian, you're very familiar with a lot of SEO work. If you think about trying to rank for a certain keyword, often you're fighting tooth and nail to show up at the top of that search engine result.

And so we found that strategies that attack that long tail, which are typically much easier to rank for, can have an impact quite quickly.

Brian Douglas: Yeah, so can you explain some of the strategies? What are some basics? What are things that I guess no one's really thinking about right now?

Caelean Barnes: Yeah, I'll split this into two categories. So on the AEO side, when we're trying to show up for these AI answers, typically what it comes down to is it's actually quite similar to SEO in a lot of ways.

I think there's a lot of snake oil out there around "SEO is dead" and "you could be number one in Google and have zero visibility in ChatGPT." And I can definitely say that's pretty much false. If you're number one in a wide range of Google results, you are going to have a very good, strong presence in ChatGPT.

The strategies are really focused on the differences between how the models search the web and how humans do. So I mentioned one of those differences, which is the models will go much, much deeper into the SERP or the search engine results page to pull a specific link or answer when building or compiling an answer for a user.

The other thing they do is the way they search the web is quite different. ChatGPT has actually their own proprietary search index now. Many of the other models are using existing search indexes.

But the queries that they make tend to be much longer than the kind of queries that a human might make. So I believe the latest data on Semrush says the average keyword search from a human is about 3.4 keywords. We see in our data that the average search from these models can be upwards of 14 keywords.

And so you have these really long tail specific searches that you're then also targeting the long tail of the search engine results for. And so that lends itself to a different content strategy, to a different maybe set of actions that you would take out of that. And that's really what Gauge helps folks execute against.

The second piece of this, which I think is also really, really interesting that we've been focused on, is what we are calling agent-led growth. And this is much more specific to coding agents and agents that can actually take actions on behalf of users.

And so, an example of this, we work with Supabase. If you have a project and you need a database and you ask your coding agent to set up a database, that agent might reach for Supabase and actually write Supabase into the tech stack.

And this agent-led growth where the agent is actually going past just recommending things to actually implementing them is something where we've seen companies start to take off from becoming that default implementation.

John McBride: Yeah, something you mentioned in there with Supabase and the coding agent going and taking action. This reminds me of when we had some of the people from Amp on the podcast and talked about how they were going to serve ads inside of the Amp coding agent. And I think that was an experiment. They've since not been doing that.

But I always wonder with these autonomous systems, whenever you mix search results or anything that looks like a thing that I guess can be optimized for or hill climbed, either by an agent or by a product or by an organization or whatever, what worries you about this? What goes wrong in this model? How can we make sure that doesn't happen?

Caelean Barnes: That's a great question. Certainly the models are sometimes relatively naive and can be convinced of things that are not true. I think it's actually just a very, very similar parallel to the problems you have with humans, right? And it's moving into the machine world. So all of the same remedies apply.

Check your work, really make sure that the decisions that are being made are decisions that you've audited the same way that you might if you had a junior employee that you set to execute on that task.

Phishing attempts, right? There was some good buzz recently about people phishing instinct. All of these similar human-type attacks now apply to your technology stack, which is a bit of a crazy world to be in for sure. But it also just opens up a much larger world of possibilities, both good and bad.

Brian Douglas: We're coming off a weekend of these reverse engineering of binaries. John, we talked about this in passing.

John McBride: Yeah. I had a bit of a tweet that went viral where I was saying that, in earnest, I'm a little worried because I think some of the general freedoms in software we have might end up being, I guess, kind of clawed back if companies are worried about shipping you a binary.

If you're going to ship a binary to somebody and then they're going to instantly reverse engineer it, be it a game or a client or the whole Adobe Photoshop stack or whatever. It is crazy. It's crazy what's going on here. Sorry, Brian, I cut you off. What was your question?

Brian Douglas: Oh yeah, I mean, the question is that. Literally your tweet, which is, we thought we had a sort of, what do you call it, a moat where it became, okay, the software we compile and we deliver it to the end user. That's secret sauce. No longer secret sauce.

If the moat was SEO, that's been gamed to the nth degree. So we had a bit of a, I guess, gold rush. Or Semrush. But we had this emerge once basically ChatGPT was not going away.

Very clearly. And when you talk about agent-led growth, Caelean, I'm actually just kind of dumbfounded that I don't think I even thought about this even a year ago when I was doing a bunch of Continue discovery stuff where now you're just in Claude Code and you're like, I need to do an A/B testing framework. Give me three options and stack rank them.

And even that is legitimately, it's AEO. You're now getting an answer that's been ranked and juiced enough to show off and be discovered.

Caelean Barnes: And even more than that, sometimes we don't even see purchase intent. It just bypasses that completely. So someone might just prompt, hey, I need to set up A/B testing in this application.

Go set it up. And the agent will go research choices, make a decision in auto mode, and go ahead and implement that framework without you, the actual human, even being presented the choice. This is something we've seen happen multiple times.

And so in that case, what happens is you do have this very quick bifurcation between who's number one and everyone else in a way that I think with a lot of the AEO and recommendation stuff, like you saw with Continue, it's like, okay, we have optimized for these questions and now Continue is showing up. Other people are still showing up. Maybe we're showing up number one or number two, but there's still a lot of options that are getting presented to the end user.

And so this has been a really interesting arc to track. And I do think actually, if you pull it a little bit forward, this is going to go beyond DevTools. We can definitely stay focused on open source and DevTools. And open source actually has a huge advantage in this domain as well, which I'm excited to talk about.

Brian Douglas: I was going to ask, because obviously open source, literally the code is available for scrape. What's the advantage there? Outside of that, I guess.

Caelean Barnes: I think this is a bit of the happy path. John, to your point, there's some dangers and risks here. One of the things that we see play a huge role in agent-led growth is, what is the agent experience in using that product?

And so, very similar to developer experience. Stripe is the classic example with immaculate developer docs. We're seeing very similar things play out with agents, and open source is a deeper part of that.

One of the differences we see with chat experiences and coding agent runs is in coding agent sessions, Claude Code or Codex will reach much, much more heavily towards your docs and documentation versus a chatgpt.com or some of the more chat experiences will actually just go look at marketing content very often. They're reading listicles, comparative content, looking at maybe user reviews, Reddit, YouTube, you name it.

We see pretty different behavior from the coding harnesses where again, a Codex will actually, if I'm asking for an email provider, it's going to go read Resend docs, and really dig deep into: how does this match to the tech stack that I'm building in? How does this match to the use case? Is this more transactional email or distributed?

All of these different kinds of questions really start to get played out. And I think being open source just means that you can answer those questions much, much better when it comes to what your product does, how it's built, who it's good for.

The advantage there is both from just the transparency side and actually also alongside that we do see pricing models that tend to accompany open source. Things like how PostHog and Supabase and a lot of our customers are pricing where there's a very generous free tier, it's very easy to adopt. That's always been part of a PLG motion. We're seeing that actually, again, lean very heavily into an ALG motion with agent-led growth.

Brian Douglas: Fascinating. So I'm curious, now we're seeing the advent of these new software factories or these new bots and dots and Groks. So for example, I got Grok to set up a lunch. I needed two people, lunch, near Market Street, San Francisco, no reservation. And just give me the list.

And I imagine it scrapes Yelp and it finds whatever is the highest rating. At this point, I didn't care, but I'm like, just give me the answer. So in the same vein of picking Resend or Supabase, I'm doing the same thing with trying to find a lunch spot that I could just sort of walk into.

But you think there's another angle of, now we're handing over full-on workflows and processes. Does the agent now lead by decision? And do we need to go shove our contacts in front of them or write blog posts so the agent can read?

Caelean Barnes: A hundred percent. You're one step ahead of me here. So this is actually really similar to what we saw with the wave with AEO. So close to two years ago, Brian, when we started looking at this and working on this and thinking about this, where we saw open source developer tools be the tip of the spear on AEO because it just turns out being an open source company means you're doing a lot of AEO things really well.

You have developer communities, you have presence on GitHub, you have presence on Reddit, you have presence on Stack Overflow, you have a lot of people talking about you, you have a lot of content. And so the SEO profiles of open source companies tend to be a lot better than closed source.

There's a bunch of other different pieces that it just kind of turned out you were doing the job already, that we didn't really understand what the job to be done was, but you were doing a good job of it. And of course, you were selling to developers, which is by far the most AI native audience, short of maybe founders in crypto, out of the audiences that we've seen people sell to, but maybe even further than that, just with how far ahead agents are at coding.

And so we're seeing the same thing happen again, where coding agents are kind of representing the frontier. There's all these companies talking about agentic commerce and x402 and give your agent a credit card. It's really actually already happening again for DevTools with the Supabases, the Resends, the PostHogs, name any core part of a tech stack. This is already happening today at a very, very high volume.

And it is going to, I think like AEO did, come for a much broader range of businesses. I've already had concrete experiences to that effect. We actually had an event last week where I was talking to a guy and I was like, oh, how'd you hear about our event?

And he was in town for a conference, SF Tech Week, and he was flying out the next day. And he said just on his Uber back to his hotel, he just messaged his muse and said, hey, you know who I am. You know what I'm interested in. Find a good event for me to go to that you think I'd be interested in and sign me up and then redirect my Uber there.

And he basically just fully went with the vibes the whole way through, showed up to our event, had never even seen the event page, didn't know who we were, and there I was having a conversation with him. And so this is happening today, and I think it's going to happen more and more in the future. But we are, again, seeing DevTools be the tip of the spear here.

John McBride: I guess the real question is, how long is that spear? And what else is there?

Caelean Barnes: Yeah, it's a great question. I do think taking to the limit, it is kind of coming for everything. Paul Graham had a great tweet around, Supabase actually launched a public eval set on how they're evaluating how coding agents use Supabase, which is really awesome. Highly recommend checking it out if you haven't seen it.

I think Zeno also had a tweet around, he chose to use Strava over Nike Run Club for his running app because Strava has an MCP and Nike doesn't, right? And so obviously we're in a little bit of a bubble with all of the folks there, but I do think taking over a longer time period or time horizon, being agent-friendly, having good agent experience is going to be actually a make-or-break thing for companies beyond developer tools.

And this really also ties into waves I'm sure you've discussed before, where the definition of a developer is changing. More and more people are becoming developers that previously weren't developers. And so the adoption rate that we're seeing there is just kind of nuts.

Brian Douglas: I've been liking to use the term builder because I think builder is a little bit more encompassing of somebody who got really good at prompting and maybe learned a bit of the other pieces that they had to learn underneath the hood.

I'm seeing a lot of those. My brother is one of these who has built his entire startup on the back of Claude Code and is now pretty prolific or at least knows what he can do in GitHub. Still not what he would consider an engineer or would take a role doing this, but kind of knows how to navigate the stack trace or at least get the agent to navigate things as errors are delivered.

I'm actually curious. I would love to talk about spam. So there's obviously the opposite effect of now everybody knows that the agent-led growth exists, that the AEO exists. Is there going to be a point where there's so much noise?

Do we have to go counter-culture for the agent? So the agent has our nice organic, locally sourced content? Human written.

Caelean Barnes: I think there's two things that are going to happen there. Both will be really interesting. So the first thing that will happen is, I think for anyone who's starting a company right now, this is actually a great space to be in, which is agent verification versus human verification. And how can we prove these things?

Really interesting stuff launched by Anthropic, where they can actually fingerprint text to determine whether it was written by Claude or not. This was, I think, a few months ago that they started doing this. And then they have, I think the verification step is internal and just hidden to them, but they're now able to look at content.

Also, really interesting how they actually do this. They basically vary... There's probabilistic determinations of what word to use in a sentence, and they can change the rate at which it would choose certain different words to create a fingerprint without making any detectable change to the text itself.

So it's not in the font or something that you can just copy and paste out. It's actually imprinted in the text. And so I think agent verification is going to become very, very, very important.

The second thing that's going to happen, which we're further away from, but is just a natural evolution of this, is you can think about agent-led growth and your coding agent as your personal agent, right, Brian? So you're building a project and the agent reaches for Resend or Supabase, whoever it may be. Right now, that's almost like a buy-side agent and there's no sell-side agent. Right now, there's docs and your website and pieces there.

And then there'll be much more of a discourse and a back and forth. And we've seen some really interesting stuff with this in the very early days where we've seen people, for example, put up feedback endpoints on their website where agents can post feedback or answers to questions. And they sometimes do. They will sometimes actually start a dialogue or discourse.

And so I think there will probably be this huge volume of slop, so to speak, or agent-generated content and conversation, but a lot of it will be obfuscated. So maybe you send out a request saying you're looking for an email provider and your agent talks to all the different agents that offer email and discusses with each of those agents what's the best solution for your use case, discusses pricing, all the things that, again, very much are human-led, and then comes back and arrives at a decision, and all of that is just going to be abstracted.

So I think hopefully us as humans can consume less slop and basically we'll have agents doing it for us to some degree. But yeah, I think verification is going to be very important and agent-to-agent communication is going to eat up a large part of that too.

Brian Douglas: Yeah, that's wild. So you're saying that instead of me diverting myself in my Uber to your event, I'll just have my agent attend and go validate.

Caelean Barnes: Have the conversations for me, yeah. Exactly.

Brian Douglas: Oh boy, we're headed towards WALL-E. We might be there sooner than later.

Yeah, so I think what you guys are doing is really interesting. I think that folks who are listening should definitely take a look at this entire space. So if someone is listening and they've spent zero time on agent-led growth, what's the first thing you recommend them do?

Caelean Barnes: Yeah, there's some pretty concrete things that definitely help. Open sourcing is actually one of them. So if you're already there, that's great. And if you're not there, I do think it's something to actually think about.

We are thinking about open sourcing some stuff. I think there's actually value there for everyone in this new space.

The other side of that is, obviously, I think the build versus buy conversation has moved dramatically. And so there's, I think, a lot more reticence in some ways to open source something that might be harder to monetize if you're a business, of course. But I do think there's still a lot of value in that.

That can mean investing heavily in CLI, MCP, SDK, API surfaces that agents can consume, good skills. And then you want to test these things. You mentioned hill climbing. Basically you want to find the versions of these that agents can use the best and fail at using the least. And so that's actually what Gauge supports.

A good analogy that my co-founder likes to make actually is, are you all familiar with recursive self-improvement? So in RSI, you hold the environment constant and you manipulate the agent to make it better and better at using that environment.

And so you can think about, I'd say level one is just reduce friction for agents. Level two is optimize those surfaces and test that agents can basically use your thing. And you can hill climb that actually to get to the point where your surfaces are optimized for those agents.

John McBride: My mind is just blown. It's a crazy world where a lot of people here at the conference are talking about hill climbing and RL environments. And I think especially in regulated environments with finance and banking, etc., they kind of need the agents to be about as locked in as possible. And then when they change parameters or change things, they need a lot of that to be, I guess, rerunnable in those environments and stuff.

So I think it's a fascinating concept thinking about the other direction where if you want somebody or an agent to onboard to your platform, thinking about how you can keep the agent stack and just go the other direction, change things to make it about as easy as possible.

Onboarding to a product is really hard regardless. So it's a good call out.

Caelean Barnes: So agent onboarding is a whole discourse now. And a lot of people are doing ephemeral onboarding where you can claim an account, but then a human has to come in later to grab it.

There's Stripe Projects, and I think Vercel launched a very similar thing where basically you leverage the fact that you're using one thing that's known. So with Stripe, you can run Stripe Projects add Resend, for example, and it will set up Resend, but it has your Stripe account, so it knows who you are, it can charge you, it's not worried about you trying to freeload or steal a bunch of value out of the tool.

And that actually, again, goes back to verification of how do you make sure people aren't just spinning up a million parallel versions of your free tool and trying to steal a bunch of computer value or whatever it might be out of your things.

Brian Douglas: Do a Taco Bell GPT?

Caelean Barnes: Yeah, a fun example of that. Well, I don't know if it's a fun example, but Mux was experimenting, one of our customers, with doing agent onboarding stuff. And they set up an ephemeral, easy to onboard thing.

And for those who aren't familiar, Mux is a video API for developers. And the instant they set it up, they saw a bunch of illegal World Cup streams just start to pop up in their things. And they had to instantly shut it down. And so it's definitely not a solved problem for a lot of folks just yet.

Brian Douglas: Oh, man. That is wild. Of course, that would be the thing that everybody would build or at least take advantage of. So it's why we can't have nice things.

Caelean Barnes: Yeah, unfortunately.

Brian Douglas: Cool. Speaking of nice things, Caelean, are you ready to read?

Caelean Barnes: Sure. Let's do it.

Brian Douglas: Cool. John, you've got all the reads. I mentioned mine in passing already, but yeah, go for it.

John McBride: Yeah, a bunch of stuff going on this week. I think for me, one of the most interesting was Deno and the team being acquired by Cloudflare.

And kind of buried in the lede there is that Deno's only going to get another year of support before they hopefully let the community take it on or it gets forked or something. But Deno as we know it is done-o.

Brian Douglas: Man, I've been following Deno since the beginning because Netlify actually integrated Deno as part of their serverless edge compute runtime. So probably one of my earliest experiences with Deno.

Supabase, also mentioned multiple times in this podcast, leverage it for its edge runtime. And that was its angle.

I'm not sure, there was a lot of conversations around edge runtime and its usefulness or whether it was really edge. And I'm not really sure if I saw much from Deno outside of its deployment platform and then they had a framework for building static sites for a short amount of time.

John McBride: Yeah, I think Ryan Dahl had a lot of opinions about what the shape of a secure TypeScript, JavaScript-y runtime should be. And I think initially that maybe turned a lot of people off to the project, but then I think it became its biggest selling factor where you could be pretty assured of the runtime you're going to be running the thing in and stuff.

Makes sense that this would just become part of Cloudflare and the Workers platform and then inevitably workerd just maybe has some of those paradigms and ideas, but it's just sad to see. I think, outside of obviously Bun, workerd is not really usable outside of the Cloudflare ecosystem, unfortunately.

You can get it to kind of work but it's just got so many assumptions that it's running in Cloudflare's environments, and then I guess there's just Node now. So hopefully another stone in the JavaScript gauntlet appears. But yeah, Caelean, have you...

Caelean Barnes: Yeah, I haven't used Deno personally. I think we used a little bit of Supabase Edge Functions back in the day and then some of the Modal edge functions stuff too, which I actually don't remember exactly what they were built on at the time.

But I did see Supabase tweeting today about working on that transition and supporting their moving to their next generation, which they're calling Compute, which will support Deno, will support Bun, will support Node.js.

But yeah, it would be good to have a little more competition again. And I think anytime one of the players gets taken out in that way, you want there to be a little bit more healthy competition backing it up.

John McBride: Yeah. I think on a sort of other angle of this, maybe a more bright angle on this, I think obviously people were like, oh no, sad that Deno is not going to be supported and continue to be built in the open source ecosystem. And if anything, that speaks to me on the health of open source in general, which is something I've tried to keep a pulse on.

We didn't see just a barrage of people be like, oh, let me spend, I don't know, tens of thousands, if not hundreds of thousands of dollars of tokens just to slop maintain this thing for years on end. I think everybody kind of knows that will never work, or at least of a project of this magnitude and scope.

I think where Anthropic got Bun at least was rewritten in Rust. And still, it sounds like there's just kind of an insurmountable number of problems going on with that project.

Yeah, I don't know. Brian, did you think about this? Or did that pop up in your mind?

Brian Douglas: Yeah, I mean, we're now in a place where you could set up a software factory and hypothetically maintain this thing. And I think we saw Jarred from Bun live-tweet his experience. So I think it really just comes down to the operator of these agents have to be really, really, one, AI-pilled, but also knowledgeable of the stack.

And I think, unfortunately, Deno has kind of fallen out of... Honestly, I haven't thought about Deno since maybe three or four years ago. I know it still existed. I never reached for it directly because I think they found their middle layer of where they were living.

But man, not a lot of thoughts there. The one thing I was thinking, tongue-in-cheek, was I wonder if Cloudflare asked Claude Code who they should acquire, and Deno came up as top pick. And they're like, cool, let's do it.

John McBride: The AEO. Well, Bun was gone. You couldn't get uv and Astral. What was left?

Brian Douglas: Yeah, but there's a generation of these new runtimes written in Rust or in Zig. And, well, two of them found their way into the big labs. One of them found its way into Cloudflare.

And then someone actually tweeted about Vercel and why they haven't picked up one of these. And I think Vercel is kind of doing good with their open source. I don't know if they really need the Deno. And actually, I don't think Vercel was using Deno. If you pin Vercel and Netlify against each other, it was definitely a Netlify more swing.

John McBride: Yeah, I think they're just doubling down more in the Next ecosystem, be it whatever sandboxy runtimes underneath that, which I think is a Firecracker VM thing from what I remember. But anyways, we're pontificating about random technologies at companies that we know nothing about.

So speaking more on this, I saw Gemini Argon 4, which is Google's newest Gemini model. And apparently it is great. I definitely want to try it. Have you guys tried this one yet?

Brian Douglas: I still have not.

Caelean Barnes: I have not.

John McBride: You got to sign into three different Google accounts and then you got to get a DeepMind account. No, I'm kidding. It is one of those things people at Hacker News love to badger Google about, how hard it is to get API access to the Gemini models.

But yeah, this is one that I definitely want to try. It'll probably show up on OpenRouter and the rest of the routers sooner than later.

Brian Douglas: Yeah, I'm probably waiting for the router to get set up. I've set up AI Studio and I've set up a few other Google things. And I definitely have complained about how hard it is to set up a Gemini experience. And it's enough for me to be like, I don't think I'm going to go do that again.

John McBride: Yeah. Caelean, I think really the symptom here is more a symptom of Google and their organizational structure than anything. Have you run into this where different products at big companies, or products even within the products, features within the products, have different ways of onboarding or signing up or AEO? What's your word of advice to Google here?

Caelean Barnes: Definitely we've seen this. I think especially whenever there's an evolution or a new product suite that comes out, trying to re-educate the models is a huge effort and can be really, really hard, especially if there's strong training data bias. And generally, to Brian's point, it's just often a bad user experience. Even if you yourself are trying to do it, if you're getting confused, the models are probably getting more confused, is typically what we see.

John McBride: Yeah, that's fair. Well, definitely recommend people trying it. I think more new models can try the better. Apparently it's very good at just writing. It doesn't do a lot of Claude-ish or weird LLM-isms.

Caelean Barnes: We moved a lot of our marketing writing functions off of Claude onto ChatGPT pretty recently and it's been much better. Definitely excited to try it from that perspective.

John McBride: Yeah. Nothing bugs me more than Claude-ish and I see it everywhere now. I'll even read a book from the 60s or something.

And this reminds me of pre-nuclear irradiated steel, which is a random thing I talk about all the time. Before they tested the nuclear weapons in the 40s, there was steel that was pre-irradiated, because the way you would make this steel was you just blast it with air to make it really hard and go through the steel forging process. But now today, since the 40s, just the air has bits and particles of...

Caelean Barnes: Like trace radiation?

John McBride: Trace radiation, exactly. So now basically steel since then has just been not as good because it's got a little bit of radiation in it. So now I think about that from past 2020. I'll read a book that was published in 2024 and I'll be like, oh boy, where's the AI in this? I gotta look for the Claude-ish. If I read a book, it's from the 60s, I feel a little better. Still hear it occasionally.

Caelean Barnes: Yeah, it's actually a case of back in my day where it was actually better.

John McBride: Yeah, it's funny.

So last read for me, and then we can close her up, is this great little blog post that was titled, "Why Is the Industry Not Freaking Out About DeepSeek 4.1 Flash?" This is something I've wondered about for a while, because DeepSeek 4.1 Flash is so good, gets you basically frontier intelligence, maybe like an Opus 5.4-ish or so, but it's so cheap. The value per token is just insane.

And it is kind of one of those things that I think has just gone under the radar while prices on these models keep getting more expensive. Speaking of Argon, the Gemini family, another pretty expensive model. It's on orders of many dollars you'd be spending on terms versus just cents or really cheap cache hits.

There's a bit of a good explainer in this blog post as well about how DeepSeek 4.1 Flash did a bunch to optimize its model's cache. And it is a great innovation for just letting things be more efficient in the inference side. Yeah, Brian, did you ever try DeepSeek 4.1 Flash that we have?

Brian Douglas: Yeah, man, they have a harness that they give you access to. I've got that installed.

John McBride: Oh yeah, DSH.

Brian Douglas: Yeah, DSH. So I've done some weekend stuff, kind of testing it out. It's definitely not in my repertoire or what I reach for on a regular basis.

Mainly because I have to go API token. I can't run this local, not on any machine that I have currently. I think if I could run it local, I'd probably be leveraging it a lot more.

But my local models are basically Qwen and Gemma. And I don't really deter away from those because I just know how they work and what to expect out of them. But I would love to leverage just more. And I do have 20 bucks on DeepSeek as well that I could be leveraging.

But because I'm moving away from day-to-day writing code and I'm moving into day-to-day writing emails, I've been writing most of those by human hand. I'll have to figure out some sort of software factory or something to apply it to.

Caelean Barnes: Yeah, this brings up some interesting research that we did previously, around the comment at the end of this article, which is pretty great. It's like, okay, the Chinese companies are playing by different rules. The frontier labs have an entirely different business model. They need to recoup the high cost of training.

The comparison they make, which I think is actually a really good one, is comparing big pharma with generic manufacturers who can kind of skip R&D. We've done some research on this, actually. So I think it's, maybe not even open secret, just kind of well-known that a lot of these models are effectively distilled from all of the frontier research and frontier models that the labs are producing.

We went ahead and actually looked at this because one of the things we do with agent-led growth is we run a lot of coding sessions, and coding sessions are extremely expensive if you're asking Fable 5.1 to do something and it decides to spend 90 minutes rebuilding email from scratch or something. A lot of these cases can end up being very expensive. What we found is obviously the open models are a lot cheaper.

And so we ran a bunch of sessions. I posted this link in the GitHub discussion, but we found that Claude and Kimi, for example, would agree on 93% of tasks. And notably, the model that disagrees the most with Claude, or in this case, Opus 5.5 and Kimi K3, would agree on 93% of tasks.

Opus 5 and GPT-5.6 Sol would only agree on 80% of tasks. They're basically at the opposite end of the spectrum. But if we look at Sol, Sol and MiniMax agree on 90% of tasks.

And so you have this clustering or distribution where, without maybe making too many strong assertions, MiniMax and Qwen tend to align very heavily with the types of decisions that ChatGPT makes. And the inverse is true with Claude where Kimi and DeepSeek tend to align very heavily with the decisions that Claude makes.

And so we've seen this pattern and it turns out you can almost run an AEO or agent-led growth program on a budget by leaning into this fact for better or for worse.

John McBride: Yeah, that's so interesting. We'll have to put this in the show notes. It's crazy to see how those comparisons and contrasts even across labs show up. Distilled or not distilled? That is the question.

Well, Caelean, thank you so much for joining us. Where can people find you and see some of your open source stuff?

Caelean Barnes: Yeah, we are at withgauge.com. You can find me on X @the1024th. I can link that in the notes as well.

And open source stuff is coming soon. So we've done a few open source projects, but specific to agent-led growth, we're hoping to have something, hopefully out by the time that this show is released, actually. So I'll link that once that's live, and that would be under our GitHub org, which is GaugeSH.

John McBride: Very nice, very exciting. Well, we can't wait to see it. Thanks so much for joining us, and remember, listeners, stay ready.
