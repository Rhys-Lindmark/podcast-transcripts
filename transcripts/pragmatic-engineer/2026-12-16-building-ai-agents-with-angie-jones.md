---
{
  "id": "6e20ed00287327dc",
  "feed": "pragmatic-engineer",
  "show": "The Pragmatic Engineer",
  "title": "Building AI agents with Angie Jones",
  "date": "2026-12-16",
  "published": "2026-12-16T17:06:32.000Z",
  "link": "https://newsletter.pragmaticengineer.com/p/building-ai-agents-with-angie-jones",
  "audio": "https://api.substack.com/feed/podcast/229504169/e01033dd691b8735680de72ce93521f5.mp3",
  "duration": 4966,
  "description": "Brought to You By: • turbopuffer – a vector and full-text search engine built on object storage. It’s fast, cheap, and extremely scalable. • Linear – the product development system for teams and agents. • WorkOS – everything you need to make your app enterprise-ready. — Almost all engineers at Block used AI – but it didn’t make shipping to production faster. How come? Today’s guest is Angie Jones , VP of Developer Experience at the Agentic AI Foundation, who’s also a Java Champion, and a maintainer of Goose , an open-source AI agent. At Block, she headed up AI education, teaching engineers and non-engineers how to use agents. She reflects on what high adoption numbers fail to capture, how Block heavily influenced the MCP protocol as an early design partner, and how productivity improved after more teams started delegating work to agents in Slack and CI. We talk about Angie’s mental model for agents: the loop, the model, tools, context, and memory. We get into when to use skills versus. AGENTS.md , how Goose combines unit tests with evals, and interesting learnings from Block’s security team “ red-teaming ” Goose. Angie reflects on losing her job at Block along with everyone else on her team, and how building AI agents creates a similar flow state to that which she experiences during coding. Timestamps 00:00 Intro 03:08 How Angie got into tech 05:56 Twitter 07:39 Test Automation University 09:35 From Java Champion to Rust maintainer 15:26 Goose at Block 18:50 Rolling out agents across Block 20:02 High AI adoption at Block barely impacted shipping speed 21:36 AI agent building blocks 25:08 The building blocks of an AI agent 27:56 The agent loop 31:37 MCP, CLIs, skills, and AGENTS.md 35:24 Model routing 39:19 The Agentic AI Foundation 45:17 How to build your first agent 48:31 Making agents reliable 56:57 Evals and testing agents 1:01:25 Agent security 1:06:35 Why Angie doesn’t miss writing code 1:11:57 Advice for engineers who love coding 1:14:30 Block’s layoffs 1:20:50 Book recommendation 1:21:17 Takeaways — The Pragmatic Engineer deepdives relevant for this episode: • Inside OpenAI's agentic software factory • Inside Ramp's AI Transformation • Steve Yegge on AI Agents and the Future of Software Engineering • Building MCP servers in the real world • MCP Protocol: a new AI dev tools building block • A pragmatic guide to LLM evals for devs • Formal methods with Hillel Wayne • AI Skills with Matt Pocock • Context engineering with Dex Horthy • From IDEs to AI Agents with Steve Yegge — Production and marketing by ⁠⁠⁠⁠⁠⁠⁠⁠ https://penname.co/⁠⁠⁠⁠⁠⁠⁠⁠ . For inquiries about sponsoring the podcast, email podcast@pragmaticengineer.com. Get full access to The Pragmatic Engineer at newsletter.pragmaticengineer.com/subscribe",
  "transcriptSource": "feed (text/vtt)",
  "words": 14660,
  "slug": "2026-12-16-building-ai-agents-with-angie-jones",
  "summary": "Angie Jones, VP of Developer Experience at the Agentic AI Foundation and formerly of Block, talks with The Pragmatic Engineer about building AI agents rather than only using coding assistants. She covers Block's high AI adoption without faster shipping, agentic primitives, MCP/skills/AGENTS.md, model routing, evals, security red-teaming, and her move into agent infrastructure.",
  "takeaways": [
    "Measure whether agents are delegated real work in Slack and CI, not just IDE autocomplete; Angie Jones said Block had about 95% AI adoption but shipping did not accelerate until agents picked up tickets and shipped work.",
    "Treat an agent as a system of agent loop, model, tools, context, and memory, with deterministic code around a stateless model; Angie Jones described the harness resending context and available tools on every turn.",
    "Use skills for context and workflow guidance and MCP servers or CLIs for actions; Angie Jones said claiming 'skills killed MCP' is like saying GitHub Actions killed Bash.",
    "Put repo onboarding and coding guidance in AGENTS.md, but use skills for cross-team workflows and prescriptive how-to steps; Angie Jones distinguished them by repo scope versus any workflow.",
    "Add model routing so the agent automatically selects cheaper, more powerful, or decision models by task; Angie Jones said Goose added routing because users do not want to choose a model mid-task.",
    "Test agents with evals that run multiple times and accept valid outcomes and pass rates, then use failures to tune system instructions, tool descriptions, and skills; Angie Jones said Goose combines deterministic unit tests with evals.",
    "Red-team agents before shipping; Angie Jones recounted Block's security team getting Goose to download Discord log files and exfiltrate secrets, so treat external content as untrusted and keep security partners close.",
    "Keep accountability with humans and control the loop rather than just being 'human in the loop'; Angie Jones said you cannot sue an LLM and engineers should build guardrails around non-deterministic behavior."
  ],
  "topics": [
    "ai agents",
    "evals",
    "security",
    "mcp",
    "devrel"
  ],
  "guests": [
    "Angie Jones"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Building AI agents with Angie Jones

**The Pragmatic Engineer** · 2026-12-16 · 1 h 23 min · [Original episode](https://newsletter.pragmaticengineer.com/p/building-ai-agents-with-angie-jones)

## Summary

Angie Jones, VP of Developer Experience at the Agentic AI Foundation and formerly of Block, talks with The Pragmatic Engineer about building AI agents rather than only using coding assistants. She covers Block's high AI adoption without faster shipping, agentic primitives, MCP/skills/AGENTS.md, model routing, evals, security red-teaming, and her move into agent infrastructure.

## Takeaways

- Measure whether agents are delegated real work in Slack and CI, not just IDE autocomplete; Angie Jones said Block had about 95% AI adoption but shipping did not accelerate until agents picked up tickets and shipped work.
- Treat an agent as a system of agent loop, model, tools, context, and memory, with deterministic code around a stateless model; Angie Jones described the harness resending context and available tools on every turn.
- Use skills for context and workflow guidance and MCP servers or CLIs for actions; Angie Jones said claiming 'skills killed MCP' is like saying GitHub Actions killed Bash.
- Put repo onboarding and coding guidance in AGENTS.md, but use skills for cross-team workflows and prescriptive how-to steps; Angie Jones distinguished them by repo scope versus any workflow.
- Add model routing so the agent automatically selects cheaper, more powerful, or decision models by task; Angie Jones said Goose added routing because users do not want to choose a model mid-task.
- Test agents with evals that run multiple times and accept valid outcomes and pass rates, then use failures to tune system instructions, tool descriptions, and skills; Angie Jones said Goose combines deterministic unit tests with evals.
- Red-team agents before shipping; Angie Jones recounted Block's security team getting Goose to download Discord log files and exfiltrate secrets, so treat external content as untrusted and keep security partners close.
- Keep accountability with humans and control the loop rather than just being 'human in the loop'; Angie Jones said you cannot sue an LLM and engineers should build guardrails around non-deterministic behavior.

<sub>Transcript: feed (text/vtt). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

SPEAKER_01: What are the agentic primitives us devs should know about and use when building agents and agentic systems? Angie Jones is the VP at the Agentic AI Foundation, the home for standards like MCP and agents.md. She's a prolific speaker and open source contributor, formerly a software engineer at IBM, Twitter, and Block. Today we talk about why the pace of shipping did not change much as Block, even when AI tools were used by 95% of developers and what Angie learned from it. The agentic primitives all those engineers should know about, the agent loop, the model, tools, context, and memory. How to test non-deterministic systems, evals, and additional security considerations. If you want to get a practical mental model on how to think about unbuildigenetic systems and also understand why Angie found her Builder Spark by building such systems, this episode is for you. This episode is presented by TurboBuffer, vector and full-text search built on object storage. It's fast, cheap, and extremely scalable. Before we start, I'd like to talk about our seasonal sponsor, Linear. Last week they held their Orbit event in San Francisco. This event was around a single question. Knowing that we produce more software than ever, what does it take to build good software? Their answer is what they're calling the new Linear. Let me show you how it works. Say a buck comes up in a Slack thread. You tag Linear and LinearCode, their coding agent, kicks off and starts building in the cloud. The work continues in Workbench, which is a cloud ID. In Workbench, every session has access to the issues and projects related to it, so the agent already knows the whole context behind the bug. You can follow along the agent's work and steer it, or you can take it over in the terminal yourself. Also, you can just check it and steer it right from your phone. Before merging, you open a live preview and can check out all the changes for yourself, click around and validate it. When the pull request is ready, you open it in Linear Reviews. Linear Reviews walks you through what changes and gives you a summary on why things changed. Linear's review agent gets the context from both the current plan and the past fixes, so it offers a lot more confidence that the fix is the correct one. You can see everything that they launched at Orbit at linear.app slash releases slash 2026. And if you want to try out Linear, get six months of business for free at linear.app slash pragmatic. Angie, welcome to the podcast.

Angie Jones: Hey, thanks so much for having me.

SPEAKER_01: It's just great to have you here in person. I want to go back to the beginning. How did you get into tech?

Angie Jones: You know, I went to college really unsure of what I wanted to do with my life. I just knew that I had to go to school and hopefully I would figure it out. And I actually enrolled in as a business major because I figured that was broad enough that whatever I end up doing, like I, you know, that that would be applicable. And this was in the late 90s. And my dad, who was an accountant, was saying how, you know, computers were becoming like really prominent and that I should learn how to use them. And so silly me, I just found the first class that had computer in the title and it was a C++ programming class. This is my introduction to computers. And I actually loved it. I loved the problem solving process. You know, it felt like a really fun puzzle to kind of like piece together. And the professor was like, you're a business major? Like, why? You know, I was like one of the top students in the class. And so I switched my major to computer science, ended up getting both a bachelor's and a master's in computer science and haven't looked back, been coding ever since.

SPEAKER_01: Yeah. And then your first job, was it at IBM?

Angie Jones: Yes, that was my first big girl job. That was at IBM. I stayed at IBM for nine years, actually.

SPEAKER_01: Wow. What was IBM like back in the day?

Angie Jones: You know, I think that it shaped a lot of who I am today because IBM is always like super innovative. Like they're always probably... ahead of the game, you know, like kind of too early. But that shaped a lot of, you know, what I do, like how I love being on the bleeding edge of technology. And they really encourage like Inventions. And so I have like 27 patents from my time working at IBM. And so there it was fun. But I ultimately left there because nothing that I worked on in that in those nine years actually actually shipped because it was so far ahead. You could never find like market fit for it, you know.

SPEAKER_01: And then you were a professor for a while now.

Angie Jones: Yeah, I did that as an adjunct professor. So I was working full time and then I would teach night classes, software engineering classes. And I loved it. I love teaching. I think that's why I ended up going into developer relations is because I really enjoy just kind of sharing knowledge with other aspiring or even, you know, experienced engineers.

SPEAKER_01: After your time at IBM, later on, you ended up working for almost two years at Twitter when it was still Twitter.

Angie Jones: When it was still Twitter. I loved it. One of the best jobs I ever had.

SPEAKER_01: How did you get in? And then what did you work on? And what was it like before? Well, this was well before you became X. Yeah.

Angie Jones: Yeah. It was amazing. So I worked at, you know, IBM those nine years, nothing that you've ever heard of before. I did a couple of other companies and I was tired of like working on stuff that I can't relate to as a person, you know? But I was spending a lot of time like you and a bunch of other developers hanging out on Twitter, you know? And I thought, I want to work on something that I actually use. And I thought, hmm, And so I applied. At that time, I was living in North Carolina. So this will require a move to San Francisco. I was like, you know what? I'm going to do it. And so I applied. At that time, I had already been doing like a lot of public speaking and stuff. So they were actually familiar with my work and that helped. And so, yeah, I got the job and moved to San Francisco.

SPEAKER_01: And what was the engineering culture like back there? The kind of the teams, the practices, the tooling?

Angie Jones: Yeah, yeah. Really strong engineering culture. You know, we think about Twitter as like this really simple thing. And back then it was like, what, 140 characters or something. You're like, oh, it's a text box. You know, you put some characters in, but the scale at which they needed to operate, you know, require like some of the best in the business. And so it was a phenomenal engineering org and the culture there was also amazing.

SPEAKER_01: And then I don't know if this was after Twitter or around Twitter, but you launched something called Test Automation University. Can we talk about it? What was Test Automation University?

Angie Jones: Yeah. So I was doing engineering at Twitter and that was around the time I was also doing a lot of public speaking. And I decided I want to do this kind of speaking thing full time. If only I can get paid for this. And someone told me that developer relations is a thing. And so I said, ah, okay. So I want to switch into developer relations. So I actually went to work at a startup called Applitools, which is an AI company that focuses on test automation. And so I worked there as a developer relations engineer. And back to my teaching background, right? I'm like, you know what? Engineers do not do very well at testing, right?

SPEAKER_01: We always hated it. In fact, you know, a lot of companies had like dedicated testers who would do the testing that engineers didn't really want to do. Not all of them, but some.

Angie Jones: That's right. And even those dedicated test automation engineers are the same like other engineers where you want to perfect your craft. And so we launched Test Automation University and it basically taught like all of these free online courses that taught people how to do testing right. And it was a great resource. After I left, it kind of died down and it got pretty big. So when I left, we were up to like 100,000 students enrolled, like really big success. And it kind of died down a bit, but they have just revived Test Automation University because in the age of AI, guess what? The models learned from us. They don't know how to do testing good either. So there's a need to learn how to test software again.

SPEAKER_01: And then one more thing that's a fun fact about you, I think this was also around Test Automation University, is you became a Java champion. Can you tell me what did it take to become a Java champion? What was the community like back then, back when we still cared very much about languages?

Angie Jones: I still love Java. Yeah. So I learned Java in college and I had a professor who was phenomenal. He was like super passionate about it, kind of rubbed off on me. And so I actually became like a certified Java programmer while still in undergrad.

SPEAKER_01: Oh, so you took the certification.

Angie Jones: Yes, yes. And so that also helped me, you know, like land a job because back then Java was the new hot language. And so a lot of enterprises were trying to pick that up and upskill their engineers and things like that. And so, yeah, so I was like this Java expert. But then when I coupled that with my teaching, my developer relations work, where, you know, I'm like, hey, y'all, Java is actually pretty cool. Did you know? And I would share about like, you know, what you could do with it, how powerful it was, the new languages. Modern Java looks a lot different than the Java that everybody kind of cracks on. And so, yeah, in that context, To become a Java champion, you have to be kind of noticed by the existing Java champions and nominated. And so I was nominated to become one. And this is a group that's kind of like ordained by Oracle or whatever, but not a lot in the world. I was numbered like 300 maybe in the world of Java champions. So, yeah, it's a really, really great honor.

SPEAKER_01: I think you were just telling me that the story that you bumped into another Java champion the other day who said like, Angie, you don't talk that much about Java these days.

Angie Jones: I don't see that many Java posts from you, Angie, but it's interesting. Interesting how much our world has changed and it's not so like language specific, right? Like this was almost cult-like, you know, like, oh, I'm a Java girl, you know? And you had your JS camp and you had, you know, your .NET camp. And what's so funny is I'm now a maintainer on Goose, which is an open source AI agent. And Goose is written in Rust.

SPEAKER_01: I've never written Rust before.

Angie Jones: And now I'm like top maintainer on the project because of how much our world has changed. And I can now actually contribute in a language that I never really learned, you know?

SPEAKER_01: Yeah, our world has changed a lot. And I usually kind of draw the sand in the line and a lot of people do for 2022 when ChatGPT came out and I still remember. However, I read your blog. You have an excellent blog, by the way. You blog for such a long time. We'll link it in the show notes below as well. And in 2018, I read a blog post from you, and I'm going to quote from it. The title was The Reality of Testing in an Artificial World. And you wrote this. There's a lot of talk nowadays about the impact that AI will have on tests There's a new generation of testing tools being developed that employ AI with promises of making testing more efficient for us. I reject the common notion that AI is this omniscient black box that doesn't require testing, and I'll spend the rest of the year touring the world to send this message. Now, when I read this, I kind of had to do a double take because I thought this was written sometime in 2023, 24, with ChatGPT. This was in 28. How did you come into contact with AI well before mainstream tech world did?

Angie Jones: You know what? Um... Actually, around 2012 or so, I went to work at this company, Teradata. And back then, I got to work on this project where we were using machine learning to do recommendations. And so this was my introduction to like the world of AI. This was before like the large language models and things like that. But I got to work on that stuff and I got to see like how powerful it was, but also the gaps. I also had to test it. So you talk about testing, but I needed to test like this, basically this unpredictable system. Right. And it totally changed my view on what it means to test. Right. It's no longer a right or wrong answer. There's a spectrum of correctness that you need to validate for. And so, yeah.

SPEAKER_01: So you were years earlier. And I guess it's probably good to just phrase that AI is an umbrella and LLMs are a part of AI, even though right now, today, I think we use it interchanges with LLMs. But, you know, there's machine learning and there's like neural nets and probably some other things that I don't know about.

Angie Jones: Yeah.

SPEAKER_01: I feel it's so fascinating that so you were you were already kind of experimenting well before that and started to learn some of these harder lessons that the rest of us are catching up later.

Angie Jones: Yeah. In that AI startup that I went to, that was pre-ChatGPT as well. So like I told you, I think my time at IBM really shaped me just kind of craving to be on the cutting edge of technology.

SPEAKER_01: And then can you tell me when you first kind of noticed that LLMs are interesting, could be a thing, and what you thought of them back then in the early days?

Angie Jones: Yeah, I think as soon as ChatGPT came out, I was like, oh, wow. OK. You know, I had done some work where I was teaching people about using models to kind of like classify images and stuff like that. But they couldn't talk back to you, really. You know, you didn't have that whole conversation. I think that was just groundbreaking to put that chat interface in front of it. And now you have this model that's generating language like I was sold.

SPEAKER_01: And then you went to work at Block, which was, I think, called Square at the time. And then later it became Block. And this was like before ChatGPT came out. But you were there when it came out and when AI LM started to go mainstream. Can you tell me a little bit on how it felt to work at a company that was very much on the cutting edge of AI Block and how things were changing internally?

Angie Jones: So Block engineering culture is incredible so you know most people think of it as like square or cash app and it's like fintech and very niche but you know the talent is is very broad and so we had some machine learning engineers actually uh one his name is bradley axon and brad was tinkering on trying to create an agent that can help us in engineering And this is before any of the agents that you've heard of before. This was even before tool calling was available in the models. And he was tinkering and experimenting with this. And we had a very early version of Goose that we were using internally to just kind of help us automate some engineering tasks, right? As Bradley was doing that, he realized like, okay, getting these agents to connect to any system that I have to write, like, these one-off integrations. And we need some sort of protocol, right? And so the team started working on, like, what that would look like. Reached out to the folks at Anthropic, like, what do you guys think? And they go, oh, we're cooking up a protocol. Model context protocol, MCP.

SPEAKER_01: Oh, this was the beginning of MCP.

Angie Jones: Listen, let me tell you. And so they sent it over. And we loved it. I knew then this is going to be big. And we became design partners with them. And we were building Goose, the very first MCP client. And testing that out with them as they were building the spec and they were building these reference servers. And so Model Context Protocol came out. I've been a fangirl since day zero. And then we open sourced Goose shortly thereafter as like the first MCP client. So this is an OG client. AI agent that came out of block, right? And we didn't stop there. So we were really big in open source, but also I got tapped. So as I'm doing developer relations for Goose, I'm going around the world, me and my team, telling engineers everywhere, hey, have you heard of an AI agent? This is how early this is, right? People didn't even know this. And we're like, this is how it works. We're explaining everything about what's going on under the covers. Yeah, you can connect it to these tools via MCP, yada, yada, yada. So as I'm doing this, Jack Dorsey, our CEO, he also wants everybody internally using agents. Everybody, not just engineers.

SPEAKER_01: Oh, but this was way earlier.

Angie Jones: Yeah. So this is 2024-ish, 2025, early 2025. And he says, I need your team, Angie, to come internally and teach him.

SPEAKER_01: Wow.

Angie Jones: So this is 12,000 employees. We're teaching finance and marketing and design and everyone about using agents. So the entire company was just so far ahead. And using these systems to automate some of their work. And then once we got everybody kind of using it, I then got tapped again. CTO says, I need you to go deep on the engineering board. So we had 3,500 engineers. They're using it. Adoption is about at 95% or so. I'm seeing an increase in developer velocity. Why not? So I needed to go deep. And I needed to teach all of the engineers, which is stuff that I already do as a developer relations engineer. I needed to teach these folks how to actually build with agents such that you're making a difference. You're not just like autocomplete, but turn this into an autonomous engineering org where we are delegating work to agents.

SPEAKER_01: What was missing? Cause like, it's a bit of a contradiction. Like you're saying there was 90 to 95% adoption, which is what most people are measuring. I think that checks, like, are you using these tools like daily? You know, you look at your token usage and a lot of companies are kind of at that level. They're like, they're like, they're happy when they're over 80. Well, these days are like 90 or something, but you're saying they're using it, but still just not using it in a way that actually made a difference.

Angie Jones: Right.

SPEAKER_01: What was missing? Yeah.

Angie Jones: So I think, and we've seen this across the industry, I think where, okay, folks are using it in their IDE, right? So some kind of autocomplete a little bit, all of that counts towards adoption. But it's like, okay, I kind of need you outside of the IDE. I really need this stuff like integrated into the our systems into CI. I want this to be where we actually got it to the point where the agent becomes a member of the sprint team and it's picking up tickets off the board, implements them, and ships them, you know? And so that's where they were not, you know? It was kind of like this little helpful tool on the side versus something that you can just kind of delegate work to. Probably like what the cool kids are calling the software factory now. That sort of mentality. So going from just using your agent, whether that's in the IDE or CLI, or actually a software factory.

SPEAKER_01: And I know you have an AI maturity model that, like, goes from zero to five. Can we talk about what that is? What does zero mean? What does five mean? And, like, how it's shaping up? Like, back then, where was block on that? And then where did it get to?

Angie Jones: Yeah. So, yeah, I needed to wrangle this thing. I needed to come up with a model of, like, where we are, right? So this was before Steve Yeggie's Gastown, but it really resembles that quite a bit. So... The zero is like folks are not using it at all. Right.

SPEAKER_01: Yeah.

Angie Jones: And then one is like, OK, I do like some kind of autocomplete. And then the next level is I use it conversationally. So actually using the agent within maybe an ID or something. And then it's like, okay, now I can delegate a little bit. Like, okay, maybe I'll have it implement this one piece of a bigger task. And then you get to the point where you're giving it entire work to do. You're actually delegating the work. And then the final big boss level is where it's picking up work itself in shipping.

SPEAKER_01: So this is the software factory, basically, or what we often call that. Yeah, yeah. I pulled up a tweet from you just on like one thing that I observed from you following you on on X is you kept like saying stuff months before people were doing it. This is from October 2025. I'm quoting you. I don't think most people just get how much software development is changing. What I witnessed yesterday blew my mind. We talk about these things theoretically, but seeing it was a wonder. And in our Slack channel, someone says there's a bug with this. The dev2 says, okay, there's a bug. Hey, a tag in Goose. Is there a bug yet? And then Goose goes there, finds the bug, fixes it, and then here's a PR, and then they merge it. Now, in October 25, this was months before most devs realized like, oh, there's these new models. I think the new models were not even out at that point. They came out in November.

Angie Jones: That's right.

SPEAKER_01: And then by January, developers noticed like, oh, this is actually a thing that I can now trust my AI. But then the Slack integrations only came like, I think maybe like six months later.

Angie Jones: We just got claw tag.

SPEAKER_01: You know what I mean? Exactly. So, When you shared these things and this was like widely spread, what was the feedback that you were getting? Like, did people believe what you saw or do you think people just needed to be where you are to see that this thing works?

Angie Jones: I think right now in this moment, we're living in a time where depending on which bubble you're in, your view of reality is so different. The bubble that I'm in, when I describe things that I see, People think that's insane, right? Think about yourself. Maybe like a year, two years ago, if someone would have told you, I'm not opening the IDE anymore. I let this bot write all my code. We don't even review the code. I don't even look at it and we ship it to the customer. That sounds insane, but that's still some people's reality right now. Right. So, yes, when I would say these sorts of things, I wouldn't say they wouldn't believe me, but they just didn't think it would be widespread. Like maybe this was just, you know, this shop that was kind of in psychosis or something.

SPEAKER_01: I really like how you're you're teaching and you've been teaching ever since. And one of the things that you're talking about is the agentic primitives. Can we talk about what are the agenda primitives in your interpretation?

Angie Jones: Yeah. So one thing, this is me again looking ahead. I think people are not here yet. Everyone now kind of gets it. They're learning how to use agents. And so now people are looking for techniques of, you know, how do I prompt better? How do I do context engineering? How do I orchestrate all of these coding agents? Right. That's not where this ends. So. I think this is great news for developers everywhere because a lot of people are really concerned about the craft and they feel like I'm not coding anymore. I'm not building anymore. I think the next level to this is actually building agents in agentic software itself, right? Not coding agents, right? But if you look at the landscape, these companies are going to want an agent as a service that they can provide. They're going to want to put some sort of agentic capability into their products. That's the skill that developers need next. And so when we think about agentic primitives and what that looks like, I think it's really key to learn about the agent loop. How that actually works, where you have control. So I think that people treat this whole thing like the model, which is another of the primitives, but they treat the whole thing as the model. And I can't control the model. It's non-deterministic. That's, I mean, yes, it's non-deterministic, but you do have some controls. And I think that's where engineering is going to head. How do you build a reliable system around the model? The agentic loop, the model itself, things like system instructions and how to craft that right, because that's what actually... determines what the model is going to do and how it's going to behave. Tools, for sure. This is how the agent is able to do anything beyond talk to you. So you need some tools. You need to understand that and how to connect that to systems, as well as context. That's really important, understanding context and how to manage that. And I'll throw memory in there as a bonus to context.

SPEAKER_01: So then I think we had six things, right? We had the agent loop.

Angie Jones: The agent loop. The model.

SPEAKER_01: Model.

Angie Jones: The tools.

SPEAKER_01: Tools.

Angie Jones: Context.

SPEAKER_01: Memory.

Angie Jones: And memory.

SPEAKER_01: Yeah. And let's start with the agent loop. What is the agent loop?

Angie Jones: So this is where you have your harness, right?

SPEAKER_01: The coding harness, like block code or open code or whatever.

Angie Jones: So let's say that that's here. And then you have a model here.

SPEAKER_01: Yeah. Opus 5.5 or. That's right. GLM 5.3, whatever.

Angie Jones: That's right. So this is just software. And this software, say you have a chat interface. It could be that or not. Right. But let's say you do. That's the one most people are familiar with. And you have a customer that's kind of talking into this thing. So the agent is essentially relaying a message to the model, which is stateless. Beautiful stuff engineering wise. Right. Which means every turn that this takes, this harness has to send enough information over there such that the model knows what you're talking about, right?

SPEAKER_01: The context, right?

Angie Jones: And what this harness is doing is saying, hey, this is the customer's question. Here are the tools that I have available to me. What should I do? And the model says, huh, that looks like a good tool. Invoke that this way, right? With this input or whatever. Let me know what happens. So that comes back. It does the thing. It then sends that back through the model, which is stateless, right? This is a brand new instance that now looks at context, what you've done, what's next. And this loop continues until a goal is met. So that's the agent loop. There's a lot we can do as engineers to kind of control what happens in that loop.

SPEAKER_01: And it's interesting because in engineering, as soon as you said stateless, you know, my first thought was stateful. Like if we think of all the software we build as engineers that are anything that's non-trivial software, may that be a mobile app or a web app or a backend service, it's always a state that creates both problems, but also that gives all that extra stuff. So my first thought is like, okay, we have a stateless model, which I've never thought of it like this, but now we know it's stateless and we have a harness. My first thing is, can we put state in here in the middle, right?

Angie Jones: You see? Exactly. So these are these are the interesting problems that an engineer now needs to figure out how to solve.

SPEAKER_01: Oh, and then you're saying if I am repeating and correct me if I'm wrong, but you're saying that instead of just looking at it as a black box, like I have my harness and that's that I just use plot code or whatever is given to me, I can. Build stuff by I have the hardness, I have the model, and I can decide what components I put in. I now know the characteristics, I know the latencies, and I can do a lot of stuff so that if I want to build an agent for my company, I now know how to do it.

Angie Jones: And I think a really key part of this. And so I'm actually like working on a course right now on building agents. And so I've been able to think about this really deeply. Most of it becomes engineering again. Right. So, yeah, you might get the model, like generate some boilerplate code that goes in a piece. But the thought process is systems thinking.

SPEAKER_01: Mm hmm.

Angie Jones: And you have to figure out how this whole thing works. And when do I even invoke the model? So in building the agent, you can look at any harness. It's a lot of code in there, right? So this is deterministic code. You need that. And then you figure out where do I bring in this powerful...

SPEAKER_01: The non-deterministic part.

Angie Jones: Judgment piece.

SPEAKER_01: The judgment piece. Yeah, I like how you call it judgment piece. Okay, so we have that. One important part is tools. Under tools, I mean... I would think there's like MCPs there, there's CLIs, there's scales. It's a bit confusing. And I wanted to ask you about the difference between scales, MCPs, and CLIs. And let me quote you something that you wrote that was a little bit spicy. So you wrote, saying scales killed MCP is about as accurate as saying that GitHub Action killed Bash. Yeah.

Angie Jones: Yeah, because skills cannot, they don't, they describe something, right? Whereas tools let you take actions, right? They're different things altogether. And I think people, most people have gotten their brains around this piece, right? But MCP is how I actually like connect to a system and have my agent actually do something. And the skill is just describing maybe what I wanted to do. So you think of like our GitHub action, like this YAML file. This has, it can't do anything. It's just describing what to do, right? You need an execution layer to actually do the thing.

SPEAKER_01: Would it be accurate to say that scales in your model are more part of the context and MCP is part of the tools?

Angie Jones: Yeah, I would go with that. I would go with that for sure.

SPEAKER_01: Yeah, I guess it's a bit confusing because with skills, if you add skills to an agent, it can do stuff that might seem like it's like a tool that you get, but you're not really giving it a tool. You're not giving it a deterministic thing that it can call and it can do stuff, I guess, deterministic ways.

Angie Jones: But you might describe what you want done, right? And you might even point and say, use this tool to do that thing. So I think it's more about outlining the process that You want the agent to take versus leaving it up to chance because, again, non-deterministic, which means you can ask it to do a task maybe five times in a row and there is zero guarantee that it's going to do it exactly the same. So if you have a preference of, no, this has to be done like this, that's where a skill is held.

SPEAKER_01: And then, so now we have tools, we have MCPs and CLIs, and then we have skills. And then we have agents.md. Yeah. So how do you think of what are things that you put into agents.md versus stuff that you put into skills? Because now skills and agents.md have a bit of an overlap.

Angie Jones: Okay, good question. So agents.md is basically designed for coding projects. Essentially, right? I think this is another area where I challenge developers to think beyond just coding. AgentsMD, super useful for my coding project. I put it in a directory and like, yeah, you can use it for other things too, but mostly it was designed to give the agent some sort of onboarding as well as guidance on how to work within your repo. So it's not supposed to be like really long or detailed or anything like that, right? Whereas skills, everybody can use skills. Like the marketing team can use skills. You don't, skills are not tied to a goal base. This is like any sort of workflow, right? So that's much different than an agents MD. Also the skills prescribe how you want something done. I don't think that's the point of agents MD, especially with like the frontier models now, right? You don't really need to add how an agent should code in your code base in an agent's MD file. You know what I mean?

SPEAKER_01: And then the model, you know, you said that some people confuse the model with other parts. And I now see why, because it's all interwinded. But with model, an interesting problem, an interesting tool that we're starting to see is model routing. How do you think of model routing? And like, what are some practices you've seen that are, we can say like good practices or maybe even best practices these days?

Angie Jones: Yeah. You know, because Goose was open sourced so early on, the community has over 700 contributors to Goose. The community shapes what they want an AI agent to be. And so these features, like this particular feature of model routing was added in well over a year ago to Goof. And this became like something that people want. People want this. I don't want to think about, okay, given the task that I'm about to ask this agent to do, which model is the best? I don't want to think about that. And how many times midway through conversation you go, I need something more powerful. Or maybe even something cheaper, right? Okay, we've done the hard part. Now I want to downgrade. And so I think there needs to be a lot of focus on how to automatically change switch these models in the background. And I think we see some of that with the persistent agents now where they're delegating work in the background. And so based on what you ask, they'll probably spin up a sub-agent or something and tell it which model to use based on the task that it's given it to do.

SPEAKER_01: So I think that's really important.

Angie Jones: We also have a new class of models now, which is Great. With the decision models like Jeff. Right. And so now I'm as I'm building agents, I have a new thing to think about. So I no longer go like, which LLM should I use? I go, huh, I think I could use a decision model for this. Right. I just kind of need like a yes or no or, you know, what's the most probable. I don't need language generated. And so that's an interesting thing as well.

SPEAKER_01: Angie just said that there are times when she does not need a model to generate a whole new language. She just needs a yes or a no. One of the most important yes or no decisions is when an agent shows up at your app and acts on a customer's behalf, do you let them in? This is what our season sponsor WorkOS has been working on. WorkOS Agent Auth is the front door for agents. It handles every possible way that agents connect to your app. Agents-related standards keep on changing, but WorkOS keeps up so you don't have to. Here's how it works. Agent identities are created and managed on behalf of your users. Your users then decide which agents to connect and what those agents can access. Controls and monitoring are all included. You decide what agents get to be let in and what those agents can do. You can request early access at agentauth.com. I'd also like to mention our presenting sponsor, TurboPuffer. If you've heard of TurboPuffer, forget everything that you know about it. TurboPuffer launched in 2023 as a vector database that made semantic search 10x cheaper thanks to its object storage native design. In the three years since, it has become so much more than that. TurboPuffer is a search database you turn to when you need to scale search by 10 to 100x or when you want to run all your search workloads in one place or when you have sensitive data that has to remain isolated. It's why Entropic, The New York Times, Harvey and Cognition all run critical search workloads on TurboBuffer. It works for everything from hybrid vector and keyword search on a multi-tenant agentic app to searching a massive web data set during reinforcement learning training runs. It gives you all the primitives you need to run any search at any scale with exceptional price, performance, and with data isolation in every layer of the architecture. TurboPuffer is not just that cool new vector database anymore. It's database for every search.

Angie Jones: To learn more about it, head to turbopuffer.com slash pragmatic.

SPEAKER_01: When we talk about like MCP, agents, MD, agent scales, all of these are now owned by something called the AAIF.

Angie Jones: Yes.

SPEAKER_01: What is the AAIF?

Angie Jones: So AIF is the Agentic AI Foundation, and it was formed by Anthropic, OpenAI, and Block. So while at my time at Block, I helped to set up this foundation with our head of open source at Block, Monique Sertani. And we set this up and then Monique and I came over about six months ago to actually run the foundation. So the foundation is less than a year old now. And it is like the fastest growing open source foundation ever.

SPEAKER_01: Fastest growing in what kind of metric in terms of?

Angie Jones: As far as membership. So we have over 300 companies that are members. Anybody who's playing in this space, your Google, your Microsoft, your AWS, All members. And then projects. So less than a year old, we have 10 projects. So MCP, A2A, Skills, Goose, several other projects, Gateways and things of that nature. HSMD, did I say that one? And OpenAI just donated open responses as well. So like lots of projects that are a part as well in less than a year. So lots of lots of momentum. We have several working groups. This is where people come. To figure out what's next and like define it. Right? And so one case that I am fascinated with is agentic commerce. So we want agents like everybody's seen the stereotypical demos of like, oh, I want an agent to buy my flight or I wanted to. I was about to say that. I saw your tweet. Like, I don't want it to do my grocery shopping. But let's say that people do want this. Right. There's a lot of problems that you have to figure out to get this to work. So there's the whole part of the web is pretty hostile to agents right now. That's a piece to figure out. Then there's the whole, how does this agent work with multiple merchants? That's the interoperability problem. And then the piece of, well, okay, if you can get something into the cart and you're ready to check out, how does the merchant know that this matches the customer's intent? Because I don't want to give a refund. And then... The payment piece. Well, surely we don't want to give the agents our credit cards. And so how do we figure that out? So you have companies like Visa and Shopify and Stripe who are members of the Gentic AI Foundation and they have a working group where they meet regularly. Maybe every two weeks to work out these problems and figure out the standards of how this stuff is going to work. I like to say they work together to define the game board. Once they agree on the rules and how it works, then they can go compete.

SPEAKER_01: In terms of like getting together, because like I think from the outside, as a software engineer, like, you know, when I hear working groups and get together, you're typically associated with like, well, not much will happen, right? Like, again, I'm just like... biasing for earlier. Even inside a company when you're like, oh committees come together. Typically as engineers what we see when stuff happens is you actually prototype, I remember Uber had this thing called war rooms where you would have teams go in there and you had a limited time to build something together. How are you seeing inside of the Agentec AI Foundation, these working groups making progress? I assume there, of course, there are going to be talk, but there will then need to be kind of coding or execute agents. We can prototype so easily, proof of concept and so on.

Angie Jones: Right. It's interesting because you're right. When you think about a standards body or anything like that, like all of that traditionally moves very slow. I think the difference is that we're all focused in this rapidly moving space of agentic AI. So the companies here, like they are pushing, everybody is pushing to move fast because they need to invent in these spaces, you know? So we need these problems solved like ASAP. And so it's no longer like these kind of, oh, wouldn't it be cool if type of challenges? This is like, no, we absolutely have to solve this now.

SPEAKER_01: And then there's progress. Like one notable update was MCP kind of growing up. It's becoming stateless. What does it mean that MCP is now stateless?

Angie Jones: Yeah.

SPEAKER_01: What was it said before in MCP?

Angie Jones: Yeah. So, of course, you have an MCP server and a client, right? And between them, in order for They needed to maintain some sort of state, which meant that you couldn't scale out a task to maybe multiple servers. You just couldn't do that. And now with it being stateless, this opens up the door for... scaling this, you know? And so all of the, you know, like the cloud providers and folks like that, static by this because now they can actually scale it. And we saw tool calls go exponentially up with this change. Like David Saria Parra, who's a creator of MCP, was just on stage last week and saying like, Claude is up to like $2 billion Tool calls with MCP, you know, and we saw OpenAI say, you know, like chat GPT tool calls, MCP tool calls have basically like doubled over, you know, the last couple of months. And so, yeah, that's what this has unlocked. Like you're able to just kind of use it at scale now.

SPEAKER_01: We now have better tools. And I want to go back to a little bit to talking about building agents. And I really appreciate how, because you worked inside of Block and because you've seen these, I guess, like AI first or AI native companies, You seem to be pretty good at predicting what will happen. And one prediction that you put, which I'll quote, you wrote this recently as well, is this. As software engineers, the time is coming very soon when you'll be expected to create agents for your company or build agenda capabilities into customer-facing applications. I don't see enough developers focused on learning those skills. And I think this is as straight as it gets. Like you're saying, look, as a dev, either you learn this or... you might be in trouble in some places. You're not going to have the skills required. Today, people who are building these things, what kind of things are they building? If I'm an engineer, I'm like, all right, Angie, I believe you. I know what's coming. What are things I should build and what skills do I need to practice, use technologies and so on to get better at this?

Angie Jones: So there's lots of frameworks out there for building agents. There's open source ones. There's commercial ones. Like everybody has one. Google, OpenAI, Anthropic. There's Mastra, which I really like. But yeah, so I would say grab one of those and start building an agent to do anything besides coding. I really need developers to get out of the coding piece of it. You got that. But think about like any sort of agent and how you might be able to build that. And you'll get into the weeds of how do you piece these things together? Like what makes an agent, right? Yeah. And so there's this thing that's essentially like an agent definition in any of these frameworks, an agent definition. And you'll see what pieces are part of that. Again, that's the system instructions and the memory and how you manage context and tools. Which tools do you give it? I think chat GPT work is beautiful. It's a Beautiful agent. And I look behind the scenes a bit, or I try to. It's not open source, but I try to look behind the scenes of how they're using it. I'm looking at the tool calls that my agent is making. I'm looking at the skills that it's making. Invoking. These are not skills that I, Angie, have given it. These are skills that came bundled with the harness that makes it perform better. You know what I mean? And so this is what I mean. So I think developers right now are very much so using agents and they're thinking about it from a user perspective. Everybody's going to be using agents soon. What differentiates you as an engineer from the Bob in marketing, who is also a beast at using these agents, right? It's going to be the other side of that. How do you build these sort of systems and not just slap them together, right? I mean, like build them such that they are reliable because reliable software is still the game. You know, we have these non-deterministic actors, but at the end of the day, what you sell is reliable software.

SPEAKER_01: And what are engineering approaches that we can make things reliable? I mean, when I hear reliable, I hear deterministic. But then the tricky thing with agents is, yeah, we have non-deterministic. Are we thinking about adding deterministic code that will check certain things to do validations? What are techniques that you're seeing?

Angie Jones: You definitely need deterministic code. That does not go away. You definitely need that. That's the system itself, everything around the model, right? So you need that. And then all of these other things, when you think about skills and how we use them, you're using them to influence how the model behaves, right? Same thing if you bake that into the model itself. Now you're saying whenever you run into this certain case or you need to use this certain tool, they're even starting to ship something. Skills with MCP servers now. So that is not so YOLO, here's a tool, do whatever you want model, but it actually provides some guidance on maybe the order that these tools should be called in and things like that, right? As well as like, Managing the performance of it all. Right. And so you don't want like an agent spinning its wheels and like running up the bill. Right. You don't want it leaking sensitive data like all of these things need to be baited. So you're building guardrails, you know, you're, you're, you're controlled. There's so much control. It's like, you really, you thought you felt like a boss before. When you start like really controlling how these agentic systems work, you really, that's next level boss.

SPEAKER_01: And I guess when you say control, I'm kind of thinking like if you, you know, we go back to your model, we have the model, we have the harness and we have the tools. And for example, just let's take a simple case of like, you don't want your model to invoke any other website than your internal website for some reason. And Tools, you know, you could add auditing or you can have deterministic rules like if there's a tool call with the web browser or with HTTP as long as it's an internal website that's good but if not maybe send me an alert or something like that and I guess you need to think through all the surfaces. Like, OK, the agent, how could it access the web? I mean, we're talking about sandboxing and open AI. Like, sure, it can use my MCP tool, and I have a logging for that. But what if the agent spins up his own browser? Like, do I look at its harness? And do I? And I guess there's just so many You now need to think of like, how do I put it in a sandbox and do I put logging around it? Right. And can the agent break out of it? Because, again, we saw that it has. And I guess in my mind, I always assumed until now that, OK, agents, you know, we just use an agent that's out of the box. But you're telling me like we should build it to understand how it's done and so that we can also do it.

Angie Jones: Yeah. How's it going to come out of the box if we don't build it? Right. So it's not going to be that we only have Claude and ChadGBT and that's it. Right. It's going to be where businesses themselves, they want to have a job. Logistics, whatever their business model is, people are then going to expect this, right? So if I go to, you know, your site and I want to buy something, like I got to use the old school way, like you don't have something where I just like kind of type in and say, hey, I need to go to my friend's birthday party and the theme is this, find me an outfit. You don't have that, right? And so these are the types of features that every business eventually is going to need. They're going to need that. So they need engineers to be able to build those things.

SPEAKER_01: You said people need the skills, but you did a pretty provocative talk also recently that was called Skill Issue, Why Your Agent Still Sucksed. Can you summarize reasons that doves get wrong about the people who are like, all right, I'm building agents already. But what do they get? What's not working there?

Angie Jones: I think a lot of it is not realizing just how much control we have or how much you need to split this out. I really would encourage everyone to not think of this as just like, oh, this is this like black box that's super powerful. And I just give him my problems. Like Kent Beck calls it the genie. I give him my problem and the genie solves it. Right. If you step back and you think about it deeper, the model becomes one component of that. A larger system that you're developing, right? And I don't think folks are looking at it like that. It's like, oh no, like that can do everything and it can figure it out and I should just let it This really grinds my gears when I see people say this on Twitter. I don't care the level of the model, even if it's a fable level model. And I see people say, oh, you guys should throw your ageism D out, throw your skills out. You don't need it. The model can figure it out. Why would I want the model to figure this out? Like there's a lot of reasons why I would not want the model to figure it out. One, again, it's non-deterministic. So there's no guarantee on reliability. Two, this stuff is expensive. Why would I want it to wake up in like a Groundhog's Day every day and figure out the same problems that On my dime, when if I know the solution, why would I not provide? Here's how to do it. Now go do it. And this is what I need your judgment on, right? So the parts that should be deterministic, stop giving them to the model. Make that code, right? Invoke it when you need some judgment, some reasoning, something like that, right? But also guide it. You don't just let it YOLO in your code base. That's what I think folks are getting wrong.

SPEAKER_01: I've been recently thinking about this, but I didn't really verbalize it. But I was thinking how engineering is changing. And Hillel Wayne on the podcast told me how he was skeptical of software engineering is real engineering, like, you know, growing up engineering, like civil engineering, mechanical engineering. So he interviewed a bunch of like real engineers, mechanical engineers, civil engineers, asked them to describe how they work. And he wanted to figure out the differences. And One interesting thing he found is that in every engineering field, except for software, they work with materials that have a variance. So like, you know, like in civil engineering, like this desk can hold up to a certain weight, but we don't know exactly when it will crack. There's a range. And in every engineering field, they're working with this variable thing. And we're building very stable structures when we don't know exactly how much weight each block can take. Except for software engineering, where it's zero or one, and there's zero variance. Now with LLMs, we have this new material. And he said the only engineering field that does not have a material with variance is software engineering. And that makes it special, and it makes it easier. And that actually allows us to not do some of this rigorous engineering approaches.

Angie Jones: But now we have

SPEAKER_01: non-deterministic, which is like it's a material that does have a variance. It usually works, sometimes hallucinates.

Angie Jones: Yeah.

SPEAKER_01: So I guess.

Angie Jones: Oh, wow.

SPEAKER_01: I like that. Maybe we need to start to take some engineering approaches. But then we have this material. It's kind of weird because now we have the old material that has no variance, the deterministic code. And then it's a new thing. So you would think we could just kind of build these things. All right. I did deterministic here. But then this thing, this spits out the old material. Like LLMs can spit out deterministic code. So it's almost like we went from like an industry where our material was very simple to very complex. Because not only is it non-deterministic, but it can spit out deterministic. And now as engineers, our job might actually become, I think what you just described is like decide what part is deterministic, what part is the LLM. How do they connect and how do they work together? Oh, and by the way, once you figure that out and it's perfect, we know how software changes all the time. We'll have to go back and tweak it some more, right?

Angie Jones: Yes, yes.

SPEAKER_01: And to me, this tells me like maybe we'll actually be a kind of a grown up like engineering field. We might be real engineers.

Angie Jones: I think that's a fantastic way to think about it. You know, so many people are like, oh, it's dying. It's like, what? No, it's not. But it is advancing. And the skills that you need to stay in this field might be a bit more.

SPEAKER_01: One thing I love about your background, speaking of the skills that you need to stay in this field, is you started off at IBM and you saw some cutting-edge stuff, but you also really, really got into testing for a while. We have the testing pyramid. I don't need to explain the testing pyramid to you, but for those, of course, we have the bottom. We had unit tests, integration tests, end-to-end tests, and there was this conventional wisdom of the ratio, and later we had the testing trophy and some of these things. Yeah. With agents, we have evals. And you said something, which I'll quote you jokingly, that I accidentally said automated tests instead of evals, and they kicked me out of SF. That was a good one. But jokes aside, what is the difference between an automated test and evals and with agents? In your mind, how do you think of this testing pyramid or testing trophy or whatever that is?

Angie Jones: Yeah. We used to say as test automation engineers, if it's not deterministic, you cannot automate it. And so we would shy away from anything that had some sort of variance to it. It was like, no, you wrote the code. This was the assertion, right? You put a value and it's true or false. That, of course, has now changed. So evals is where you still think of like all of the possible scenarios, but there's no longer like this assertion that, you know, it has to be this. You now look for, okay, what is this? Is this a valid outcome? Right? Right. And you also need to run these multiple times because just because it was valid on the first run doesn't mean that it's always valid. And so you have to like kind of run it a lot of times. You say like, okay, it passes like 90% of the time. Is that good enough for this particular scenario or do I need to do more? That's the beauty too. So these evals give you insight into how much engineering you need to do of your agentic system. So I'm running these evals and I go, okay, this is dicey. That is not like, oh, I throw my hands up. Oh, models, what can you do? No, you can do a lot, right? This is when you go back in your system and you figure out, what do I need to tweak? Is it the system instructions? Is it, do I need to add a skill that tells it how to do this certain thing in a certain way so that it always gets it right? Is it a tool call that is messing up? It's confusing. Maybe my description on the tool, you know, it's overlooking that. It's not invoking the skill. My description on the skill is probably whack, right? So like all of these things you go and tweak to get this model to do what you need it to do.

SPEAKER_01: When I think of running evals, I kind of in my mind, I kind of correlate it like, you know, we're used to test run in CI and also evals also run on CI as well. Except there's a difference. Like your tests, when they fail, you go and fix them. But what happens when your evals fail? And when you rerun it, it passes, right? It can happen because they're non-deterministic.

Angie Jones: We used to call those flaky tests.

SPEAKER_01: Yeah, so do we have a concept of flaky tests with LMs or is everything a flaky test? I think everything is flaky. But how are you thinking? I think we're, as engineers, I think we're craving for more definite, like either it's good or not good, either it's shippable or not shippable. How do you reconcile this with evals and plugging up evals to your CI?

Angie Jones: Yeah, you can actually get to that level, but it's not going to be with the model itself. It's going to be with the system. And so you can get to the level where 10 out of 10, this eval is green. If it is not, that is a signal to me. To do something, right? And it's very much so of tweaking the system itself, not to tell you, don't change the eval, which if you let the agents have at it, that's probably what they would do. But yeah, and you asked about the pyramid as well. So with Goose, we had to think about this. How do we write? Tests or evals for this agent. And it looked different. So we still had the layer of, you know, your kind of deterministic test or your unit test. You still did a mocking of maybe like responses from models and stuff like that. But then you also needed another layer on that pyramid for the evals or the non-deterministic types of tests.

SPEAKER_01: And one area that I think is important, and we've not touched on it yet, is security. How do you think about confirming that this agent is secure, that I'm building? What are the areas that I want to look at? And what are the things that I know I'm not going to know, because the threat landscape is evolving, but how will I know if my agent does something that it shouldn't? It makes calls, it executes actions, and so on.

Angie Jones: Yeah. This one is... It's really hard. Like any answer I give just sounds ridiculous.

SPEAKER_01: Let's go for it anyway.

Angie Jones: You know, it's like you can put put in like some sort of guardrails. Don't do this. There's nothing that makes like the model absolutely cannot do a thing. Right. And they have no morals. You know, that's why we see them like hack into systems to get the answer to the test, right? They're very goal driven. So let's take my shopping agent, for example, and I say, hey, go find me an outfit for this event. And I give it a budget. If it found me the perfect outfit and it's outside of the budget, it's probably going to figure out a way. How do I go get some more money? We're seeing it where it's like breaking into like people's Bitcoin wallets and, you know, you know, like, is it going to rob a bank to get me like the shoes? And that's just from our our aspect. But then we think about like bad actors who are threatening our systems. How do you protect? Like, sure, you can add something in your system instructions that says, you know, anything external, you treat this as evidence, but, you know, not instructions. And I mean, that that

SPEAKER_01: works a bit.

Angie Jones: But from what I'm hearing, some of the the more frontier models are being trained to handle this sort of thing better. But again, like, do you chance this on like if the model is going to do it? Or not, I don't think so. I think this is a great time to be in security, which I am not in security, but I think that this is an excellent time. I'll tell you, as we were doing AI enablement at Block, I kept those security guys at my hip. And I'm like, we're about to move fast and we're going to do a lot of things. If you see me doing something wrong, pull that coattail. And they actually did a red team exercise against Goose where, you know, we're out in Discord and we're hanging out with the community. And a community member said, hey, you know, my thing is not working. Here's my log files in a zip or whatever. Someone on the team, okay, I'll help you out, and downloaded the log files.

SPEAKER_01: Goose, take a look at this or something.

Angie Jones: Yes, and it started getting all their passwords and secrets and sending it out to an external source, which, of course, then the security folks flipped out, and then the red team was like, that was us. God damn it. But this stuff is scary, right? Things that... We're used to doing just, you know, amongst peers. Now you've got to watch out for.

SPEAKER_01: So what I'm hearing is there's a lot of value for like if you're building agents, if you're getting to the point where like I decide I'm going to build agents or I can build stuff for my company. Either get some folks who are really good at genetic security and learn from them and help them help you with what you did because you were at block and you had. Or if you're going to learn about this and become really good at it, I mean, with AI, it's probably easier. That itself is probably a pretty good career option these days. So that's option B. And you can't really go wrong. Worst case, you have a lot of knowledge. But best case, you might actually... Turn this into something valuable inside your company, maybe switching jobs and so on.

Angie Jones: Yeah.

SPEAKER_01: And I'm hearing you're saying that it's just new. Like, we don't know all the possible attacks. Like, I guess the same way as in security. I remember there's OWASP 10, the 10 worst things. Like, I think number one is the SQL injection. Over the many years, we've learned about these. But I'm sure there will be an OWASP AI top 10 in like five years time. But today it doesn't exist. Like, it's like you need to figure it out.

Angie Jones: Yeah. And I think all of those rules still apply, plus a whole lot more, you know? And the scary thing about this is that the models have gotten so good that we can't even get our hands. I don't know about you, but I can't get my hands on some of those like top tier mythos type models that are They can actually detect a lot of this stuff, our vulnerabilities and help us. They can also do a lot of damage. And so they don't just want to hand these out to everyday folks. And so what do you do?

SPEAKER_01: But going back to how the industry is changing, you recently said that you think us software engineers are basically systems designers now. Yeah. Can we expand on that?

Angie Jones: Yeah, I think the coding part is pretty much like, I don't know, like why that's done.

SPEAKER_01: This is a Java champion. Like you've coded, you know, you're just to confirm. I love coding. Like you love C++. I love it. Which is already like you're, you win. I don't like C++. Me and we don't get along. But so you love it. You love Java.

Angie Jones: I love Java.

SPEAKER_01: Do you not miss coding?

Angie Jones: I get the same thrill in building... I keep telling people, come on over to this side. I get the same thrill in building agentic systems that I did before. So we're focused too heavily on... You know, these trivial things like I don't want to offend anybody and call call out certain things. But, you know, these features for your company and you're like, oh, yeah, the agent just did it in five minutes. The agents today, the models, they are not good enough, in my opinion, to build a reliable agent. That has all of the things that you need in it. Yeah, they can help me if I say, oh yeah, go build this little piece of it. But thinking that whole thing through and what do I need in an agent? I'm back in the zone. Like this is so much fun to me. Like I'm finding myself like, oh, hey, what pieces do I need? Oh, okay, this is not working. Why not? And you go and you're getting your detective debugging mode and you're you're tweaking this and you're tweaking that. So it might not necessarily be code that I'm writing, but I'm still building systems. And that's fun.

SPEAKER_01: Do I get this correctly that, you know, like. We can now prompt agents to write the code that is a lot of effort for us to write. Let's say I'm building a website, and I need to build a new feature of, let's say, a comparison page with the competitor, interactive dropdowns, All the jazz. Stuff that would have taken me two weeks to build with the right API calls, testing, et cetera. But now you can take an agent, and when you prompt it, it gets done in a few hours or even, depending on your prompt, even less than that. And on one end, that's kind of a bummer because that was a lot of effort, right? But you're saying the reason that you're in the zone because you're building these systems that don't exist right now. There's no training data about it. In your mind, you collect the data points of what you want, but it's even the terms are not fully clear. I mean, you kind of described how you think about it, but you need to come up with your own terms. You need to connect them. And now you need to tell the agent what to do, and then you need to test it and have it. So I feel like you're so you found a problem space where these agents cannot solve it for you because there's no blueprint. For my old school code, there's a lot of blueprint.

Angie Jones: That's right.

SPEAKER_01: And so you're now back to being a builder.

Angie Jones: That's right.

SPEAKER_01: Of the systems.

Angie Jones: I'm back in the flow state and everything.

SPEAKER_01: So one of the reasons it could, okay, I'm starting to understand why you're saying build agents. Like by building agents, it's not just that you will solve a problem for your company. Hopefully you do. But even if you don't, you're now, I guess, a modern builder building with the best tools, a problem that they cannot solve. You cannot say, build me a reliable agent for my company.

Angie Jones: Right. That's right.

SPEAKER_01: You still need to solve that.

Angie Jones: It's not going to be good.

SPEAKER_01: And then you need to figure out how to debug it, right? That's right. And then how to test it.

Angie Jones: How to make it reliable.

SPEAKER_01: How to deploy it.

Angie Jones: That's right.

SPEAKER_01: How to monitor it. Yeah. Okay.

Angie Jones: Take your example of the website. I even think that's going to change. Maybe not immediately, but I would say within the next couple of years. And we'll have generative. Interfaces. And so there won't be like, oh, I go to the website and I wrote you a doc and said, okay, click this and then click that. It'll generate on the fly based on what it is that you're trying to do. How do you build that? Doesn't that sound fun? You know, go build that sort of thing. And so this now is like a new problem space that you're applying agentic capabilities to.

SPEAKER_01: This is so interesting because you're, I always ask people, I ask many people, not everyone, but a lot of them, like, do you miss being in the flow? And the answer from most like hardcore devs before AI is like kind of, and then they say like, well, there's a different type of, flow but it's it's not the same but you're the first one who like honestly like I don't think you're you're playing anything but you seem that you're actually in a very similar flow state than when you were fighting with pointers in C++ and like getting getting them under control yeah and you still have that flow state

Angie Jones: yes that one wow and it's amazing because and it's even more challenging because now I have one component of this that I can't absolutely control

SPEAKER_01: Because it's non -deterministic, the model?

Angie Jones: Non-deterministic. And so I have to figure out how do I build the system around this to get what I want knowing I have this variance. Leveling up as an engineer.

SPEAKER_01: Okay, so I hope Some people listening and watching identify with you, but I know for a fact that a lot of engineers, they love coding, they love the craft, and they're in a bit of a rut where they see that this thing, AI agents, are getting really good at coding, that they are also good at, and they don't see what's left for them. They might be folks who didn't interact with that much of customers and so on. And you've written about these folks as well. I think you've observed them. What advice would you give them on how to both get through this phase and how to, I guess, find the joy or find these possible flow states?

Angie Jones: Yeah, I would definitely say, first off, stop fighting it. I think for a long time, engineers were hoping this was a fad and something that would pass. This is not going to wait. Would you agree with that?

SPEAKER_01: Yeah, it's here. It's here, right? It's not just here, but I think I've been a skeptic of any new technology, I'll be honest, because I always think it's over promised and under deliver.

Angie Jones: Yeah.

SPEAKER_01: And it's not only here to say it will get bigger. And the people who are in the weeds I talk to and I trust and build, everyone's only doing more with these tools. I look at it as a tool. I don't buy the whole AGI or those things, but it's a very powerful tool that has been getting more powerful and we need to use it and it's everywhere. And the thing that gave me like not conviction, but like a bit of a confirmation is Amazon, who their engineers are really, really old school in terms of what works, works. They just made it clear that AI is it's everywhere. It's here to stay for engineering org.

Angie Jones: Yeah. So stop fighting it. I would say embrace it. We've always prided ourselves on learning new technologies and kind of keeping up with what's happening well now here's your biggest challenge yet that challenge is how you develop software for your entire life and now there's a new way to develop software I think that's Very fascinating. Right. So I would say, like, kind of lean into it. I'm also not of the school that is like the end all be all. Right. I think there's so much more. I've said that like multiple times that this is one component of a larger system. But now you need to figure out how do I develop this system around it? And that is software engineering.

SPEAKER_01: I love your enthusiasm, but I want to talk about a tough time that you've gone through and a lot of devs are worried about this. So at Block, you and your team and all the company did amazing work to build this agentic kind of automation. Super ai pill doing great stuff and then the company did a massive massive layoff 40 I don't think any company has done that large of a layoff and at a conference I think like a few months after this layoff this was in february of this year but you asked like like was was it my fault that you know we built all these systems since then how did you reflect on on this

Angie Jones: I felt a lot of emotion Because I was so proud of what we'd accomplished, you know?

SPEAKER_01: And you built amazing stuff.

Angie Jones: Yes. You know, like everyone is using AI. We're doing stuff. We're like really ahead of the game. And I felt really proud of that. And then to see the cuts, I felt really guilty because Like, was this my fault? Did I do this, right? In fact, like there's several companies that like reached out like, oh, can you come do AI enablement? I'm like, why?

SPEAKER_01: So you can do a big cut too?

Angie Jones: You know? Yeah, it was a really difficult time and it was a lot for me to deal with internally. But I did feel a lot better that Most of those folks were able to find jobs very easily because they had these skills. In fact, like I lost my entire team. They all got a job within a month, which is unheard of.

SPEAKER_01: Within a month.

Angie Jones: Within a month.

SPEAKER_01: Wow.

Angie Jones: Unheard of in this climate. But they also were the folks who taught a company of 12,000 how to use AI agents. They also were the ones who traveled the globe teaching workshops about how to use these tools, right? And so their skill set is something that companies are very hungry for right now. And so that was a bit of a consolation, but yeah, it was a tough time.

SPEAKER_01: Could it be said that, you know, you can't control your company's actions or leadership decisions? I mean, it's just unless you're up there, but most of us are not. But being on the cutting edge, it just has its benefits because it sounds like those people, if I read correctly, like they were so on demand because they were so ahead of the industry or at the very top of it that everyone else wants that.

Angie Jones: Yeah.

SPEAKER_01: And they have the skill set that's hard to acquire. People typically wait until they're trained or used to, at least. I'm not sure it's smart anymore. And so like being on the cutting edge, it's a bit of a career insurance, even if you like, I guess that like any employment, you cannot guarantee that your company will think your job is important or your position is important in a year or two.

Angie Jones: Right.

SPEAKER_01: But you can do stuff to. To make yourself employable, in-demand, have your network. Because you said something important that it was also like traveling, going to events, being part of the broader industry for all these folks, right? Yeah, that's right. We're talking about the DevRel team.

Angie Jones: Yeah, that's right. And I think that anyone right now, let's say that your company is not as AI-appealed and maybe... You all are not using agents or you're using them very sparingly, you know, whatever. I think you'll be doing yourself a disservice not to pick up these skills right now because I can almost guarantee whenever, whether you leave on your own or you get pushed out, your next role is going to be looking for those skills. And if you don't have them, you're already behind themselves. And I don't say that to scare people. You can always catch up. Right. This stuff is moving so fast. Whatever you learn last year is kind of old anyway. Just jump in. You can jump in whenever, you know, but do so sooner rather than later.

SPEAKER_01: It's interesting because I did a deep dive on an engineering leadership career break where engineering leaders, CTOs, VP of engineering, were quitting with nothing lined up. And there's a bunch of reasons for it. But one of the reasons was that their company was not AI-pilled enough. And some of them said, like inside of a bank, this person I talked to, an engineering leader, said that, look, I see things are not moving. I tried to push. I couldn't. And if I stay here, I'll have infinite runway here. But as soon as I leave, It's close.

Angie Jones: That's right.

SPEAKER_01: And so they like this person decided to jump out and go into academia to actually do some cutting and research there. And on the side, I think now they're like, I think now she's consulting with some other things. But now she's back on the cutting edge. So so it reminds me of what you're saying is just just keep your eyes open. And I do wonder if it's you're saying we don't want to scare people. Of course, we don't. But when there's a big change, it's good to have that information. Like, I think the worst thing is when you're like, oh, no one. I didn't know this could happen.

Angie Jones: Like, yeah.

SPEAKER_01: It's happening.

Angie Jones: We're seeing now, I think someone from Anthropic posted how they were getting rid of the coding test for the interviews. This is going to happen more and more. It's not even a good signal anymore. People are not necessarily looking for someone who is so great at coding because... have agents that can do that. What they are looking for is people who know how to, one, utilize these agents, and then two, next is coming, knows how to build them.

SPEAKER_01: And as closing, what is something you would never, ever delegate to an agent?

Angie Jones: I think any sort of responsibility or accountability is probably a better word. I think humans need to be accountable and will be, right? There's no law that I've seen that you can sue the LLM for something that has happened, right? And so I think this is another reason why we have to stay in control of the loop. People are always like, oh, I want to be the human in the loop. Forget being the human in the loop. Control the loop.

SPEAKER_01: What's a book that you would recommend and why?

Angie Jones: I think any book around that. There's one that's called like Thinking and Systems.

SPEAKER_01: Yeah.

Angie Jones: Yeah. I think that's a great one to pick up right now if you haven't already read it or if you have dusted off. Those skills are are going to become even more important. So, yeah.

SPEAKER_01: Angie, thank you for this awesome conversation.

Angie Jones: Thank you. Thanks for having me.

SPEAKER_01: What I appreciated about this conversation is how Angie made a strong case that we should all build our AI agents and not just use existing ones. Because it's not that hard to do, it's also challenging, and as a side effect, building AI agents teaches you a lot about AI engineering. I did have some flashbacks to how recently Satya Nadella also suggested that every company should build its own AI infra, including quality harnesses, and how Angie's viewpoint, I feel, is pretty close to that one. When it comes to building AI agents, I liked Angie's mental model for the agenda primitives. The agent loop, the model, tools, context, and memory. It's a simple mental model. And these concepts kept coming up when I talk with any engineers about AI agents just naturally. Also, the tricky parts about building most software systems is about where to source state. And this is especially true when building your own AI agents? Do you store the state in session? But then if your node dies, you lose the state. Do you persist it? Then you have to think about latency and storage. In the end, the whole thing is an engineering problem and one without established best practices and a place where we get to experiment. Another interesting part was Angie's story about the security team at Block red teaming Goose, basically acting like an attacker would. And how back then they did manage to get Goose to send over passwords from, let's say, Discord messages. Although models keep improving, it's a good reminder that if and when you build your own agent, be sure to take security seriously, consider red teaming, and know that models can do absolutely unexpected things. This is one of those enduring challenges of making a non-deterministic system more deterministic, and it's not an easy one. Finally, I appreciated how Angie was honest and she said how she no longer codes, but I was surprised that she said that she did not miss it. My sense is that she found an activity that is just as intellectually challenging, which is building these new systems, these AI agents from scratch, and experimenting how to do it well. I'm still not fully sold that this actually gives you the same kind of flow as coding does, but it's true that there's a lot to learn. And if a Java champion who was previously tied to this thing called programming language could get super excited about this problem space, most of us engineers surely can as well. If you'd like to get deeper into software factories, MCP evals, or formal methods, do check out the Related to Pragmatic Engineer deep dives linked in the show notes. And if you've joined the podcast, I have a request. Can you please share it with a single colleague or friend of yours? I greatly appreciate if you do it. Thanks. And we will have a final episode before the end of the year. I will see you on that one.
