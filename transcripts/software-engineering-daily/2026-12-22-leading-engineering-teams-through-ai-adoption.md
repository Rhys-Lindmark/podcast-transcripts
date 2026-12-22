---
{
  "id": "a2a4b7a03ddae16c",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Leading Engineering Teams Through AI Adoption",
  "date": "2026-12-22",
  "published": "2026-12-22T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/leading-engineering-teams-through-ai-adoption/",
  "audio": "https://media.transistor.fm/01857584/c2045269.mp3",
  "duration": 3145,
  "description": "For many companies adopting AI, the instinct is to treat it as a tooling problem, where it’s a matter of buying the right assistant and switching it on. However, in a large engineering organization, a view is emerging that the real challenge with AI is managing how people use it. Teams move through the AI shift at wildly different paces and keep colliding with questions no tool can answer, such as who owns the code an agent writes, how to keep AI from burying everyone in inflated documents, and whether the rising spend on tokens is actually worth it. Cathy Nunez is the Senior Director of Developer Productivity at Confluent , which is a data streaming company whose platform helps organizations move and process data in real time. In this episode, she joins Gregor Vand to discuss the phases of AI adoption, why the shift is really about redesigning how work gets done rather than just going faster, the “slop grenade” problem of AI-inflated documents, how to reason about token cost and ROI, and which skills matter most for engineers as the tools keep changing. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Leading Engineering Teams Through AI Adoption appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/12/SED1976-Confluent.txt",
  "words": 8562,
  "slug": "2026-12-22-leading-engineering-teams-through-ai-adoption",
  "summary": "Cathy Nunez, Senior Director of Developer Productivity at Confluent, talks with host Gregor Vand about what it actually takes to move a large engineering org through AI adoption. She argues the hard part isn't picking a tool but managing behavior: ownership of agent-written code, AI-inflated documents, token spend and ROI, and which skills still matter as the tooling shifts.",
  "takeaways": [
    "Confluent rolled out a coding assistant in early 2023 and moved people through autocomplete, then chat, then agentic workflows, leaning on early \"power users\" to convert skeptics like her principal architect.",
    "Cap requirements and design docs at a six-page limit with detail pushed to appendices (borrowed from Amazon) to counter AI-inflated \"slop grenades,\" and have principal engineers send oversized docs back.",
    "Non-engineers may contribute code, but the owning development team sets the bar and carries the 2 a.m. on-call, so some teams allow collaborative dashboards while others require an engineer in the loop before anything reaches product code.",
    "Control token spend with permission requests for new models, manager sign-off for non-engineering users, and alerting that halts a user before they blow the monthly budget, while keeping approval low-friction for power users.",
    "Investigate outlier sessions with the developer (she cites a $3,000 session that turned out to be roughly 10x ROI because it shipped work in six languages at once); she wants this ROI capture automated but says they aren't there yet.",
    "Confluent measures 15-20% gains in the inner loop, but AI mostly exposes tech debt like unhealthy pre-production environments and weekly-only release trains that block those gains from reaching customers.",
    "Run periodic \"anti-AI days\" where engineers debug with no assistant, to prevent over-reliance and preserve foundational understanding.",
    "Mark AI-generated drafts with a banner saying they haven't been human-reviewed, so people don't have to wake up early to review or put their name on unreviewed output."
  ],
  "topics": [
    "ai agents",
    "developer productivity",
    "ai adoption",
    "engineering leadership",
    "docs"
  ],
  "guests": [
    "Cathy Nunez"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Leading Engineering Teams Through AI Adoption

**Software Engineering Daily** · 2026-12-22 · 52 min · [Original episode](https://softwareengineeringdaily.com/podcasts/leading-engineering-teams-through-ai-adoption/)

## Summary

Cathy Nunez, Senior Director of Developer Productivity at Confluent, talks with host Gregor Vand about what it actually takes to move a large engineering org through AI adoption. She argues the hard part isn't picking a tool but managing behavior: ownership of agent-written code, AI-inflated documents, token spend and ROI, and which skills still matter as the tooling shifts.

## Takeaways

- Confluent rolled out a coding assistant in early 2023 and moved people through autocomplete, then chat, then agentic workflows, leaning on early "power users" to convert skeptics like her principal architect.
- Cap requirements and design docs at a six-page limit with detail pushed to appendices (borrowed from Amazon) to counter AI-inflated "slop grenades," and have principal engineers send oversized docs back.
- Non-engineers may contribute code, but the owning development team sets the bar and carries the 2 a.m. on-call, so some teams allow collaborative dashboards while others require an engineer in the loop before anything reaches product code.
- Control token spend with permission requests for new models, manager sign-off for non-engineering users, and alerting that halts a user before they blow the monthly budget, while keeping approval low-friction for power users.
- Investigate outlier sessions with the developer (she cites a $3,000 session that turned out to be roughly 10x ROI because it shipped work in six languages at once); she wants this ROI capture automated but says they aren't there yet.
- Confluent measures 15-20% gains in the inner loop, but AI mostly exposes tech debt like unhealthy pre-production environments and weekly-only release trains that block those gains from reaching customers.
- Run periodic "anti-AI days" where engineers debug with no assistant, to prevent over-reliance and preserve foundational understanding.
- Mark AI-generated drafts with a banner saying they haven't been human-reviewed, so people don't have to wake up early to review or put their name on unreviewed output.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: For many companies adopting AI, the instinct is to treat it as a tooling problem, where it's a matter of buying the right assistant and switching it on. However, in a large engineering organization, a view is emerging that the real challenge with AI is managing how people use it. Teams move through the AI shift at wildly different paces and keep colliding with questions no tool can answer, such as who owns the code and agent rights, how to keep AI from burying everyone in inflated documents, and whether the rising spent on tokens is actually worth it.

Cathy Nunez is the Senior Director of Developer Productivity at Confluent, which is a data streaming company whose platform helps organizations move and process data in real time. In this episode, she joins Gregor Vand to discuss the phases of AI adoption, why the shift is really about redesigning how work gets done rather than just going faster, the slop grenade problem of AI inflated documents, how to reason about token cost and ROI, and which skills matter most for engineers as the tools keep changing.

Gregor Vand is a security focused technologist, having previously been a CTO across cybersecurity, cyber-insurance, and general software engineering companies. He is based in Singapore and can be found via his profile at van.hk, or on LinkedIn.

Gregor Vand: Hello, and welcome to Software Engineering Daily. My guest today is Cathy Nunez. Welcome, Cathy.

Cathy Nunez: Thank you. It's a pleasure to be here.

Gregor Vand: Yeah. You are the Senior Director of Developer Productivity at Confluent. Very excited to speak with you today, have you on the podcast. One of your colleagues, Sean Falconer, is obviously another host of SE Daily, and he and I do the SED News podcast. Interestingly, there will be some crossover there. Actually, Sean and I have been talking quite a bit about the topic that we're going to talk about today.

Cathy Nunez: As do Sean and I. Yeah, on a daily basis.

Gregor Vand: Yeah. I'm glad we've got the expert in the room now for this one, rather than just Sean and I spitballing about how our developers been more productive, so on, so forth. Today's episode is all about developer productivity in the age of AI and the tooling that comes with that, but also the mindset shift and everything. We're going to get into all of that, which is super exciting. Could you just give us a quick TLDR of your, I guess, career in the lead up to joining in Confluent?

Cathy Nunez: Yeah. I've been in the software industry probably more than I'd care to say, but multiple decades now. Started out as a junior engineer background low level. I've touched everything from low-level firmware, all the way up to user interfaces. It's not surprising that my career and journey would ultimately lead me into an area where I'm working with developers in all areas. Because at one point or another in my career, I have been in their seat doing their role, and a side passion is people and being able to remove friction is something that I've navigated through my entire career. That's probably why a former coworker that I'd worked with at Amazon convinced me to come over to Confluent and said, "Hey, we have a role. I think you'd be a perfect fit." I will say, by far, this has been my favorite role in my entire career, because it really is being able to tackle hard emerging spaces and pain points.

Every day, it's a different problem. I joke that the best part of my job is working with engineers, and the worst part of my job is working with engineers. Because what made them happy yesterday isn't going to make them happy today. While we're sitting here, I'm getting things on, what about this, and what about that? That's what makes it fun.

Gregor Vand: Yeah. Yeah, you're an ICF credentialed executive coach and an adjunct professor in leadership as well. It's interesting you have this technical background, but you clearly have an actual - this rare combo of technical operator and people change practitioner as well.

Cathy Nunez: In this role, it's also about not only the technology we're bringing in, but it is change management and it is people's behavior. I joke that people talk more to Claude these days than they do each other, and that's not a good thing. I have to be able to encompass it all and bring it to the table.

Gregor Vand: Yeah, that's really interesting. Just on that point, so when you joined Confluent was - this is just to set the scene, I guess. Were there any LLMs -

Cathy Nunez: No.

Gregor Vand: - in the wild? No. Right. Yeah. Your role did start without this as a concept, right?

Cathy Nunez: Yes, it did start without it. It took me six months of fighting with my CSO and CTO at the time to actually bring AI in.

Gregor Vand: Wow. Okay. That's super. Also, I think, just for the listeners, there's also a business piece here, which is Confluent was an independent company when you joined it. Then now, it's owned by IBM, which we also covered. Obviously, a bit of, I can imagine, we might get into maybe there's some interesting bits there of joining this behemoth that is IBM. Does that change the dynamic of change management, I guess?

Cathy Nunez: Yeah, definitely complicates, because you don't even know who to ask anymore.

Gregor Vand: Yeah. I'd love to step through this from different angles. One angle is what are the phases of AI adoption? Then I'd like to look at it both from the company angle, what is the company expecting to see through this? Then look at it from, especially the developer angle, like what's the developer - What do you see when you coach, or try to affect this change? I'd like to start with definitely the phases here, like taking a team through phases of AI adoption. Where I work as well, we're going through the same thing, so it's going to be interesting, because I think it's interesting when you've actually got to try and bring all these people through and all are at different stages of that journey, perhaps.

Cathy Nunez: Yeah. The interesting thing is no matter who you talk to in the industry, it seems like we all go through this common phase and curve. It's almost like new product introduction, where you're got the early adopters and they're onboard and they're all in. I refer to them as my power users. They were using it before we even brought it in house. But they were also very good as we brought it in. Essentially, when we brought it back in early 2023 timeframe, it was a coding assistant. It was getting people to trust it. You had those early adopters that are like, "Finally. About time." Then you had the laggards that were coming in and saying, "I'm never going to use it. It's no good." It's been interesting to see to see that journey.

I remember having a discussion with my principal architect and going, "Try it. Just try it." To be able to see him go from a naysayer to actually presenting to all of engineering of here's the values and where we see it playing, and helping to map out the strategy going forward. You see that journey with everybody, where that trust gets built. Then they see a use case and then they see more. Look, the industry is transforming at a rate and pace we haven't seen in a very long time, if ever. When the web first came out, we talked about web years. Every day, AI have something new coming out that we're having to look at.

Gregor Vand: Yeah, I'd love to look at that. You touched on it there, autocomplete. That's best, especially back in the - back in there.

Cathy Nunez: I know.

Gregor Vand: The Copilot being -

Cathy Nunez: The copilot pilots. Yeah. Yeah.

Gregor Vand: Yeah. When Copilot came out and yeah, and it was really just only developers touch this thing. Let's maybe look at, what did it take, or what does it still take to get someone from an autocomplete mindset to being comfortable with chat? Because we're going to go to chat and then we're going to move on to the coding agents comes next.

Cathy Nunez: Yeah. They do that autocomplete. Then it's the natural, okay, it didn't do what I want. So, getting it into that chat and that multi turn is the natural progression. Everybody gets there pretty quick. Now with the familiarity, everybody's at chat all day, every day. I was talking to someone yesterday and they're like, "Oh, I use AI to determine what melon I should buy at the grocery store." They literally take a picture and use the recommendation and the like. So far, they haven't been wrong. I was like, "Wow, I never thought of using AI for that."

Gregor Vand: Yes. Yeah. Yeah. Chat, it sounds like chat is not a terribly difficult one to - that trust curve. That's fairly, fairly okay these days.

Cathy Nunez: Fairly easy, fairly natural. Then going into the agentic workflows, people start trying to automate their flows and the repeatability. No one likes toil and especially engineers were lazy by nature. If we can automate it and get it out of our way, we're going to go down that path. When you start seeing that flow into agentic, though, they start using AI for everything. Something that should have been a script is now an agent. You're having to go back and say, that really should just be a deterministic script that you wrote once and is executed multiple times.

In that phase, you're having to have those discussions with what they're doing, why they're doing it and how to be cost effective and secure. Then you get people that go, "Oh, I have an agent. Now I'm going to do more of the multi-agents." Then you have people going all the way to the extreme of, I have a CEO and I have an HR one that's hiring and firing my agents and building out this workflow to essentially create a presentation, or a document. You're like, did you really need that whole slew of agents that you've created just to get that one outcome?

Then you're start merging into, talking about the return on investment for how you're using AI and trying to guide them through the effective tool to use with the work, the use case that they're building out. There are some flows where we want an organization, but not in everything.

Gregor Vand: Yeah. I think I'd love to get onto the ROI piece in a bit. Again, this is a topic that Sean and I have mused about many times, but I think you'll have clearer indicators for us on that one. Let's just stick on agents for a second. I think that's one that's interesting, because that to me is the one where I feel like a lot of people drop off at chat. Can you give an example of someone, perhaps, who really was resistant, or it's not even resistance per se, it's like being concerned that they don't know how to use this thing, or that by having an agent now, they've lost control of their work.

Cathy Nunez: Or even a security team worried about an agent can go awry. And so, how do you have the guardrails in place to make sure that if it is an autonomous agent, how much autonomy is it given? How much controls does it have? How do you guarantee the output in a non-deterministic model is meeting what is expected if you don't have the human in the loop? That's probably the biggest hurdle is getting that comfort, both from the business, as well as from the individual. Because there are a lot of people that, "Hey, I don't want any toil. I don't want to be bothered with it. Throw it to an agent. Fine." I never want to see, for example, a CVE, or a really simple request from a customer that anybody could complete. Just throw it to the agent.

Then you have people that have, and look, we deal with data in our products, and so maintaining the trust of what we're giving to our customer and that they know and they can value it is exceedingly important. Where we spend a lot of our discussion is where and what code can be written through an agent, what has to be completely handled by human, and how do we as an organization marry the two, so that we have controls in place that allow both types of use cases with the least amount of friction to an end-to-end engineer that's coming in new and having to learn this? We want them to have those guardrails in place, so they don't do anything that would prevent our customers from being able to trust what we deliver on a day-to-day basis.

Gregor Vand: Then, I guess, looking at somebody has got comfortable with the concept of having an agent versus just chat, when and how does that become the right thing to move that person to teams of agents and then delegating those?

Cathy Nunez: First and foremost, they'll start playing with that in their day-to-day work. They'll do that locally. When they're driving the AI, they'll start letting it spawn multiple agents, or they'll start looking for longer running agents. While I'm away from my desk today, while I'm working out, it's going to be doing work for me, and I'll come back to a finished product that I can review. You'll see that as that natural tendency. Then what we look for is the repeatability of, okay, we now have a number of developers that are doing this flow. We want to be able to feed that into a common agent that handles it for every use case. And so, it is effectively giving a paved path where the majority will go down this new automated workflow with the appropriate gates that can be set up and distinguished.

If it's a low-risk fix, that is a minor update, it passes our CI system, then it may be able to go into our pre-production environment, for example, without having to have a human review. But it has to be reviewed before it can move to the next stage, for example.

Gregor Vand: Yeah, it was interesting. I heard that Tobi Lütke, the Shopify Founder and CEO speaking very recently. He says, Shopify now is like, I think he said 95% of code is just agents, basically.

Cathy Nunez: Yeah.

Gregor Vand: I don't know, is that an extreme example? Or does that sound about right for where a company of that level should be?

Cathy Nunez: I think it's a nice sound bite. I think if you pull a cover on that sound bite, you're probably going to see varying degrees of what does that mean. Look, if even the frontier companies, they say AI can make mistakes. Check the work. Yeah, it's one thing if you're saying that. It's another thing if you're a data and motion company, and we're on the data path. From that perspective, yeah, we're probably not at that 100% level and being driven mostly by agents, but that's by choice and by design.

Gregor Vand: Something actually that's come up in my work, and actually, Tobi mentioned it as well, it is still the concept of responsibility of who actually takes responsibility for what was output. Yeah, have you come across that at all, where now with agents and delegating teams of agents, a human is starting to push back and say, "Well, this wasn't me actually. This was the agent"? Do you see that?

Cathy Nunez: No, we have strong ownership. I haven't heard any of our developers say, "This wasn't me. This was the agent." However, we have heard developers say, "Well, Claude told me to do it this way." That's where we are having to make them step back and have that level of understanding.

Gregor Vand: Yeah. I think that is interesting when - It's great. You've got the adoption, but then actually, maybe from that mindset shift, it's making sure that it's understood. This is still a tool for you and your job. It's not a tool that you can now delegate responsibility to effectively.

Cathy Nunez: Correct. Correct. Quite frankly, I'm very blessed to be where I'm working, because I have a lot of engineers that feel that way. And so, they are holding each other accountable. A lot of the discussions are around the over reliability and trust in AI and the challenge there. I've joked about having anti-AI days. We used to have AI days where everybody would use it. Now we're trying to say, maybe we should have a few days where we pull the plug and make you debug without any of tool assistance.

Gregor Vand: Oh, that's fun.

Cathy Nunez: Yeah.

Gregor Vand: Yeah. I think that's a really good idea. Okay, I'm going to steal that one and take it back to where I'm - to where I work.

Cathy Nunez: Please, do. I mean, because we want to leverage the productivity that it gets, but we don't want the over reliance, so that the knowledge gain and the understanding goes away.

Gregor Vand: Again, I'm going to keep drawing on personal examples as well. I see that bringing AI, especially to coding, everybody thinks everything can get delivered faster now. That is the number one thing. It can go faster. At least, I see it from both your engineering teams like, oh, well, I can get my work done in two hours, not six, and I can go, I wouldn't say slack off for the day, but let's just say that, hey, I get to spend more time with my family, for example, instead of having to spend another four hours working. There's also the case of where, say, a non-engineer thinks, "Oh, the engineering is taking too long to figure something out. I can generate the code for them and show them what I mean." I think I'd love to just dig in on this a little bit. It's not really about speed. It's more about redesigning how work actually gets done. How do you approach that at Confluent?

Cathy Nunez: That's where the discussion is heading. We do have guidance for non-engineering coming in and delivering to the code base. Quite frankly, we were very stern on here is the bar that has to be accepted and that ownership has to be there. If a product developer is putting something into the code base, are they going to be on call at 2 a.m. if there's a problem in this area of code? We've set guidance that they can contribute code, but it's going to be owned by the owning responsible development team, because they will be the one supporting it, and they get to set the guidelines that they want for their specific team.

We have some teams where it is completely collaborative. We have our design team that has integrated their design into it. Anyone can come in and create a dashboard that has the Confluent look and feel. And so, they're able to make minor changes pretty seamlessly and it just goes through our system. There are other aspects where the development team has a hard stop. You can do a proof of concept, but before it comes in as code that will go into the product, you have the engineer in the loop and actively involved. We want that freedom to have both.

I will say, our product team is very, very excited and they deliver a lot, our PRDs and everything that we're getting from our requirements. A lot of that has really gone through a lot of AI. Now, that makes it a lot harder, because those documents are a lot larger and humans still trying to read it are struggling with the line that they're getting on an ongoing basis.

Gregor Vand: Yeah, I'd love to talk about that. I mean, that's definitely something, again, I've both experienced, and I can probably put my hand up and say, guilty with potentially sending a bit of a mammoth document at some point. There was also this phrase that came up from Tobi Lütke, he called them slop grenades, where you, yeah, effectively, AI slop. A slop grenade, you lob this thing over to a team and just say, "Boom, there you go."

Cathy Nunez: Yeah. Yeah. I'm going to say, kudos to our principal engineers, because they tend to take that grenade and lob it back and not accept it. Really, that's where we need to be is to make sure that we have it. What we're seeing is a lot of goodness, but something that used to be five or six pages is now 15 or 20. Being able to cull through that and handle that volume, because people aren't reading it. They're throwing it into AI and saying, "Distill this down to me." We had to create a guideline as to what the documentation was going to be. We adopted something similar to what we had at Amazon when I was there is that six-page document. It was six pages. You can have an appendix, but the appendix has the detail. That has helped keeping that volume down.

Gregor Vand: Yeah. I think that's a really good, just having a guideline on length literally. Yeah, I've seen the same thing, where something just explodes to not even 15 pages. I've seen one where it's 15 documents linked off a document. I was like, "We're not doing this."

Cathy Nunez: Yeah. Then you have AI write it, and then you come into the discussion, and the person that is presenting it is like, "Oh, I wrote this a week ago. I don't really remember." Then you're having to also have those discussions of you are accountable for your document, just like your code.

Gregor Vand: Going back briefly to, I guess, non-engineers potentially generating code, pull request potentially. How is that framed? You mentioned some teams are able to collaboratively, and product is quite excited in this way as well. How is that framed? If it's not about speed, how is it framed to an engineering team of like, "Why allow a product person to have these powers," if you like?

Cathy Nunez: Yeah. It starts with working backwards from the customer perspective. I think there's a 100% agreement that we want our product team to be able to have those discussions and get those requirements right with the customer, so that we're fully meeting their use case. Having the proof of concepts and the capabilities where they can create code and demo a change, that fundamentally, I think, everybody is aligned in the organization. It is, how do we go from that into productized code? That's where different teams have different perspectives on what that journey should look like and what they're willing to accept and what they're not.

Even within engineering, an engineer can think they have an understanding of the requirement, code it up with Claude and make a change in another in another team's code, but they may not have the end-to-end context why something was the way it was, or it may be an incomplete solution. We're actually having discussions on how do we have upfront discussions more versus after the code's been written. We're looking at how do we shift the human discussion, so there's clarity, so that when it feeds in, it can go through the pipeline faster and in a more cohesive way. We actually have a session on Wednesday planned, where the development team is coming together to have that.

Gregor Vand: Yeah, very interesting. An example from where I am that it seemed to go well was - I lead one arm of product where I am, but we do have - we have, obviously, design team, we have engineering. I know that design uses Claude a lot to literally generate the first -

Cathy Nunez: The mock up. Yeah.

Gregor Vand: Mock up. Yeah. I'm going to be careful and say mockups. Where I went with it was that Claude was able to generate a wireframe, a usable wireframe.

Cathy Nunez: That you can click through.

Gregor Vand: You can click through. Yeah. That was actually very well received, because it's really quite delicate, because you're saying to design, I'm not trying to step on your toes and design the thing. I'm not trying to show engineering how this should work behind the scenes. I'm actually taking something that you guys have told me, which is like, this needs to have, let's just call it, it's got to have two flags. I said, "Okay, understand." But then, that's me saying, but two flags on the back end is one thing, but how do we explain those two flags to an end user? Design goes, "Well, I just want to design this thing." I was like, "Well, I need to use it." I'm not going to use Claude to - I think that was an interesting example, where every piece in the process is using AI, and it does amplify what they're doing. It's not actually about speed as per se. It's about clarity of output, actually.

Cathy Nunez: Yeah. being able to, like I said, leverage those design constraints, so the look and feel is consistent, from when the product owner is talking to a customer doing a demo and the UI team is building the final product. Even internally, we're realizing our dashboards are all over the place and having consistent look and feel. And being able to pull it in so that, hey, we may internally be using something that we want to productize. If we have it in our common design patterns, it's a lot easier to pull pieces. Even that has been a blessing of where AI has gotten us.

Gregor Vand: Looking at, I guess, some of the practicalities, ROI, return on investment is obviously a huge topic now, not just in a case in what we were talking about. It's across all of AI total, instead of, is this ROI? Let's keep it, I guess, focused to this area, which is let's keep it to developer productivity, I think. You can have EG 90% adoption, and just absolutely exploding token usage. Do you see, is it are you getting 10X from all software engineers? I guess, that's question number one. Are you actually getting that? But if not, what calculations are being made to know when do we cap tokens and this kind of thing?

Cathy Nunez: Well, I mean, and that's the problem statement that I live in on a daily basis. I get that all the time, hey, your tokens increased. We're spending X amount of dollars a month. Why am I not seeing more hitting our customers hands faster? Clearly, we can see in our inner loop, that it is consistently 15% to 20% gains within that domain, because we are able to optimize that development flow. However, there are aspects of tech debt that we haven't addressed in some areas. Whether it be our testing, or our pre-production environment being healthy and standing up. It doesn't matter how fast AI pushes, but if our pre-production environment's down, nothing moves while it's down. We've had to go back and handle a lot of our tech debt that we've been kicking down the road, because all AI does is tell you where your pain points are faster.

Looking at, do we have systemic test cases? Do we have a fast path, where I might have a single CVE fix, because now it's getting addressed that I have to be able to respond to? Can we deliver that quickly and consistently, or does it have to hit in the weekly release, because the team has always had a weekly release, where they bundle fixes up? Even those processes are being looked at and changed across the organization. That's where we have to have the distinction and discussion with a development team on what they're doing and how they're doing it is just as important, and it's exasperated with AI.

Gregor Vand: I guess, part of that cost conversation, or just the topic of it is the hype cycles, and a new model comes out, and it tends to cost more, but always being touted as well. If you're not using this, then you're definitely not getting the highest quality output, and so on. Anyway, something I still struggle with a little bit, because I wouldn't name the exact models. But if I move from say, what's supposed to be the second top, and then I go down to one less, again, to help to save costs, it just takes an excruciating long amount of time now, instead of, it takes five minutes to do something that I'm thinking, "Did this used to take five minutes on this model, or I maybe kind of -" Then, my choice is, okay, well, I've got to go back up to the more expensive one, because I'm not going to sit here for five minutes on something that I know does not need to take five minutes.

Cathy Nunez: I'd be asking you, why are you sitting there?

Gregor Vand: Well, does it? Yeah. But yeah. I mean, so we look at the metrics and composite from a developer productivity perspective. We've had models come out where everybody wants to use it, and it's cost us 2X. We've had people erroneously spend their whole monthly budget in a day, and then we're like, "Oh. Well, we're going to have to put some controls around it." There, it's always a balance point of how do I have controls that prevent somebody from doing something stupid, like spending all of their budget in one day, and yet, let that model be available so the innovation can still occur?

We've put in some guidance where they have to ask for permission until there's a use case, and their manager has to be aware of it from that cost perspective. Then, we do have alerting in place now that if they're spending, it will halt them before they go awry. I have a lot of people that say, "But you're not trusting me." That's not the intention. It's trying to deal with a thousand different people that are at different skill levels and different capabilities and trying to meet the needs of all of them. We made it pretty low friction for the power users, so they ask and they get it. Then for the non-engineering users, they have to be able to have their manager come in and say, "Yeah, I understand and they know what they're doing, and I've got the budget."

Gregor Vand: Yeah, that makes sense.

Cathy Nunez: Then we have had some models come out where we were getting a bunch of engineers telling us, hey, this isn't feeling right. Again, we restricted it while we were working with a model provider to say, "Hey, we're seeing a lot of spend and no value at." We still had people that weren't experiencing that, so we let them continue using it. But for the majority, we took it away, because we were seeing spend and they weren't getting any value. Then they worked with a provider, they found a fix, they submitted a fix, and then we released it.

Gregor Vand: Interesting. What metrics are you, I guess, now looking at to understand whether it's the ROI, or just is this doing something for us? Are we talking tickets? Are we talking PRs close? Are we not doing about?

Cathy Nunez: Yes, yes, yes. The data that the model provider and the analytics that they're giving us and having discussions with, we don't tend to look from a privacy perspective at an end-user session, unless they're reporting a problem and they've agreed that we can go in and look with them at their transcripts and logs. It's usually the developer sharing it with us. We think we want the developer to have that level of autonomy and privacy. But would you try to look at it in composite of what is it looking like? Where are we seeing potential waste?

We'll get a session was $3,000. Then we'll look at this session ID and talk to the developer, "Well, why did you spend $3,000? What were you doing?" Then, we might do a deep dive with them. We have some tools we've put out that the developers can use that looks at common patterns that are usually waste, so they get some insight. Typically, when we're having the discussion and we talk to the developer, they're usually able to give us, "Yeah, I spent $3,000, but here's what I saved. It took me two weeks to do something and I was able to do it in six languages. I was able to deliver it to every customer from a client perspective at one time, versus them being sequential. If I look at how much that would have taken me in my time, it would have been X." Typically, the ROI is 10X when you look at that individual case. Then it's easy to have the discussion with the executive team of, yeah, that was a high spend, but here's what you got in return. What I'd like to be able to do is have that automatically collected and not having to have those discussions with the developer, but we're not there yet. We're working towards it, but not there yet.

Gregor Vand: That's very interesting. I hadn't thought about it. It has to be, perhaps, quite manual at the moment, because, yeah, it's these case-by-case basis of the spend being way above average, so let's go figure out what happened there. Then, actually, it turns out well. It makes sense. You just have to do case by case calculations on that.

Cathy Nunez: Then you see some off-the-wall things, where somebody's doing their fitness routine, and you're like, "That seems high spend in something outside of what we'd expect." Then you have the discussion of, "Hey, we probably don't need to be having those type of things run in your work account. Put in your personal account."

Gregor Vand: Yeah, for sure. I feel I'm very diligent on that one, just if it doesn't even feel vaguely worky, put it in your personal.

Cathy Nunez: Yeah. I'm going to say, 99.9% are. It's the rare example that we'll see something come across that you go, "What? What's that?"

Gregor Vand: Yeah, for sure. If we take this then to, again, Sean and I have talked a bit about just the job demand and where people feeling that they're now being crowded out by AI for skills that they felt they had and don't potentially need anymore. I think, yeah, this idea of where do we see skills being commoditized? Then on the flip side, how does someone's role, or skills become more valuable with AI tooling? Are those discussions you have to help people with and coach them, or how's that approached?

Cathy Nunez: Yes, at all levels. Even how we look at how do we interview and how do we grow skills. The junior developer used to do mostly coding. If AI is driving the majority of it, then how are you evaluating them on their readiness to get to the next level? How do you give them the skills to know when AI is hallucinating without the thousands of hours that we all went through? The interesting thing is industry-wide, you see the struggle on both sides as a developer, as a leader, and even as what's in it for me and what does that mean for my job? Especially when economy is not good, everybody's like, well, coding is dead. I can get rid of all my software engineers and just have product people. Then you have that fear that enters the system that you have to be able to address.

Gregor Vand: Which, I guess, skills do you see most? Yeah, I'm just trying to think of, let's take just an example of somebody listening today who is perhaps in college, and they're studying computer science, which I still think is very valuable. Where should that person then be thinking? "Well, I should be developing these skills, because that's what AI can help me with." Rather than something that is, "I'm going to start in day one at Confluent," I'm like, "There's an agent for that and I didn't even need to know how to do that, or something."

Cathy Nunez: Quite frankly, the software engineering has evolved over time. The languages I learned in college, I don't program it anymore, even before AI. We have all had to learn, evolve and grow in that space. The problem solving, the understanding of resource constraints. Even in the AI space. If you listen to the podcast, they're not talking about the model so much as the GPUs and the memory constraints and the cost of all that going up. The engineers that understand the infrastructure and how it connects and how to optimize and how to look for the nuances and do that, you're still driving AI to accomplish all of that.

If anything, my advice would be, hone your problem-solving skills and your communication skills. I was talking to someone today and it wasn't a technical problem. It was a miscommunication issue that was driving concerns with a project, because there was unmet expectations, because they hadn't been adequately communicated. The same thing happens with AI. If you don't put a good prompt in, you don't get what you expect out.

Gregor Vand: I think that's a really good call out, because I mean, at the end of the day, going back to the slot grenades, or that is in itself a communication problem. That is like, I think I can communicate to you through this gigantic document that technically might cover every single angle that we need to talk about. It's a form of communication that it's not valuable, actually.

Cathy Nunez: Yeah. The other aspect is sometimes you see someone not wanting to disrupt somebody's flow, so they ask Claude, and then they didn't have full context when they asked Claude, so then they get misguided, write the PR, and then at the review time get told, "Well, you didn't consider X, Y and Z." I also think that is an area where we've all had to go through of sometimes taking feedback from a non-human entity is a lot easier than taking the feedback from a human where you feel like you're being judged. In both cases, it's feedback. Really recognizing, go talking to the human, you might actually get better feedback that you can act on, and they may understand what you're coming from.

Gregor Vand: Yeah. Just briefly, I'm curious about, I guess, the stack got comfortable and uses from a tooling perspective. Obviously, this is an audio only podcast, but you sent over a diagram just showing us a rough topology, which was really helpful. I think just to slightly describe it, you've got a lot of local development and local harness and agent pieces, there's then a series of clients that all then goes through a gateway and then gets routed to certain areas. Could you maybe just talk through what's a standout bit of this, of the stack that you think is interesting to highlight that's maybe very specific to Confluent?

Cathy Nunez: I think it's probably specific to most of, as you grow, you have to adopt your stock to be able to handle it. Security and guardrails. We created a homegrown sandbox, for lack of a better term, to allow the agents to run, and so we could have consistency in our controls. The gateway wasn't there in our initial involvement. We're putting that in, so we can have the workflows across and be able to put consistent controls and cost constraints in without having to disrupt the majority of the flows. It can be a seamless experience for most of our users, but yet, we can add new workflows and put cost constraints and guardrails in a consistent way across a myriad of environments that we're having to support both for engineers and non-engineers.

Gregor Vand: Is there a team that manages this stack, or is this just interrelated tooling that teams build themselves and then it all comes together?

Cathy Nunez: It's a both end. My team tries to keep the paved paths and the common infrastructure constrained, because that way, every engineering team doesn't have to worry about the security controls and the guardrails and the infrastructure. We view as part of developer productivity is taking that burden off and doing it in a consistent way and helps both the business, because not everybody's replicating it over and over again, but it also allows consistency of how we're implementing.

Then from the developer perspective, we do want them to have the autonomy to leverage the tools that they think they need to use, which is why we do have some variability in the local development. Every day, I get a new request for something new and sometimes I say, we'll investigate, and sometimes I just flat out say no. What we have will work in that use case.

Gregor Vand: On the other side of the of the diagram, like the models that things get sent to, there is one area where it goes through open router and then could end up with Anthropic, or could end up with an open model. Open weight model is something that, again, Sean and I have covered in huge depth and continue to give in their ascension in the last, especially in the last three to six months. How are you guys determining when to go front to your Anthropic and when to go open?

Cathy Nunez: Yeah. We're still learning, I mean, which use cases. But we do have a team that is piloting to get us that data and the emails, so that we can do it. Then we'll actually looking to be able to move that back to the gateway, so that some of the use cases could automatically go to the open weights where they needed to, so that they don't even have to think about it. Because we have a set of users like, "I don't care. I don't want to know. Just use the best low-cost model for me." Then we have others that never want us to take the control and they always want to be able to direct to a specific model.

Gregor Vand: Yeah, very interesting. Just as we cruising to the last 10 or so minutes of the episode, I thought it'd be interesting if we maybe do some roleplay here, where you help me as, let's assume I'm an employee in Confluent. We'll set the scene and then you can maybe help guide me through how I'd get from one place to the next place when it comes to my AI usage.

Cathy Nunez: By all means, if you're an employee at Confluent, you're going to probably have to push back. So, feel free.

Gregor Vand: Okay, okay. I'll take that onboard. Okay. I'll take quite close to my role. That maybe helps. I'm a product lead. I'm being asked to generate five quite chunky updates per week on a set of initiatives that I'm working on. I feel quite AI native. I have AI meeting notes that I can go chat away to and compile. But I'm quite resistant to generate - five is a lot to generate, right? I don't feel I can hand this off to an agent. I feel that Slack has too much up to the minute knowledge that I need to bring in and perhaps other documents that other people in the company have generated. I just wouldn't trust that an agent could go and actually go find all the things it needs. But I'm being told, I should be AI'ing this basically. Can you help me out?

Cathy Nunez: Yeah. Are you open to trying it yourself to see the results that you get? You're the driver and you can run it through. We just get you connected to Slack and our wiki pages and your meeting notes, so that you can do a run. Are you open to that?

Gregor Vand: Okay, I'll push back. I'll say, no. I think that this should just be set up for me. If I'm expected to use this tooling, is there not a team that can set this up for me?

Cathy Nunez: Well, we have it set up for you. But in your environment, you have to enable it.

Gregor Vand: Got it. Well, that sounds interesting. How much time is this going to take me to get this set up?

Cathy Nunez: Five minutes and here's your set of instructions. These are the commands you have to run.

Gregor Vand: Okay. How can I trust that - Should I be still reviewing the outputs that these five chunky updates that go out? For example, one needs to be generated, just let's say, time zones comes into it. It needs to be generated when I'm definitely asleep. The person who wants to see this definitely wants to see it within an hour of me waking up. I don't think I can review it in time. How can I approach that?

Cathy Nunez: I would put a draft on it and let it know that that it's been AI generated. It hasn't been human reviewed yet, but making it available, so that you have the opportunity to look at it. I would put the banner on there. That way, you don't have to feel like your name's on it, and you haven't seen it. That's good for any reviewer, too.

Gregor Vand: Yeah.

Cathy Nunez: We had someone post an AI generated, and they immediately got feedback in the channel of, "You shouldn't have posted something generated from AI."

Gregor Vand: Yeah, interesting. Okay. The banner is the thing that is helpful in this case?

Cathy Nunez: Well, it definitely lets the consumer know that you haven't reviewed it. It also doesn't make you wake up early to review it, so that it's there and you're meeting expectations. Because look, the one thing I am seeing is AI is allowing people to work a lot of hours and burnout is really possible in the world of AI, because they can do just one more thing. Still having your boundaries, yet leveraging it is where you want to go.

Gregor Vand: Okay. One other example. I guess, I'll say, oh, I've got a colleague who's they're sending me these 10-pagers once a week. They say that they've reviewed them. It's obviously come from some AI generation, but they've reviewed everything. I don't believe that's true. I don't believe they've read at all. Now I'm being the one asked to read it all. What should I be doing?

Cathy Nunez: Have you given them that feedback of, I have some concerns about the work product you're delivering?

Gregor Vand: This person is more senior than me. I'm going to struggle with that. Yeah.

Cathy Nunez: Okay. What in their document is causing you concern?

Gregor Vand: That I don't think they're as technical as they seem to be in this document. This document is telling me a lot of ways that something's going to be produced. Whereas, if I speak to them in real life, I don't get the sense that they actually know what they're talking about.

Cathy Nunez: Are they giving you this document and expecting you to adhere to what's in the document? Or are they giving it to you as their input and you get to make the final technical call?

Gregor Vand: Let's say, I still get to make the final call on this one. Yeah.

Cathy Nunez: Okay. Well, then take the input out of that doc that's good and forget the rest.

Gregor Vand: Okay. I like it.

Cathy Nunez: You do that with a human.

Gregor Vand: Yeah. But this is a really interesting case. I like that response, because I think people perhaps get into this mindset of, "But if I don't consider everything that's just been thrown at me, it's now on me. I should have spotted the -" You see what I mean? Yeah. It's good.

Cathy Nunez: It's feedback and input. Look, my bosses are stakeholders, but I don't have to do everything my boss tells me. He doesn't expect that. If he did, he doesn't need me. That's where I think we need to, especially at the more junior, is recognizing it's okay to say no.

Gregor Vand: Yeah. Well, thank you for indulging on that one. A bit different for SE Daily to do this little role play there. I think this is a lot of developers listening are often like, "But how would I actually go about this in my role, and but this, but that." Yeah. Hopefully, that's been semi-helpful for some of those listening. Just as we round out, I'm curious, what are you excited about? Anything that you can share about, the future of where your role and what you're developing at Confluent is going in this area? What are you getting most excited about of what's coming down the road?

Cathy Nunez: What I'm most excited about is every day I come in, and there's new and exciting things, and we're at a transformative moment, and we get to define it. No one's gone down this path before. We're all learning and growing together. To me, that is exciting. The one thing I can say with confidence is the way things look today will not be the way things look in a year. I always said, I wanted an aha moment in my career, and this is it.

Gregor Vand: Yeah.

Cathy Nunez: Now, personally, what I really like is because people are my passion, AI is the merging of technology and people. That is an exciting time for me, because it takes everything I'm interested in, and is bringing it all together. That's thrilling, because it is behavior. It is communication. It is leadership. It is technology. It's all of the above.

Gregor Vand: Amazing. Well, that's, yeah, very, very inspirational. I hope people can also take from this. There are often going to be role and companies out there that you could never have imagined when you first started your career, but you can find your way there. As you say, this sounds like this is one of the best roles you've ever done, I think you said.

Cathy Nunez: Yes. Yes, it is. It's fun and exciting. A year from now, we should touch base and see how it's changed.

Gregor Vand: Absolutely. Yeah, for sure. On that note, Cathy, thank you so much. Learned a lot today. I think our listeners will have as well. Yeah, I hope we do catch up in the not-so-distant future.

Cathy Nunez: Yeah, I hope so.
