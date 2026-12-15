---
{
  "id": "e646094b72b67576",
  "feed": "latent-space",
  "show": "Latent Space",
  "title": "⚡ Silicon Valley Is Reward Hacking — Jessy Huang",
  "date": "2026-12-13",
  "published": "2026-12-13T22:14:15.000Z",
  "link": "https://www.youtube.com/watch?v=c6005rsvdAg",
  "audio": "https://podcast.latent.space/audio/c6005rsvdAg.m4a",
  "duration": 1974,
  "description": "Watch the full show on YouTube: https://www.youtube.com/watch?v=c6005rsvdAg Full show notes and links",
  "transcriptSource": "transcribed from audio (qwen/qwen3.8-omni-flash)",
  "words": 6417,
  "slug": "2026-12-13-silicon-valley-is-reward-hacking-jessy-huang",
  "summary": "Jessy Huang (@goodhartproof) joins Latent Space to argue that Silicon Valley runs on Goodhart's law: founders are the policy, VCs are the reward model, and capital is the reward, so everyone learns to game the metrics. She walks through the specific tricks startups use to inflate ARR and traction, then gives a framework for engineers picking which startup to join — inflection point versus \"power vacancy\" — and closes with her three-curves model of AI (god, prod, plot) and her current work on formal verification as a reward signal.",
  "takeaways": [
    "Jessy catalogs the ARR games she has seen: annualizing a single two-week lab order, scheduling all orders into one month and multiplying by 12, signing LOIs with friendly companies, and buying GitHub stars at about six cents each.",
    "When evaluating an offer, ask how much revenue is actually hitting the bank and what the worst month looked like, rather than accepting an annualized or average number, because everyone around the company is incentive-aligned to keep playing the narrative game.",
    "Jessy's X/Y framework for choosing a startup: X is whether the company has just hit an inflection point, Y is whether there is \"power vacancy\" — an environment that lets a high-agency newcomer rise fast; the best spot is a rising wave plus empty seats.",
    "Joining too early means grinding without a wave, which Jessy says is the real source of burnout, while joining after the inflection point with no power vacancy makes you a passenger on a ride where every seat is taken.",
    "Aim to be one of the roughly ten core people, because acquirers typically buy a small core team rather than the whole org, so position matters more than the company's headline outcome.",
    "Hire missionaries early to hedge against the mercenaries that success attracts, since later hires often have strong resumes but lack business context and compensate by expanding headcount under them, per Jessy.",
    "Jessy's \"12 shots in life\" model: treat each career move as an asymmetric bet you'd be happy with on the journey alone, and take real downtime between bets — she took a six-month leave after a two-year stint and it led to her current company.",
    "Jessy's three-curve model of AI: the god curve (jackpots where you only need to win once), the prod curve (compounding errors, like Jenga, needing human steering), and the plot curve (winning an entire vertical); the gap between god and prod is why it feels like AGI exists but doesn't, and long-term value accrues to the plot curve once models commoditize."
  ],
  "topics": [
    "startups",
    "hiring",
    "career",
    "ai business models",
    "evals"
  ],
  "guests": [
    "Jessy Huang"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# ⚡ Silicon Valley Is Reward Hacking — Jessy Huang

**Latent Space** · 2026-12-13 · 33 min · [Original episode](https://www.youtube.com/watch?v=c6005rsvdAg)

## Summary

Jessy Huang (@goodhartproof) joins Latent Space to argue that Silicon Valley runs on Goodhart's law: founders are the policy, VCs are the reward model, and capital is the reward, so everyone learns to game the metrics. She walks through the specific tricks startups use to inflate ARR and traction, then gives a framework for engineers picking which startup to join — inflection point versus "power vacancy" — and closes with her three-curves model of AI (god, prod, plot) and her current work on formal verification as a reward signal.

## Takeaways

- Jessy catalogs the ARR games she has seen: annualizing a single two-week lab order, scheduling all orders into one month and multiplying by 12, signing LOIs with friendly companies, and buying GitHub stars at about six cents each.
- When evaluating an offer, ask how much revenue is actually hitting the bank and what the worst month looked like, rather than accepting an annualized or average number, because everyone around the company is incentive-aligned to keep playing the narrative game.
- Jessy's X/Y framework for choosing a startup: X is whether the company has just hit an inflection point, Y is whether there is "power vacancy" — an environment that lets a high-agency newcomer rise fast; the best spot is a rising wave plus empty seats.
- Joining too early means grinding without a wave, which Jessy says is the real source of burnout, while joining after the inflection point with no power vacancy makes you a passenger on a ride where every seat is taken.
- Aim to be one of the roughly ten core people, because acquirers typically buy a small core team rather than the whole org, so position matters more than the company's headline outcome.
- Hire missionaries early to hedge against the mercenaries that success attracts, since later hires often have strong resumes but lack business context and compensate by expanding headcount under them, per Jessy.
- Jessy's "12 shots in life" model: treat each career move as an asymmetric bet you'd be happy with on the journey alone, and take real downtime between bets — she took a six-month leave after a two-year stint and it led to her current company.
- Jessy's three-curve model of AI: the god curve (jackpots where you only need to win once), the prod curve (compounding errors, like Jenga, needing human steering), and the plot curve (winning an entire vertical); the gap between god and prod is why it feels like AGI exists but doesn't, and long-term value accrues to the plot curve once models commoditize.

<sub>Transcript: transcribed from audio (qwen/qwen3.8-omni-flash). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Host: Awesome. We're here in the remote studio with an unusual episode. Usually we have like a startup founder who is talking about their startup. Here we're just talking about just the general landscape of things. Jessy, welcome to the show.

Jessy Huang: Thank you for having me.

Host: I'm going to bring this up because this was fairly recent and I think I've seen a little bit of this, you've seen more than me. Basically, we're going to talk about how startups are playing the game as far as faking numbers, but also not quite faking. So I'm going to read this out. Okay, so you said, "You have been in tech, SaaS tech scene for a couple months now and you learn games that people play. You land a $3 million lab order in two weeks and then you multiply by 26. So you estimate 80%... $80 million as your annual recurring revenue based on a $3 million lab order. Number two is schedule all orders to be signed in same month and multiply best month by 12. That's a fun trick. And that also like technically true. Sign $5 million LOIs with friends companies and then buy GitHub stars at six cents each." So what was your background behind this? Like what prompted you to like spill all the tea?

Jessy Huang: Yeah, so, well, okay, so first of all, just to clarify, I think I actually hold no judgment against these things. I think it's kind of just a recurring game for every single cycle and I've seen this a few times already. And at the end of the day, I think there's two things going on. One is like the capital markets game, the other is like the technical innovation game. And I think because the time horizon don't actually always intersect, that like people have to play certain like multiple games at once in order to kind of like get what they need and want. But I think an interesting mental model for this is like everyone in SF is just reward hacking. Because like SF runs on Goodhart's law. My handle is also kind of like an oxymoron there, like Goodhart proof.

Host: Yeah, when did you get that handle?

Jessy Huang: Yeah, like very recently because I feel like I feel like that's like a very interesting lens to view many things that's occurring right now. Like if you think about it, like founders in SF are like the policy, VC is like the reward model, and like AI is the reward. So once you have that reward target, like people just kind of learn to game it. And but this happens all the time, like every single like hype cycle basically.

Host: I think for engineers or researchers who have never really had any concept of like what it means to be capital markets and all these things, the reason I think this is an episode that I want to highlight is that I have a lot of friends who ask me like, "Hey, is this a good startup to join?" And they have a lot of like really positive headline numbers that seem like really incredible. And so I think that's the trick. My problem is, it seems like you can only pull this trick one time in your life, right? Because then the second round or the next round that you raise, like what trick are you left to pull, right? Like the investors who went in on the previous rounds will know. So like it seems like a pretty short-term game.

Jessy Huang: I think everyone is playing this game because kind of like it's... VCs are also incentivized to do that because like one of the comments I left was like, you know, like if you view it from the capital markets lens, no matter what underlying asset you're buying into, whether it's startups versus like big corp stocks, whether it's AI versus crypto versus, you know, like marketplaces versus SaaS versus fiber, like all the way before like the dot-com bubble, like every single thing is just an asset that the only difference is the scale of that asset and over what time horizon can you flip that asset to make profit. So I think in a way VCs also encourage this game because they are incentivized to sell to the next VC who is able to quickly essentially 10x their, you know, like current valuation. So it, you know, I definitely no criticism. I think it's just, I think if people want to like figure out what companies to join, it's very important to understand the nuance of some of these hype numbers. Like for example, it's not just documents signed, but you know, how much revenue is actually coming in, hitting the bank, and you know, what's the worst month instead of just hearing like an average number. Because everyone else is around it is incent... like once they're incentive aligned, they're incentive aligned to keep playing this game. So just don't be kind of like, I guess, not like fooled, but like basically it's all game of narratives and statistics, right? It's how you tell the story. Yeah.

Host: Yeah, I wrote a article in the past about how to reverse interview. In other words, like you have an offer from a company, now it's your time to actually interview them about like why you invested, like what's interesting about the company and all these things. So I have a list of this. This is for investors. So basically I was weighing an opportunity and I talked to the company's board and investors and they were trying to sell me on why to join them. And so here's some questions you can ask about why you invested and they should have good answers for all these. Otherwise they might be a bad investor, right? Like I think we don't really have sympathy for investors if they get suckered because that's their whole job is to do due diligence and know the tricks and not be tricked, right? So if you got tricked, too bad for you, you're learning the game. But I think for engineers, it is not their job to know all these tricks. They're just there to work. But then like they get caught up in the tricks because that becomes your expected compensation is like these valuations that are not real.

Jessy Huang: Exactly, exactly. And yeah, I think the people should really figure out at what valuation they're coming in and whether that's overvalued or undervalued, whether, for example, if it's undervalued, like when is the next valuation going to come and what causes that valuation to kind of like inflate, right? Because, and also like how incentivized are your current VCs to push that deal to be even like 10x more. But I think people need to be really sensitive to valuation because one big thing I've learned in the past is that signal, mindshare, traction do not equal to PMF. Like you can have all the hype right now, but if you don't actually have unit economics that work, that would sustain real PMF over a long horizon, then ultimately you're buying into a short horizon asset that, you know, whether you're buying as a VC or as an employee, basically paying with your time. The best time to exit is like not going to be too far from when you join. Like because there's like a lot of, I think even Character AI, right? Like maybe...

Host: It's zero, right?

Jessy Huang: Yeah, it's like they have 12 million users. I get that like their core members got acquired back to I think Google a few years ago already and so they've been kind of lingering, but still like, look, look at their numbers. They have 12 million users that are using this product, but the unit economics do not work and they, you know, have to be marked to zero. Like more people use them, the less they actually... the more money that they lose and there's no one else to buy into that narrative. So they were hyped for some point, but that was basically it. I think I expect this to happen to a lot more AI companies because the unit economics are super tricky these days. It's not like the SaaS era where ARR is a given, right? Like AI companies have more of like a manufacturing business in a way. Like the cost of producing next good is like scales as there's more usage, right? So I mean, even though token costs decreases over time, but still you don't really know. No one knows. Most of it is just subsidizing with short-term VC money. So yeah.

Host: So let me go over some of these, right? Land a $3 million lab order in two weeks. Honestly, that's pretty good. I would say that that's on the top end of like an RL data environment startup, right?

Jessy Huang: Yeah, yeah. It's very helpful that the founders may have come from like a big like RL data company before to know exactly.

Host: Yeah. Well, which is usually, let's say you worked at OpenAI, you sell your OpenAI friend some kind of order. OpenAI will probably frown on that and there has to be some kind of procurement process, but it's not impossible that you, if you worked at a lab, you know exactly what the labs need. Like that's not crazy and out of the question. What is crazy, I personally have never seen this, where you take a two-week revenue thing and then you multiply by 52 weeks or like, you know, whatever, half of 52 weeks. Yeah, I've never seen this one. I hope it doesn't happen too often.

Jessy Huang: Usually is you pair a multiple of these together. It's not just like a single thing.

Host: Yeah, yeah. So that leads into your second one where you basically co-locate all the things and say like your month ARR is this, right? Like because you obviously annualize by 12. This one I've seen maybe a couple times. Then I mean, you know, it's just like obviously the moment after you do the fundraise, your ARR is going to fall down again, right? Because you pulled forward or you kept... you pulled backward all your deals. So I think that's the tricky thing, which is it seems like such a short game that like your investor will be upset with you and like why would you do that if you know you're trying to build a long-term relationship with your investor.

Jessy Huang: It's funny, a lot of people think that VCs are not first principled. They just kind of buy into FOMO. But I think that exactly explains their mentality. Their first principle is FOMO and traction.

Host: Yes. So I will co-sign that. If people are listening to Jessy and wondering like, isn't their job to be like professional investors, right? Like to actually do due diligence? No, actually a lot of investors do not. And they literally want to look good in front of their friends and their LPs. That is by far the more important thing that they are like, oh yeah, I was in this hot deal and it was marked up by Sequoia. So yeah, I will co-sign that as something I see a lot. The investors who are honest with me tell me that that is what they're doing and they know and it sucks and blah blah blah. But that's the only way they can get deals. Because if you are doing due diligence, if you're asking hard questions, guess what? The founders will go to someone else who is nicer to them. And guess who's super nice? Someone who doesn't ask any questions.

Jessy Huang: That's exactly right. Yeah. Yeah, I think at the end of the day, if you're chasing beta, your return is beta, right? So I think it's...

Host: But beta has been great. For the last four years, beta has been fantastic.

Jessy Huang: That's actually true. That's actually true. And you know, I think it is beta in a way. It just by definition means the best risk-adjusted return, right? So, and they're looking to redeploy that money now. Now that like I think a lot of the big...

Host: I mean, Cursor exiting has funded a lot of beta players to be like, yeah, I know I'm hot shit. I'm a rockstar AI investor.

Jessy Huang: Yeah, for sure. I think from an individual perspective, if you're looking to join a company, because for me, I've had the luck of being able to join a startup super early and in a year having it like take off, just become like multi-billion dollar unicorn, Andreessen Horowitz put like a few hundred thousand, a few hundred million dollars into it. I think the mental framework I have is like looking at it from an X and Y axis. Like X being like, has this startup just reached inflection point? Y-axis being like, is there power vacancy at the company? I think those, yes.

Host: Power vacancy?

Jessy Huang: Power vacancy.

Host: Please say more. Okay. Oh, ooh, ooh, ooh. Okay, okay, okay. Wait, wait. So I was going to go over, there's two points. I'm going to abandon these two, okay? So this one, I've seen before. By the way, I've seen $1 billion LOI and it's...

Jessy Huang: All the time. This happens from small to big companies. I mean, all the big players are doing that. It's like, you know, $500 billion worth of type of...

Host: No, but sometimes it's real. Sometimes it's real. You know, like don't treat it as like purely a bad thing. And then I think GitHub stars...

Jessy Huang: Yeah.

Host: Yeah, GitHub stars, there's been a few exposes about it. I feel like most investors now discount GitHub stars because you've seen enough high GitHub stars companies that don't work. So yeah. Okay, but I want to go back to this mental model that you have. You said that you have a bunch of mental models. This is a very important one actually. This is probably the single most important idea in joining a startup that is early, but you're not the founding employee, you're not a founder. This is the third most important thing you can do at a company. So explain what it is.

Jessy Huang: So first, power vacancy just means that... So before even that, right? So I think there's three types of people at a company. People who optimize for achievement, people who optimize for relationships, and people who optimize for power. And oftentimes I see most people who are in it for the right reasons optimize for the first and the second reason, like for achievement and for relationship. But ultimately, in order to have the most impact at a company, you need to have power. And often what power vacancy means is that the company encourages and welcomes any like high agency individual to be really empowered to do a lot of things within the company and quickly rise up. Like I have helped friends who sort of like joined like Series B or C companies where they start off as like the most junior person and within a year they're like the chief of staff functionally at that company. It's like 300, 400 people. So I think you want to, if you're like high agency, you have like a lot of ambition, I think finding that type of playground is super important, like where that environment sets you up for success. On the flip side is if you notice that there's already a lot of politics going on at the company, then I think it will be very, very hard. Like even if it's like a company that's going to be high growth, I think it will be very, it will be intense and dirty. So going back to the X-Y axis, right? Like I think if you, on the other hand, inflection point just means that this company is just about to hit something big and you join right before or right after it. Because if you join too early before, then you would have to grind for a while. Like gravity is pulling you down by the second, by the day. And burnout doesn't come from you working too hard. Burnout comes from you having to sort of like push for things and yet there's no wave to support you. So like if you join too early, that's before the inflection point, that's like kind of like the founder life generally. So it's like the grind. But if you join after the inflection point and yet there is no power vacancy, like there is, people have already like gotten their spot within that company, then it's very hard for you to rise up in the company. So you kind of become a passenger. It's like a great ride, but every seat has already been taken. Obviously, I think if you're agentic enough, then you can always find your seat. But the best intersection is like there's a lot of wave lifting you and there's some welcoming atmosphere and sort of empty seats that you could actually climb and gravitate and like basically if you can show you're capable, you're able to be like a top five team member of the company. Which is also super important because a lot of the exit games that people can play now is to be acquired, but a lot of the companies are not willing to acquire an entire huge team. So what they do is they end up...

Acquiring the most core like ten people. So you want to be a part of that. Yeah, so regardless, I think it's like, if you, whatever the exit thing is, you want to be in that spot.

Host: And so for most people, they're also not used to this thinking about power this way. I wrote another essay four years ago talking about the sort of three-ladder class system. Either you're chasing money, you're chasing respect, or you're chasing power. So I think it's like, doesn't map exactly one-to-one with your thing, but the people that do understand the hierarchy well actually chase power. And I think that's something that I've encountered maybe three times in my career, and I've seen people who, maybe, I don't know if it's intentional, maybe they're just instinctive, maybe they have good advisors, whatever, but you can see them when they go for power that they really know how to leverage it. This is not like a cynical thing. Like, you get the power, you need to produce value with the power. But I think that people who see their jobs as power play, as opposed to, I was given a job, here's my job description, I do the job description, and then I go home, that's the difference between someone who does super well at a startup versus a normal startup employee.

Jessy Huang: Yeah, yeah. On the contrary, ideally you don't join a company where someone already comes in with that mentality of like, I'm going to play power games.

Host: I think it's okay. Yeah. So I've seen multiple people, they just recognize each other and then they're like, okay, you're doing that, I'm doing this, we will work together, together we'll make this company incredible, right?

Jessy Huang: As long as the company is positively growing, like the pie is big. As long as that person's mind is in it to create the pie bigger instead of trying to split the existing pie. Because power can very much so be a zero-sum game if the pie isn't growing and the other people don't have the intention to grow the pie. So yeah.

Host: Yeah. The other thing I want to double check with you, this used to be true pre-AI, I'm not sure if it's so true anymore. Power is a lot of, mostly due to hiring and recruiting. So the idea is that you are the first non-technical hire at a technical company, and then you hire everyone underneath you, therefore you become COO, right? Or chief of staff, right? So that's a very common pattern for a first non-technical hire, which is like, yeah, you are the chief business officer, COO, or president to the technical people that are all the founders and the engineers and researchers. And good job, you turn them into a real business, because obviously a real company needs all these things. But that's an example. I've seen this for head of product and I've seen this for head of sales as well. So I think that a lot of times, basically, if you land and the founders don't know about this power dynamic, and you basically hire everyone important, so you land, you basically hire everyone in the company that all reports to you because you hired them, then you're unfireable. You're basically a pseudo co-founder of a company because you built out the company. So that is like, again, this is not cynical, this is like, you did the job, that's like good. But a lot of people don't understand that you can do this at a startup.

Jessy Huang: Yeah, yeah, exactly, exactly. I think if this person, as long as they're in it for the right reasons, that is just like what it means to end. Hopefully it's a good end. Yeah.

Host: I think one thing I'm not sure about is whether or not hiring a lot of people is still considered to be a status symbol. As far as I can tell, yes.

Jessy Huang: I think it is. I think it's just ingrained in humans. People, no matter how AI is advanced, people are still very, there's a lot of tribalism.

Host: I think, and now this is a little bit for founder advice. When you have somebody like that in your company and they start hiring a shit ton of people, you need to watch them, right? Like if they are not aligned to you, they will create a company and kick you out. They will kick you out.

Jessy Huang: Yeah, yeah, yeah.

Host: They have the power to kick you out.

Jessy Huang: I think it goes back to alignment. Yeah, like alignment is not just an AI problem. I mean, AI is very much so just like humans, right? So it's just intelligence. Yeah, yeah.

Host: So any other, okay, so I mean, I think that was mostly what I had to say about the power hierarchy stuff. I don't know if you have other mental framers that are in this neighborhood.

Jessy Huang: I think ultimately it's best for the company and for if you're trying to hire other people is to get missionaries, as many missionaries that believe in the vision. Because once you're successful, you'll end up attracting a lot of mercenaries. And so you want to make sure that the company is set up for success in the beginning with enough missionaries to kind of like hedge against the mercenaries and put power in the missionaries' hands. Yeah. Because one interesting thing that will happen is if you end up, like all the mercenaries that get attracted into it, they will act like they're missionary and they will have very good backgrounds and resume to back the justification for them to be a part of this company. But I think talent is very hard to scale. So a lot of the people who end up joining later on, they may have good backgrounds, but they may not actually understand the context of the business. And so there will be certain type of insecurities in some of the people. And once you have insecurity as a person, one thing you gravitate towards is trying to expand your force and like who works under you and all that stuff. So I think just watching out for that. Because on one hand you want like professional managers with very good background, on the other hand, it could cause a lot of cultural clash and problems if you don't balance the powers of like missionary versus mercenary correctly. Yeah.

Host: I would say that I feel like I still, in order to have missionaries as employees, you need a missionary founder. I don't meet a lot of missionary founders.

Jessy Huang: Yeah, it's very unfortunate. I think it's especially when something gets really overhyped, right?

Host: So like it's very hard or stressful when there's no missionary founder. Like how can you have missionary employee? Which also happens by the way, and then the employees get very burnt out. What are your favorite responses to your tweet? Because I'm sure you read a lot, I didn't read everything, but I'm just kind of curious if there's anything you want to highlight or any additions to people that you may not have considered.

Jessy Huang: Well, it's funny, the tweets that I'm actually proud of, no one reads them. No one engages. And it's like the posts that everyone else like engaged with.

Host: Yeah, because you're like spilling tea, right? Like people want to spill tea. But okay, I don't mind going through some of your greatest hits because I think you had some like really good ideas here. If you want to do like 12 shots in life or anything like that, I'll take.

Jessy Huang: Well, I guess like 12 shots in life is also a very useful mental model if you want to, if you're also like looking for your next thing. Because for me, yeah, I really like this specific graphic. You have everything you need already. I think this is basically the biggest lesson learned from this specific graphic. It's like someone traded from one paperclip to a house. This is like a 20-plus, 20-year-old story. I think it's like this Canadian boy who did this. But I think this is very much so representing like humans in their life journey as well. Like ultimately you'll achieve very big things, but you are enough. Like you have everything you need right now, like to get to the next stage and the next stage and the next stage. And the other thing about this post is that I never treat things as like, oh, I'm going to find a job. But rather I always try to make asymmetric bets. Like I make sure that every single leap of faith I take is doing a bet that's worth a shot. Like because, like I would never work at any company for the sake of working. Because it's just a waste of life. I mean, like if you could take big bets early and you don't need all 12 of them to be right, you just need one to be big, then I think you can really do something great. And on the converse, like basically the trick of doing this is that you have to make sure every bet you're happy with, with the journey, not the result. If you're super happy with the journey itself, then regardless of the result, you're going to have a like maximize your chance of winning. Because at the end of the day it's all about luck, but constructing that environment for luck is very important. Hence you want to do things that you really enjoy. Because if you do more of that, then you're more lucky. I think by statistics. Yeah, I think it's okay to have a lot of like downtime as well, like to take breaks in between bets. Because my last bet, right, like I took for two years and I was super burnt out after two years. I had to take a six-month leave. But that's what propelled me to discovering what I'm doing now. And I'm like super confident that it will be like, or like I think there's a high chance of likelihood that this one will be successful too. Yeah, just now rambling ideas.

Host: It's good. So for people who want to learn more, you wrote about like good shots versus bad shots. I generally tend to agree. I think it's just people have to educate themselves what asymmetric upside looks like, what being forced or desperate looks like. People don't necessarily know until they've seen a lot of situations. I've personally done a related article called How to Create Luck, where I sort of develop people's idea of what it means to be lucky. When you see someone was lucky or not lucky, you can sort of develop that mental model into having more agency and having more individual specificity about your luck versus general luck. And I think the part that you mentioned about 天地人, where it's like you got to be in the right place, right location, that is the element of strategy that most conceptions of luck are not thinking about. And I always emphasize strategy in my writing. And if people want to know, they can look at my book about that. But a lot of people, especially engineers and researchers, have never really been considered about this.

Jessy Huang: Yeah, for sure. I think there's definitely patterns to luck. There's definitely like what I call a GTO strategy to finding the best, highest.

Host: Game theory optimal, yeah.

Jessy Huang: Yeah.

Host: I think sometimes when you use this kind of terminology, it can feel a little bit alienating because obviously it is not a perfect information game. Well, poker is not a perfect information game, but like it's like unbounded uncertainty, right? Like poker has bounded uncertainty and real life has unbounded uncertainty. And you literally don't even know the range or like you're being fed active misinformation. So like yeah, it's a bit hard to tell. Like it's hard to good heart poker. I guess you can like fake or bluff or whatever, but.

Jessy Huang: You definitely can. I think there's experiment where you use AI and like basically you construct the best GTO strategy and you win. Like not every single time, but definitely over a time horizon. I think it's the same. Like you don't have to win every bet, every shot, but you're creating the best chance of success over a time horizon. And even if you don't end up being successful at the end, as long as you again enjoy the journey, that's like really the only thing to me that matters.

Host: My version of it is that you have a single player game where even if you were single player and you only benefited you, like you still win. But then there's the option for multiplayer games as well.

Jessy Huang: Yeah.

Host: Okay, so there's a lot of that. I guess like it's a good time to sort of wrap up and learn more about you. What is this bet you're making and how can people find you? Where should people learn more about you?

Jessy Huang: Yeah, so feel free to like check out my Twitter, goodhartproof. You're also welcome to DM me if you have any like career choice questions. Because I think I've kind of like went through a lot of this myself and also helped my friends as well. But these days I am working on, I can talk about the broad sort of like mental model for the problem space, but I think, and like where we're at there. But basically I think there's three curves of AI. One is the god curve, two is the prod curve, like production curve, and three is like the plot curve, like winning an entire vertical, not just building it.

Host: The third one is what? The plot curve?

Jessy Huang: I haven't thought about a good name, but plot, like plotting, like.

Host: Plot, plot, plot. I see, I see, I see, I see.

Jessy Huang: Yes, yes, yes.

Host: I see, god, prod, plot. Got it, got it, got it.

Jessy Huang: Yes, yes, exactly. So.

Host: It's kind of nice, but it only makes sense when you write it down.

Jessy Huang: Yeah, yeah, yeah, exactly. I want to write it down a bit more.

Host: There's a voice recognition startup called Plot, like P-L-O-T, but I was.

Jessy Huang: That one. Yeah, yeah, I think I know the founders there.

Host: Yeah, so I call it agent labs, right? I call it, if you want to be domain specific and you're not, you're basically building harnesses for models but you're not training the models. But Harvey does one in law, OpenEvidence does one in medicine, like these kinds of like very classic, Sierra does one in support. Like these are all like very classic examples. Obviously Cognition with coding. Yeah, you can do that. It's not plotting. Like these guys are also like decacorn, like rocket ship companies. They're just not labs. Like labs is very different.

Jessy Huang: I think the, in terms of PMF, like if you put it in a long horizon axis where PMF will happen probably the most in the plot curve. Because, so what do they even mean, right? So god curve is like AI is really good at hitting jackpots where you try a thousand times, you only have to win once and you can make headlines and you're creating god. Prod is like AI is doing Jenga, right? Like wood bricks, like if you have compounding errors and you degrade, then you constantly have to come back as a human to steer the agents. AI is not very good at that right now. Like there's so many false positives, false negatives, intent drift, state drift that's caused by like using a lot of AI, like having a lot of AI over a long horizon period of time. So I think prod curve is, the gap between god curve and prod curve is why it feels like there's AGI but yet there's no AGI. And then the long-term value comes from if you're able to like, yeah, take over entire industry. Because I think in the long horizon, the models will be commoditized, right? They will just be part of infrastructure. So like in order to actually make a lot of money, like be very positive revenue, I think the third curve matters. But I think there is a bottleneck that's stopping the third curve to happen, and that's because the second curve still hasn't happened yet. Or there's still a big gap. So going back to what we're doing, you're basically doing the, yeah, and I think some of the inspiration is from Jeff and Typesafe.

Host: Yeah, so we did the first Typesafe podcast and yeah, literally prod not god. So now you've added the third one, which is plot.

Jessy Huang: Yes, yes, yes. So I think there will be a lot of these. I see Jeff and frontier models and also world models generally as like horizontal models.

Jessy Huang: Introduce new intelligence and new output modalities. But if you can apply it to a certain vertical and capture that entire vertical with multi-intelligence embedded, I think that will be the biggest long-term profitability. But yeah, I'm working on the product. Basically we're doing a lot of formal verification to verify software correctness and use that as also a very good reward signal for improving AI performance is basically where I'm at. Yeah.

Host: Awesome. Well, I think you have a lot of expertise in Silicon Valley that will at least help you make asymmetric upside bets.

Jessy Huang: I think there's really trends and patterns you can tell after being big tech trained. Yeah.

Host: Yeah, and clearly your finance training, I also try to introduce my audience to the mental models they can take from finance because yeah, I mean they should care about the finances.

Jessy Huang: But it's two curves intersecting, right? It's both tech and finance because you need tech as leverage but also capital to fund that also as leverage and to sustain the tech.

Host: Cool. Thank you so much for taking the time. Thanks for sharing. I hope you spill more tea. I have a lot of things I cannot say sometimes because I personally know the company or if I say it then people know exactly where I got it from.

Jessy Huang: I never name names.

Host: Yeah.

Jessy Huang: And I think it's not to accuse of anyone. I think it's just a type of reward hacking.

Host: Yeah, yeah. No, but I want to direct people, humans, money, all this towards things that are real and that will last. And so if we can minimize the reward hacking a little bit, hopefully they will look for real rewards. And they do exist. They are real companies that are rocket ships that look like reward hacks but they're not. They're just very, very good. So there's that. Yeah. I'll throw in one more which is also not super reward hack, which is kind of the double fundraise. This is very common but where the round will be done, but then there will be a second tranche for friends and family that will be sort of 50% cheaper and then you announce the round separately so that it looks like the company is doubling valuation in six months. Again, pretty common but at the same time those are real valuations and I think that it's just about access and people are basically just maximizing their access. And in the grand scheme of things, doesn't really matter as much as the stuff that you mentioned which is actual fraud. Pretty much I would consider two week revenue into 52 week revenue, that is fraud. But different people disagree.

Jessy Huang: Yeah, I think it's all accounting and storytelling. But yeah, I think it's good that people can understand the nuance of these numbers and don't get conflated.

Host: Yeah, yeah. Okay Jessy, thank you so much.

Jessy Huang: Thank you so much.
