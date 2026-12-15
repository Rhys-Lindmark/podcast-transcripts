---
{
  "id": "f18a555383da1782",
  "feed": "heavybit",
  "show": "Heavybit Podcasts",
  "title": "Ep. #16, The Red Queen's Race with Jennifer Riggins",
  "date": "2026-11-19",
  "published": "2026-11-19T08:10:00.000Z",
  "link": "https://www.heavybit.com/library/podcasts/third-loop/ep-16-the-red-queen-s-race-with-jennifer-riggins",
  "audio": "https://media.blubrry.com/heavybit/d3aeja1uqhkije.cloudfront.net/podcasts/third-loop/20261013-third-loop-016.mp3",
  "duration": 1713,
  "description": "On episode 16 of Third Loop, the Progressive Delivery team welcomes back Jennifer Riggins to ask whether AI is bringing teams closer to customers or just helping them ship more code. They explore why faster development creates new coordination problems, where reliable automation beats AI improvisation, and why customer feedback still matters more than output. The post appeared first on Heavybit .",
  "transcriptSource": "transcribed from audio (qwen/qwen3.8-omni-flash)",
  "words": 4465,
  "slug": "2026-11-19-ep-16-the-red-queen-s-race-with-jennifer-riggins",
  "summary": "Third Loop's Progressive Delivery panel — Kim Harrison, Heidi Waterhouse, Adam Ziman, James Governor and Jessica Rose — is joined by returning guest Jennifer Riggins to ask whether AI is actually bringing teams closer to customers or just letting them ship more code. The conversation covers why faster output creates coordination problems in even tiny teams, where deterministic automation should beat AI improvisation, and why customer feedback still outweighs shipping volume.",
  "takeaways": [
    "Kim Harrison argues progressive delivery's unglamorous core comes first: don't break things, be able to roll back, and have the security and quality work in place before anything clever.",
    "Kim Harrison suggests recruiting opt-in \"guinea pig\" users as canaries who get to try the weird stuff early and hand back feedback, rather than treating all users as test subjects.",
    "Kim Harrison's rule of thumb: if a problem can be solved with deterministic automation, use automation — reserve AI for nuanced, complex bug-finding in complex systems where a human couldn't easily get there alone.",
    "A panelist at XE.dev says his nine-developer team now delivers output comparable to a ~40-person team a few years ago, and has inherited 40-person coordination problems — weekly syncs can no longer cover everyone's scope, and duplication and priority drift show up much sooner.",
    "Adam Ziman says his team talks to customers weekly and deliberately hired developers who like customer feedback, contrasting that with his prior Heroku/Salesforce experience where customer contact was rare and slow-paced.",
    "Jennifer Riggins says the promised benefit — that AI-successful people get closer to the business and customers — isn't materializing broadly, and Heidi Waterhouse adds that chat interfaces act as an intermediary that detaches teams from users.",
    "Jessica Rose frames the industry as the Red Queen's race: running as fast as possible just to stay in place, and Adam Ziman says his team explicitly debates \"can we vs. should we\" rather than assuming more output is the goal.",
    "Jessica Rose and Jennifer Riggins both draw a line at using AI for the craft itself: Jessica uses it to debug a bash script precisely because asking \"stupid questions\" is cheap, but won't use it to write, and Jennifer advises never using AI for your unique value proposition."
  ],
  "topics": [
    "ai agents",
    "progressive delivery",
    "platform engineering",
    "developer productivity",
    "customer feedback"
  ],
  "guests": [
    "Jennifer Riggins"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Ep. #16, The Red Queen's Race with Jennifer Riggins

**Heavybit Podcasts** · 2026-11-19 · 29 min · [Original episode](https://www.heavybit.com/library/podcasts/third-loop/ep-16-the-red-queen-s-race-with-jennifer-riggins)

## Summary

Third Loop's Progressive Delivery panel — Kim Harrison, Heidi Waterhouse, Adam Ziman, James Governor and Jessica Rose — is joined by returning guest Jennifer Riggins to ask whether AI is actually bringing teams closer to customers or just letting them ship more code. The conversation covers why faster output creates coordination problems in even tiny teams, where deterministic automation should beat AI improvisation, and why customer feedback still outweighs shipping volume.

## Takeaways

- Kim Harrison argues progressive delivery's unglamorous core comes first: don't break things, be able to roll back, and have the security and quality work in place before anything clever.
- Kim Harrison suggests recruiting opt-in "guinea pig" users as canaries who get to try the weird stuff early and hand back feedback, rather than treating all users as test subjects.
- Kim Harrison's rule of thumb: if a problem can be solved with deterministic automation, use automation — reserve AI for nuanced, complex bug-finding in complex systems where a human couldn't easily get there alone.
- A panelist at XE.dev says his nine-developer team now delivers output comparable to a ~40-person team a few years ago, and has inherited 40-person coordination problems — weekly syncs can no longer cover everyone's scope, and duplication and priority drift show up much sooner.
- Adam Ziman says his team talks to customers weekly and deliberately hired developers who like customer feedback, contrasting that with his prior Heroku/Salesforce experience where customer contact was rare and slow-paced.
- Jennifer Riggins says the promised benefit — that AI-successful people get closer to the business and customers — isn't materializing broadly, and Heidi Waterhouse adds that chat interfaces act as an intermediary that detaches teams from users.
- Jessica Rose frames the industry as the Red Queen's race: running as fast as possible just to stay in place, and Adam Ziman says his team explicitly debates "can we vs. should we" rather than assuming more output is the goal.
- Jessica Rose and Jennifer Riggins both draw a line at using AI for the craft itself: Jessica uses it to debug a bash script precisely because asking "stupid questions" is cheap, but won't use it to write, and Jennifer advises never using AI for your unique value proposition.

<sub>Transcript: transcribed from audio (qwen/qwen3.8-omni-flash). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Everything's organized in tech around doing something, achieving something, but not driving value towards the end goal, which is, let's be honest, profit. The big promise of AI was that the people that are successful with AI are going to be closer to the business and closer to the customers, but I don't think that's happening. So if it's a gold rush, who's selling the shovels? Who said it's gold? There was a lot of fool's gold in the gold rush.

[ad]

When we're thinking about progressive delivery and how it fits with the new way that we're working, what do you think we're missing? What do you think we need to be talking about more?

Kim Harrison: I think it's a boring answer, but it comes back to the business, like the customers, what do the customers want, and that can be in platform engineering or it can be with your external users. So every time, progressive delivery is very powerful. Marketing's been doing it for decades now, for a lot of it. So it's, first and foremost, it's about not breaking things and making sure you can roll back if you do. So all the security and quality stuff has to be there. But then the interesting stuff that AI should help you do is test things really quickly. But we're not hearing about that anymore. Like, have users that maybe are your canary, I feel like guinea pigs maybe is the opt-in guinea pigs more than canaries, in the situation where you are treating them like the first users. But they get to try all the weird shit and give you feedback.

Heidi Waterhouse: The consumer board capybara.

Kim Harrison: Consumer board capybara. Thank you. Yeah, just bring teams closer. That was the promise of AI, that teams would get closer to their users, but I don't think that's happening.

Heidi Waterhouse: No, I think we've really detached them because that chat interface is an intermediary. It's sort of like we're now talking through this screen all the time.

Kim Harrison: Not good.

Heidi Waterhouse: Yeah.

Kim Harrison: But that was the promise, wasn't it?

Heidi Waterhouse: I don't think the promise was ever to consumers.

Kim Harrison: Okay.

Heidi Waterhouse: I think consumers have had chatbots for a while, and the promise was actually that you would have to talk to your consumers less because somebody would intermediate that with a chatbot and you wouldn't even have to take bug reports.

Kim Harrison: Automate that.

Heidi Waterhouse: Yeah. So who was promising AI to who? You were paying attention. I was steadfastly ignoring it in, you know, twenty-three, twenty-four.

Adam Ziman: I mean, I think that the hype was that AI was going to be the thing for everyone and everything, and that still continues to be the hype, I would argue. I think that even in the early days of OpenAI, there was the hype of, oh no, we will create this glorious utopia where humans can spend their day in deep navel gazing and contemplation while the robots around us will do all of the things to meet our needs. I think that the idea that robots would take jobs was the kind of flip side of that articulation, right? I think that it was the parts that were, when brought up, were very quickly brushed under the rug, where, well, what happens to all the people who lose their jobs because of AI? Oh yeah, don't worry about them, they'll be fine. As is so often the case with the introduction of new technology. Let's be fair, this is not unique to AI. But if you want to get right down to it, I think that was the value proposition from a top-down perspective of, oh, you can have robots or computers do all the things for you, you don't need to navigate the messy middle and the difficult part of humans. I think from a bottoms-up perspective, it was, well, now you can finally get your answers faster or have your own kind of personal assistant to do all the things for you. And the idea of convenience was definitely like a huge selling point there.

Heidi Waterhouse: So what do we think AI does that isn't automation? Kim and I were talking about this. Is there anything AI does that isn't automation?

Kim Harrison: Well, if it's not automation, it's probably not AI. And if it could have been solved with automation, we probably shouldn't have used AI. Environmentally risk-worthy things like that. AI is supposed to do the work that, if you can automate something, still use automated scripts and deterministic. But if you are trying to work out a problem like finding a bug that is nuanced, a unique problem that is not something a human could do on their own easily, find a complex bug in a complex system and suggest an interesting or unique solution, that's where AI is interesting. Or even if you want it to act on that solution. Even when you're asking it to act on that solution, is that really AI or is at that point a script you are approving for automation?

Heidi Waterhouse: Yeah.

James Governor: Well, I mean, I think that this is also what I've seen consistent with what I've seen of teams that are using AI effectively with regards to building and running systems is that the expectation is that the AI is actually being used to build scripts or being used to kind of build automation in a way that is creating consistent and predictable outcomes, and as opposed to just kind of the YOLO approach of, oh well, I'm not going to worry about it, I'm just going to say, oh, figure it out and do it as a one-off and then I don't care whether or not you can do it again.

Kim Harrison: It's wild because since when did we want non-deterministic outcomes in a business, right? Like that doesn't seem to be the goal of anything. If you're experimenting, like we were talking about Spotify earlier, they run over ten thousand experiments a year, that's why everybody has these different experiences and all, and they only run it for a small group of their, like say three million users they'll run it on at a time. You can really do that if you have that many users. But that's still very controlled. They have the guardrails in place and they know what they're doing and they're trying to find out an outcome. So they're running an experiment. But with a lot of our software, we want things to be deterministic still. We are not running experiments on our entire population. Or if we are, it's the bubble we're living in right now and we're all in an experiment. And we're screwed.

Heidi Waterhouse: Yeah. One of the things that I was thinking about when Heidi and I were talking about this is there are things that we can automate and then there are people problems that still require people. And I think the last time we chatted, you actually talked about what an organization should look like, like what the internal structure should reflect if you're going to start inviting AI into workflows. But are people trying to chip away at people problems with tools that really can't solve that?

Kim Harrison: Are you saying that people would use tools over process and humans? Are you saying that people would use AI in recruitment processes for the last decade?

James Governor: So I've got a slightly different kind of angle on this that I think I'm starting to hear and see kind of personally in the kind of small startup that I'm at now. And teams that are using AI rather significantly are realizing that they are able to have successfully increasing their output. And I would say that our organization, which has about nine developers, that is probably has a equivalent output from a few years ago of a team of around forty, conservatively, just they're senior engineers, they're able to do a lot. We're starting to kind of run into the same challenges that you would have with a forty-person engineering organization with regards to tracking and kind of awareness of the scope of what we're working on. And you think about this just simply in the context of it used to be that if you had seven people or eight people in an engineering team, you could have a kind of weekly sync on what everyone was working on and it would take maybe fifteen, thirty minutes to be able to kind of go through what projects folks were working on and what needed to think about in terms of scope from an architecture or design perspective for future projects. There's no way that we can cover the amount of what everyone is working on in that kind of short weekly meeting.

Kim Harrison: Like you're saying a daily standup doesn't work?

James Governor: I mean, it's like, especially if you want people to actually have context, right? Like, I mean, it's one thing for you to just like have like a checklist of like, these are the things that I'm sending my agents off to do today, or even this week, you know, if you can conceive of what that's going to be for a week, because that's even hard. But the reality is that the scope has expanded along with this notion of output. And all of a sudden, the coordination of even a small team is becoming that much more challenging. And having people kind of even have awareness of the breadth of the system. Now, granted, there's definitely like agents that can help in that regard, right? You can interrogate a system from an agent's perspective in a way that you couldn't a few years ago. But still, it presents people challenges, right? It's the coordination effort, it's the mental effort of being able to hold that in your brain and being able to be effective. And you get back to challenges of duplication of effort, or you get back to challenges of people diverging in terms of what we talk about in the book around alignment of like, what are the priorities? All of a sudden, a lot of those challenges arise much sooner with much smaller teams than they were in the past.

Kim Harrison: We used to say that a company of about fifty was when you started to need a platform, an internal developer platform. Like fifty engineers, you lose that sense. Is that becoming reduced because of the both output, though I don't love that word, it sounds a little like human factories, and because of the agent, I hate the word teammates in that too. But would a platform help that, especially because it sounds like you're doing a lot of duplicate work for reusability, because you don't all need to create agents all day long, you could reuse other agents. Would a platform work even though you only have nine people?

James Governor: I mean, so in this particular instance, I work at XE.dev these days, and so we build a platform. And we are all using it. But that doesn't mean there aren't, because we're building a platform, a lot of the work we're doing is on how do we want to expand it, how do we want to offer new functionality, how do we want to kind of try new things. And so a lot of the developers do have their own variance or their own flavors that parts of it get merged back in, parts of it don't, parts of it go totally off the rails and get scrapped. But I think that this is the thing is that I've seen this even in organizations that aren't building platforms, where it depends, right? There's some organizations that are trying to say, hey, we're going to standardize on our agent harness, we're going to have the ability to say this is what all of, we're going to have a platform team that builds that and then the engineers can go, other developers can go and use that. But there's also people who are like, this is, engineers, it's like kids in a candy store, right? They're like, oh, well, I kind of want the experience of building my own. I read Steve Yegge's post and I want Gas Town, right? And I think that this is where I'm seeing some really interesting things happening with the way that individual engineers are choosing to kind of explain their own productivity and the tools that they need to be productive.

Kim Harrison: First of all, I would hope that in a nine-person team, people don't need to explain their productivity because there would be a level of trust that everyone trusts that people are being productive. And productivity is no longer the goal if the price of code is zero. Business value is always the real number that we've cared about, not like profit, retention, things like that. So it sounds like to me, and I'm not a tech therapist, but it sounds to me that you as a platform engineering company have the problem of having all your platform engineers that think they know what's best in a platform. But are you talking to your customers enough?

James Governor: Yeah, and I mean, I think that for us, I think it is one of the things where I feel like we're managing it quite well. And I think that we're being pretty good about, number one, talking to customers on a pretty regular basis. And this is the other part that's kind of weird with such a small team of senior developers that we've kind of chosen to align ourselves with developers that actually like feedback from customers and like talking with customers. So like every single developer on the team is having regular conversations with developers and engaging in that level, which I think helps. That said, it's still a lot for us to

Adam Ziman: able to kind of manage the scope, and it's far more challenging than I've ever experienced at such a small team because we're doing so much more.

Jessica: Is not everyone like working nine to twelve hours a day now because they can?

Adam Ziman: No, we're—

Jessica: Wasn't the theory that AI is backing off work and just working on the really important stuff?

Adam Ziman: And I think that this is something that I've noticed that I'm happy about with our org is that we are actually backing off and it is not what you hear about from a lot of organizations that are having these crazy vendors of I'm going to work with AI for fifteen hours a day, eight days a week. But I think it's still really impressive in terms of just the amount of work that is able to be done. And we're managing alignment pretty well, but it's still the pace is significantly faster than you'd expect for such a small team.

Jessica: Yeah, but I think what Jennifer is saying, and I think this is super interesting, is should we be doing that much?

Adam Ziman: I think you're right in the sense of we do have regular conversations of the difference between can we and should we. Just because you can doesn't mean you should. And I think that this is also a function of one of the challenges of being, even though we're not doing frontier model development, we are engaged in trying to build a platform that is useful for agents. And that world is changing so rapidly. So a lot of the kind of things that we're doing is trying to, making an attempt to keep up with trends and paces of the messy middle, where we don't know where things are going to land. And so a lot of it is still in the aspect of throw stuff at the wall and see what sticks. It's just the pace of that is significantly faster than it used to be.

Jessica: I keep thinking about the Red Queen's race. So this is from Alice in Wonderland, and the Red Queen grabs Alice's hand and runs and runs, and Alice is like, why are we going so fast? And the Queen says, oh, we have to run this fast just to stay where we are. And I feel like as an industry, that is very much what we're doing right now, is we have to run very fast to stay where we are. But do we, or could we be slower and more mindful? Like the messy middle that you're talking about, could we say what we're doing is building something more timeless? Do we know enough to build something timeless?

Adam Ziman: From what I've seen, I'm not convinced we know enough. And the reason that I say that is that I feel like as the models improve and as people are using them in anger, I see more and more that the primitives are changing. And the unit of—this goes back to what we talked about with Chad Fowler, right? It's the pace layering. Is that I think that there's definitely some layers that yes, we can be thoughtful and mindful of, but there are a number of layers right now that are really being disrupted. And I think that that is changing the way that we're trying to work as teams. Interesting, I'm seeing this not just from an engineering perspective, but from other roles in organizations as well. From sales to marketing, whatever your role used to be, the tools that are available to you and the way that you're able to get at the same outcomes that you wanted five, ten years ago is changing.

Jessica: But to Jennifer's point, are we sure that we want that much more outcome?

Jennifer: Yeah, our end users want more outcome. I think Jessica Rose is the first person who ever said years ago at a Monkey Gras, a decade or more ago, but I'm not aged today, and she said that the tech industry is the only industry outside of drug dealing that we talk about users. And we as the creators have now trained the AI to get us addicted to. And it could be capitalistic pace and all, there's a lot going on in there. And I don't know if it's just addiction or if it's also just fear.

Jessica: They had practice, okay? They've been practicing this with social media. They know what they're doing.

Jennifer: Yeah, and now it's the creators of the tech and everyone else too, but it may be both addiction to creation and this dopamine hit. But it could also be plain old fear because if we slow down, we're going to be cut because of stupid token maxing and other ideas.

Jessica: It's a gold rush.

Adam Ziman: So if it's a gold rush, who's selling the shovels?

Jennifer: Who said it's gold? There was a lot of fool's gold in the gold rush. Not a lot of people made money on the gold rush.

Jessica: Yeah. Hey, that's real.

Adam Ziman: And there were some people who made money on the fool's gold too.

Jessica: Yeah.

Adam Ziman: So Jennifer, what do you think teams should focus on then? If we're building platforms, what should we be thinking about?

Jennifer: The customers. I don't know what periodically meant, Adam, when you said, well, we're talking to our customers fairly periodically or fairly often. I don't know what that means.

Adam Ziman: Yeah, I mean, for us, we're talking with customers on a weekly basis. And customers multiple. But we're also a small team, right? We're a small team, kind of early-stage startup type product. So if we're doing it right, we're talking with customers regularly. And I feel like that is right now from what I've been seeing and doing, that is happening. But I think that that's definitely not all teams that are doing that. And I think that the interesting part that I've seen from a customer perspective is we are definitely at a stage where the needs of customers or what they articulate as their needs is also changing very quickly. And part of that is that they're trying to figure out the products that they're building. I think this is also very different from the world I was in a year ago working on Heroku at Salesforce, where we didn't speak to customers much at all. And the needs of the customers that we did talk to was very slow-paced. It was larger organizations that had their own cadence in terms of change that was very different.

Jennifer: They also have insanely long enterprise SaaS contracts, so there's no need to talk to customers. But it is interesting because this was the big promise of AI, was that the people that are successful with AI are going to be closer to the business and closer to the customers. And I'm not seeing it in general. It may be happening at a highly iterative, experimental startup level where you can get prototypes in front of customers faster, and that's great. But a mix of risk appetite and people don't want to talk to customers has this pushback that it's not happening, I think.

Adam Ziman: Yeah. No, and I mean, I think that this is where partly where I am where I am because the team is actually aligned with my personal belief that you don't know what you need to build unless you're actually talking to customers. But I hear you. And I definitely, being in San Francisco and having gone to some of the kind of AI meetups and conversations, I see consistent with what you're seeing by and large. This is something where there is a lot of, well, I know what needs to be built kind of mentality that—in fairness, I remember back in when I was at VMware, there was a lot of engineering mentality that shared that, where don't tell me what the customer wants, I already know.

Jennifer: Yeah, and it's never been a way for success unless you have one of those great enterprise contracts and a good lawyer. And they can't drop you.

Adam Ziman: How are you seeing the changes taking place between what is historically kind of like tech buyers, whether that's enterprise or even just like a tech or IT teams in normal businesses, non-tech-focused businesses, versus the consumer buyers or the consumer users that is kind of starting to get a little bit more muddled and mixed with some of the conversations around AI? Is that something that you've been looking at? Is that something that you have seen significant changes in, or do you feel like it's just fake news?

Jennifer: I mean, first of all, it serves all of us because everyone Googles. So everyone is interacting and becoming onboarded with Gemini because the second you ask actually a follow-up question, it opens into a new Gemini situation. And people are doing that in ChatGPT, et cetera. And people are writing less and they think they're more efficient and effective at communicating this way. So it is happening across the board. I mean, a certain age range and things like that. I'm terrified for students that are just living on this. It's terrifying. But I mean, I'm just not cool like that. I don't do that. So I just think the best thing to teach is don't use AI for your unique value proposition. I don't use it for writing.

Jessica: I had a great session yesterday where I used it to debug a bash script in my Sublime with a linter, and it was actually super useful because I didn't feel bad asking stupid questions, which I do. I do. I should be better about it. But I wouldn't use it to write because one of them is my work and one of them is my job. Getting my blog publishing, that's just my job. I don't care. I'll use AI for that. But the work of writing, I wouldn't use AI for. And I think there's a lot of people who that's reversed for.

Jennifer: How boring.

Jessica: Yeah.

Jennifer: What a generic mid-world we're heading towards, and we're okay with that.

Jessica: I remember when, what was it, DeepMind, the weird trippy visual one came out, and people were just making all sorts of very strange art with it. And I'm like, this is cool. This is not trying to fake something. This is causing glitches that tickle our brain. And I thought that was much more interesting than everything that's realistic.

Jennifer: Versus using it that—I just saw a statistic today that seventy-plus percentage of parliamentarians in Europe that are women have had deepfake porn against them, and a couple men.

Jessica: Yeah.

Jennifer: Porn for men, pat on the back. Porn for women, and Zex work is work, but it just can destroy their lives.

Jessica: Yeah. And it's so aggressive. So here's the thing that I keep coming back to in my struggles with AI is consent. And we didn't ask permission to ingest the world.

Adam Ziman: Well, it's consent and accountability.

Jessica: Yeah.

Adam Ziman: I think, which are the two ends of the kind of workstream, right? There was no consent up front, and any harm that's being done, there's no accountability currently for.

Jessica: Yeah. And I think that's an interesting problem that we are really unprepared to struggle with.

Adam Ziman: Well, I think that not only unprepared to struggle with, I think we're ill-equipped from a societal structure to be able to actually do anything about. I think we've talked about this before on the show, is that government is not set up to move at the pace that technology is moving at. And I think that the expectation or the kind of mantra, if you will, from so many of the companies that are doing harm is, well, it's not my responsibility to not do harm. It's the responsibility of the government to regulate me, and they're not doing it. And it's like, so there's this complete abdication of responsibility.

Jessica: No one said I couldn't.

Adam Ziman: Right.

Jennifer: In fact, the creators of this demon AI right now are even scared and saying, please regulate me. Which means they should self-regulate, but we're clearly not good at that.

[ad]
