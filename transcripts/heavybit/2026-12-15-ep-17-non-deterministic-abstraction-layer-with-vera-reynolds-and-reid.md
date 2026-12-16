---
{
  "id": "96509fe159c5ccdd",
  "feed": "heavybit",
  "show": "Heavybit Podcasts",
  "title": "Ep. #17, Non-Deterministic Abstraction Layer with Vera Reynolds and Reid Savage",
  "date": "2026-12-15",
  "published": "2026-12-15T08:10:00.000Z",
  "link": "https://www.heavybit.com/library/podcasts/third-loop/ep-17-non-deterministic-abstraction-layer-with-vera-reynolds-and-reid-savage",
  "audio": "https://media.blubrry.com/heavybit/d3aeja1uqhkije.cloudfront.net/podcasts/third-loop/20261029-third-loop-017.mp3",
  "duration": 2679,
  "description": "On episode 17 of Third Loop, the Progressive Delivery team joins Vera Reynolds and Reid Savage of Honeycomb to discuss the evolving relationship between AI, observability, and software delivery. They explore how Honeycomb uses its own tools to measure feature adoption, why trust in AI varies across engineering teams, and how pace layers can help organizations move faster without putting their most critical systems at risk. The post appeared first on Heavybit .",
  "transcriptSource": "publisher (episode page)",
  "transcriptUrl": "https://www.heavybit.com/library/podcasts/third-loop/ep-17-non-deterministic-abstraction-layer-with-vera-reynolds-and-reid-savage",
  "words": 7647,
  "slug": "2026-12-15-ep-17-non-deterministic-abstraction-layer-with-vera-reynolds-and-reid",
  "summary": "In this Third Loop episode, Vera Reynolds and Reid Savage of Honeycomb discuss how Honeycomb uses its own observability tools, AI coding agents, SLOs, feature flags, and pace layers to balance fast iteration with reliability. Hosts Adam Zimman, Heidi Waterhouse, and Kim Harrison probe adoption measurement, trust in AI across teams, and onboarding and learning concerns.",
  "takeaways": [
    "Run three US environments as an Ouroboros—prod monitored by dogfood, dogfood by kibble, and kibble by prod—with releases moving dogfood → kibble → production, as Reid Savage described at Honeycomb.",
    "Treat SLOs as a conversation tool and reset them when reliability expectations change; Reid Savage said if you constantly reset them, the metric may not deserve to be an SLO.",
    "Use Honeycomb’s MCP with Claude for incident threads and reserve Canvas for slower investigations, per Reid Savage’s description of Honeycomb SRE practice.",
    "Set alerts for positive adoption signals such as first use or critical mass, and remove features that miss adoption targets; Vera Reynolds said this prevents indefinite product bloat.",
    "Prefer curated feature-flag rollouts to early adopters over automated percentage rollouts or automatic kill switches, and rely on fast feedback loops so teams can flip flags back, per Vera Reynolds and Reid Savage.",
    "Add a PR-template question asking how expected Honeycomb data will change after deploy so engineers define before/after queries and compare telemetry, as Vera Reynolds described.",
    "Apply pace layers by keeping critical storage/platform changes slow and cautious while letting peripheral surfaces like Canvas iterate quickly, as Reid Savage and Vera Reynolds discussed.",
    "Mark AI-generated, robot-oriented documentation below a 'sparkle AI' header and keep a concise human-written or edited description above it, per Vera Reynolds’s team convention."
  ],
  "topics": [
    "ai agents",
    "observability",
    "sre",
    "platform engineering",
    "progressive delivery"
  ],
  "guests": [
    "Vera Reynolds",
    "Reid Savage"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Ep. #17, Non-Deterministic Abstraction Layer with Vera Reynolds and Reid Savage

**Heavybit Podcasts** · 2026-12-15 · 45 min · [Original episode](https://www.heavybit.com/library/podcasts/third-loop/ep-17-non-deterministic-abstraction-layer-with-vera-reynolds-and-reid-savage)

## Summary

In this Third Loop episode, Vera Reynolds and Reid Savage of Honeycomb discuss how Honeycomb uses its own observability tools, AI coding agents, SLOs, feature flags, and pace layers to balance fast iteration with reliability. Hosts Adam Zimman, Heidi Waterhouse, and Kim Harrison probe adoption measurement, trust in AI across teams, and onboarding and learning concerns.

## Takeaways

- Run three US environments as an Ouroboros—prod monitored by dogfood, dogfood by kibble, and kibble by prod—with releases moving dogfood → kibble → production, as Reid Savage described at Honeycomb.
- Treat SLOs as a conversation tool and reset them when reliability expectations change; Reid Savage said if you constantly reset them, the metric may not deserve to be an SLO.
- Use Honeycomb’s MCP with Claude for incident threads and reserve Canvas for slower investigations, per Reid Savage’s description of Honeycomb SRE practice.
- Set alerts for positive adoption signals such as first use or critical mass, and remove features that miss adoption targets; Vera Reynolds said this prevents indefinite product bloat.
- Prefer curated feature-flag rollouts to early adopters over automated percentage rollouts or automatic kill switches, and rely on fast feedback loops so teams can flip flags back, per Vera Reynolds and Reid Savage.
- Add a PR-template question asking how expected Honeycomb data will change after deploy so engineers define before/after queries and compare telemetry, as Vera Reynolds described.
- Apply pace layers by keeping critical storage/platform changes slow and cautious while letting peripheral surfaces like Canvas iterate quickly, as Reid Savage and Vera Reynolds discussed.
- Mark AI-generated, robot-oriented documentation below a 'sparkle AI' header and keep a concise human-written or edited description above it, per Vera Reynolds’s team convention.

<sub>Transcript: publisher (episode page). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Adam Zimman: All right, Vera, Reid, we'd love to have each of you introduce yourselves and just share with us a little bit about what it is that you do.

Reid Savage: Sure. My name is Reid. I manage the team that Vera is on, which is Honeycomb Private Cloud, also known as team tenant or "10 ants" internally.

And I'm also the manager of site reliability engineering. Hopefully I'll be going back down to one team. We're looking for a current EM for the tenant team, because it is showing a lot of promising growth.

But yeah, I've been at Honeycomb for four and a half years. I've mostly been in the platform space for a long time, and before that I've done graphic design, and I worked for a director for a while. I've done a bunch of random stuff over the years, but currently I'm in the SRE platform side of things.

Vera Reynolds: And I'm Vera. I'm an engineer on the tenant team, as Reid mentioned. The tenant team builds our private cloud offering. So that's an instance of Honeycomb that typically our team runs in a customer AWS account.

And I've been at Honeycomb for, I think, coming up on six years. Time is kind of fake, so it's hard to remember.

But I've done a lot of different things through my career. And even at Honeycomb, I've been on our OpenTelemetry team in the beginning and then our product engineering team. And now more of this kind of platform space. And it's been a lot of fun.

Adam Zimman: Awesome. Thank you so much for joining us today.

Adam Zimman: Here on the Third Loop, we love to talk about how people are building software and thinking about things as it relates to user adoption and how we can make software better for the humans that are trying to accomplish things. And so we'd love to hear from you about your experiences at Honeycomb and how you were paying attention to how users use your product and what that means to you.

Reid Savage: For me, what just jumped to mind was on the SRE team, a lot of people outside of Honeycomb wonder how does SRE at Honeycomb work. And I think in some ways it's very similar to how other companies work, and in some ways it's very much not, because I think having built Honeycomb, we are all in on Honeycomb internally.

And we did have a couple vendors that stuck around for a longer time, just because when you're starting a company and you haven't yet built the products, you do need something to monitor and make sure your product works. But most of those have faded away.

And the way that Honeycomb uses Honeycomb internally is kind of interesting. In the US, we have three environments that all monitor each other in, we call it an Ouroboros of data: prod is monitored by dogfood, dogfood is monitored by kibble, kibble is monitored by prod.

And so which of those is staging? Probably dogfood. That's where releases go first, and then they go to kibble, and then they go to production.

But also, I would say that our kibbles are our least cared for environments. So then if you're testing a really destructive change potentially, or you just want an environment that you could blow up, you might do it on kibble.

And then that'll be fine. If kibble goes down, that's okay. Dogfood is, I guess, closest to the staging environment.

But yeah, I think people are very interested to see how SRE uses Honeycomb internally. And I think we should do a lot more DevRel than we do, because I think there's a lot of interesting ways that we use Honeycomb that aren't necessarily public, I guess. Or we don't talk about it, not out of it being a secret, just because we're busy making sure that Honeycomb stays up.

Adam Zimman: Is there one that is hanging in the back of your mind that is a good example you wish more people knew about?

Reid Savage: I think it's maybe the ways we treat SLOs. We reset SLOs all the time. And that's probably more of an organizational decision than it is a technical one.

It's just, are you having the right conversations? Does everybody kind of agree what the right level of reliability for your services? And if you want to reset that, that's great. If you're constantly resetting your SLOs, whatever, it doesn't matter, then maybe that shouldn't be an SLO.

But mostly it's a tool for conversations. And I know that not all companies can operate that way or necessarily should operate it that way, but it seems to work for us.

I'd also say we're very heavy users of our MCP. I think Canvas is really great for certain things and MCP is really great for certain things. I think when it comes to incidents, our SREs are very into spinning up a thread with Claude and letting it do its thing with the MCP. And then Canvas is more for slower investigations.

I actually don't know how that maps to how our customers use it, because Canvas is quite cool. To be honest, I haven't used the products the same way since I became a manager. I haven't really touched on it that much for the last two or three years.

I'm curious, what was your experience like on Signals? Signals was the team that handled our SLO products and Triggers products. But I'm curious, what was your relationship to triggers and SLOs at the time?

Vera Reynolds: I think as you were talking, I was definitely thinking back to that experience, because on our current team, it's a little bit of a different relationship because we have a much smaller pool of customers we're thinking about, so we can be very hands-on.

But thinking back to being on a more... I'm going to keep using product engineering as a catch-all term. That's not what we use anymore. But being on a team that's serving a multitude of users, you can't really pay attention to each individual one.

And in the same way how as a platform engineer, you don't really want to constantly watch dashboards and wait for them to spike. You want to be alerted when something's wrong. I think we actually extended that idea to being alerted when something's right. If we're rolling out a feature and we want to know when someone uses it for the first time or a critical mass of people start using it, we could set up an alert for that.

And that was always really compelling to me. And so for adding a new feature to triggers, for example, we weren't sure when people start using it, because you can talk to many people and they'll tell you they want it. You can do all the right things. And then it just goes by the wayside.

And I would say we were actually pretty good at both following up on that and reviewing how things went after a release. So we would use OKRs and all other three-letter acronyms just to close the loop. And we've taken things out of prod that didn't get the adoption of the results that we wanted. And I think that's the real key, because otherwise it's just bloating indefinitely.

Adam Zimman: Have you done anything where you've actually hooked up those types of metrics to any type of either automated acceleration of rollout or rollback, because people were either upset or people were really loving it? Have you looked at doing things in a more automated fashion to be able to watch that for you at scale?

Vera Reynolds: Not to my knowledge. And to be honest, I don't believe that we've done a lot of even percentage rollouts. We've definitely done some of it, but we're typically a bit more hands-on with turning feature flags on, and more often than not we will identify a subset of users that are early adopters that we can get a lot of early feedback from, and we will flag

them in. So it's more curated and less automated. But yeah, I'm curious, do we have anything, a switch flag that's like, "Oh no, this user error rate is absolutely out of whack. We need to turn something off"?

Heidi Waterhouse: Like a kill switch?

Vera Reynolds: Yes.

Reid Savage: I don't think we have to mention any automatic kill switches because I think the way people use feature flags is very different per team. I think there probably could be a version of the world where we do that. That sounds great. But right now we just try to build the feedback loop so that those teams find out very quickly if that becomes an issue and they can flip the flag back. But I could see that making a lot of sense.

Right now, we do have what would externally be called a DevX team now, and they would probably be very interested in that, but they're much more focused on AI enablement and unifying on tools and developer experience before feature flagging.

Adam Zimman: And to that extent, what tools are the current things that you all are looking at, finding that are providing you with a fresh perspective or a fresh benefit?

Vera Reynolds: Sorry, just to confirm, you're talking about internal developer experience, or?

Adam Zimman: Yeah, Reid mentioned that, more looking at new tools and things for being able to build and control. And so I was just wondering if there's anything that has been game changer for you in the recent months.

Reid Savage: One of the ones that spurred the most conversations and I think is a very interesting one is Amp, because I think with previous generations of tools we use, you see the code, the code is there, you can go into the code and you can edit it. But with Amp it's really just multiplayer LLM sessions, which some people are like, "Wow, this is great." And some people are like, "This is great, and also I don't know what my job is anymore."

Personally, I like it, sort of. I'd been on the vibe coding bandwagon for a little while.

I loved not having to manually create S3 bucket policies in Terraform. That was something I had learned to do, I don't know how long ago now, 10 years ago. And now I'm kind of over it. So the fact that LLMs could do that is great.

It's nice if we can roll it back. That's good. But not all changes are 100% reversible. Sometimes you need to roll forward or it doesn't make sense to roll back or it involves a migration and then the database is a little bit different.

So I don't know. I don't know if there you have any alternate perspectives on stuff like Amp.

Vera Reynolds: I don't think it's alternate. I think I'm definitely on the same wagon as you. But I will say that I find that the kind of loop we're able to have with observability is really important in that whole situation because even before AI,

years ago, we had a PR template that had a section in it about, how do you expect data in Honeycomb to change after this deploys. Just to get people to think about, what do you want to see. Maybe you can even have a query now and you can look back and compare. And now AI can do that for you.

And in a certain environment, for me and my team, I have a personal cluster that I spin up every week that I can destroy to my heart's content, right? Because it's just for me a sandbox. And I can just set a loop to go ham on it and just keep checking telemetry, keep checking the cluster state.

I haven't gone so far as to let it destroy things, but the more guardrails and information we can give an agent, the more we can be hands off. And I found that to be probably one of the biggest game changers in my personal professional life.

Heidi Waterhouse: I want to back up a little bit. Reid, I think as a manager, it's an interesting question. A lot of people are sort of having a crisis of faith in their skills and context and what they understand.

How do you think people are going to sort that out? Are they going to leave the industry or have nervous breakdowns? Or what do you do about that?

Reid Savage: All of the above. I do know some people that are, I would say, moderately serious about leaving the industry.

And I get it. Because the thing that's incentivized isn't anymore those—maybe not 12-hour days, I'm not advocating anyone do 12-hour days—but when you get really sucked into a programming problem and you're just locked in and you forget to eat and it's just, what's that called? Flow state. You're in a flow state with the code and that kind of doesn't really exist anymore.

I don't think that everybody needs to be working on, or that the industry is necessarily incentivizing everyone to work on, 10 things at once. I think there is a lot of momentum in that direction. I don't think that necessarily needs to be how it is, but I could see maybe hobby coding will become much more popular again.

Just like how there's woodworkers and there's carpenters. Like carpenters are in there. They're just gonna use whatever tool to get your floor back to the state where you can walk on it. And woodworkers are like, I'm going to spend time crafting a chair.

And people care about well-crafted chairs. They like them, but are they going to be building most houses using chisels? Probably not.

Thankfully, nobody at Honeycomb, as far as I know, has had a nervous breakdown, but I think what we're doing is having a lot of spicy internal conversations about what is the role of software engineers. Honeycomb hasn't pivoted to, well, we don't need software engineers anymore. We definitely appreciate that, at the end of the day, it's humans that are doing the work.

I would say my job has actually not changed very much, other than having something to shoot ideas against that I need to edit heavily. But I probably didn't really answer your question, but I guess "I don't know," but with a twinge of, I know some people are going to leave the industry, and also it makes sense. And also it's a little bit sad, right?

Pour one out for spending a lot of time deeply understanding a lot of the code when it comes to especially that kind of SaaS products. I think there are industries for which that will not go away for, though.

Heidi Waterhouse: The related question is, how do we onboard juniors into this world? Because we've removed a lot of the stepping stones.

Reid Savage: Good question. It is kind of like another step in technology. And in some ways, we're going to have to let that go, that the kind of hazing ritual of learning how to do really deep work with C++ is not really going to hit the same, not really going to be necessary. But at the same time, that's going to require a lot better platform engineering, honestly.

If a new developer come in and say, I want this change to happen, and that change happens, they need to have a really great mechanism, since they aren't going to understand what it does, to roll it back, to understand how that affected production in a way that doesn't involve, say, maybe seven years ago, if you were using Honeycomb, crafting a very custom query where you know exactly where the data is, you'll understand the schema. We're generally moving away from that world.

Adam Zimman: Do you think that we're moving more towards a world where, instead of having to know that stuff, you can just ask the robots?

Reid Savage: Depends on how spicy we want to get.

Heidi Waterhouse: We love spicy.

Adam Zimman: You can totally, ghost pepper, go for it.

Reid Savage: I think from what I'm currently seeing from the robots, they're not accurate enough for me to say that that's true. Still, I love LLMs for, hey, write me this thing. And the thing is absolutely horrible. And then I completely rewrite it. But it gets over the blank page problem for me, which I love.

But the level of hallucination that I still see and the level of inaccuracies and the fact that, if it trains on LLM output, it gets like a degrade significantly, it makes me very worried about the limits. And I honestly don't know what will happen, if we'll just be asking the robots in, say, five years.

I actually do think my spicy take maybe is that people should still learn how to code. You cannot avoid that. You should still do that. And then you should move on.

And I think if we're going to treat it like a trade, maybe you go through school, you learn how to do it the hard way, then you move on and then you just ask the robots. Maybe that's the future we'll be in.

I'm curious if Vera has a take on this though, because I'm less in the code. When I'm coding, I'm mostly just like, oh, this thing has been annoying my team. I'm just going to go do a little solution and then I'll step back out, and I don't really do much coding anymore.

Vera Reynolds: I think Heidi's question about how do you learn this new world is really interesting. Definitely think about that. And I had seen an engineer at Honeycomb who was on the junior side at one point, I think that was a year ago now, they decided to stop using AI for code generation because they felt that they weren't learning. They were just producing stuff that they didn't understand, which I think is a really interesting and valid approach, right? Where you're like, I got to slow down and I got to do this by hand.

And I find it even for me, I'd never fully comprehended everything I was writing. If anyone says that they do, they're lying, right? To the extent of, I understand every single layer of every—right? There's always been abstractions.

And we're producing things at a much higher pace. So there's just more stuff and it's harder to understand. And so I find that for me, what works is, while I don't get the flow state anymore, because I'm usually working on three or four parallel tracks at the same time, I use that downtime to read a CS book.

Because I have to find those moments to slow down and understand something. And I'm not going to understand everything, but I'm picking the areas that I want to go deep on as anchors to help me have that sense of, this seems a little off, right?

Because are we ever going to 100% be able to trust AI output? I'm 50-50, to be honest, because I think to me, ultimately, it's a predictive engine. It's never going to be 100% right without deterministic tests around it.

Adam Zimman: Quick question on that. Is human code ever 100% right?

Vera Reynolds: Touché, yeah. Right, but we were only able to write so much of it in a given amount of time.

Adam Zimman: "Yes, and," right? I've worked for both small startups that are just working on MVP all the way to extraordinarily large corporations that have decades of technical debt and spaghetti code, and it's amazing how fast that crappy code piles up.

Reid Savage: There's probably also something interesting about being in a company like Honeycomb that was in that transition period. Everything at Honeycomb was handwritten. And then, around two years ago, that started shifting. And now we're trying to shift into this world where there's a ton of people still around who have a hand in it.

And now we're shifting into a world where maybe most of the code hasn't been touched by a human. And then it's probably fundamentally different from something that started, say, this year, and they've never read the code at all. Nobody has read it. It's an interesting transition.

Adam Zimman: Absolutely. I guess it comes back to, what does this mean for users? I think one of the things that is really interesting about where Honeycomb sits, and also I think partly because of the founders, there's always been this pervasive perspective at the company of users matter. And the whole point of Honeycomb as a product, from my perspective, has always been the reason you use Honeycomb is because you care about your users and thinking about users as singular individuals and how do you actually ensure that their experience is positive with the software that they're using.

So what does this mean when we have the ability to generate so much more code and so much more optionality? Have you all talked at all about—it sounds like you work with a small group of customers. Does this notion of personalization or the idea of a unique experience come into your conversations? Are there times where you want to do almost bespoke development because you have the capacity to?

Vera Reynolds: That's definitely a double-edged sword that we've talked about even before we had a customer. We actually set out not wanting to do bespoke development per customer just for our own long-term health because we just knew that wasn't going to be sustainable even with optimistic AI evolution long-term.

But I do find that even on the other side of the house where we're building for the larger masses of customers, we're not trying to bombard them with changes every day because that's been discourse both at Honeycomb and outside of it that now that we can generate all this code, how are users going to feel when they get an update every day. We were just talking about the software we were using at the beginning of this that updated and I couldn't do it.

So I think that's definitely something to keep an eye out for. And I personally have not noticed that we've fallen for it at Honeycomb where we're pushing out too many updates. But I definitely feel like that is possible. It's very easy to fall for that trap.

Reid Savage: I feel like the larger problem is just getting alignment and collaborating and figuring out what is it we're trying to build and why, how. Well, I guess maybe a little bit less on the how. Because now I've seen field engineers push out changes because they were like, "Oh, this prospect was kind of annoyed with this experience." And then they submitted a PR and the team was like, "Yes, it looks good," and got it merged and got it fixed. And I think that's a pretty good pattern.

Adam Zimman: So would it be even better if the customer could submit the PR?

Reid Savage: Sure would be interesting. Maybe you'll like this, I do have an internal repo because back before we had a wrangle on all these internal AI tools, people were spinning up Slackbots and Claude Artifacts and Cloudflare Workers and all these things. And I was like, "Let's just put this in one place. I'm going to create a repo. You can have a folder in that repo. Create a file, put your LLM at it, and it'll figure it out."

But basically, it just vibe deploys it into an AWS account. And you can add whatever you want in there, and the AI will just make it happen. You just have to say, do you want it in containers, do you want it serverless, is it static.

And the LLM will integrate your changes and deploy it. And if it's not healthy, it'll roll it back and all that stuff. And all those Slack bots and internal tools went into that place.

I'm very into the idea of just let people modify things how they want to. Granted, that is a very interesting idea, though. On the Honeycomb product side, if you wanted to... I kind of wish SLOs worked like this.

The thing is, how do you maintain that and what happens if it fundamentally changes how things are queried. Who's paying attention?

Vera Reynolds: I do feel like we're still in a world where if you try to do a thousand things, you're not going to do them as well, unless you start with truly composable things that, from the start, they're made to be combined.

And I sort of think of that as the different types of users that we're trying to serve, even with more in-product experience, whether they're querying by hand or using Canvas, and people who just want to use the MCP. And I think the MCP crowd is more of that, "I'm putting something together that I know exactly how it's going to work," and they're probably going to do a better job than me trying to recreate it if they're truly hands-on and they know exactly what they want.

But I think the vast majority of people are not in that category, and they want to have a better starting point that's opinionated.

Adam Zimman: I wrote a blog post about a month ago. We talk a lot, as in the industry, about knowing what good looks like.

And this idea of a lot of developers, engineers, know what good looks like in the sense that they can say, "Oh, I want you to build me this thing."

The question is, are they also signing up for the maintenance and updating and the nurturing that any application or product or service needs over time or as the user base expands. It's one thing if your product has a user of one and you're the only one that's using it, well, then even if you don't use it regularly, maybe you can update it next time you need it. But as soon as you put it out there for other people to touch, are you creating it so that other people can update it or service it, or are you creating it so that you are the responsible party, and are you going to continue to own that moving forward?

And that's where you get to the difference between doing a side project and actually building a product that you plan on building a company for and how you plan on actually helping your customers and users be successful.

Reid Savage: Over time I think Honeycomb has kind of become more and more freeform. It used to be you had queries and you had triggers and SLOs. And then we added the query assistant, which was a very early take on just type in a query that you want to know and that LLM will kind of form that query for you.

And now we have Canvas, which is, if you remember, one of the things that I first learned about Charity was her blog post about dashboards. And people are like, "Dashboards, you just leave them up and you come up with the perfect dashboard." And she was like, "I hate that. Dashboard should be a point-in-time investigation." And that's kind of what Canvas is.

You just say, "Investigate this for me." And it pulls up some queries and it runs some stuff and it maybe grabs some knowledge from a connector and whatever. And we're kind of moving more in a direction of maybe that's the personalized software. It's dynamically generating artifacts for you to bounce back and forth on.

But then on the back end, what's actually happening is that's actually very structured. It's not like you're actually modifying the source code. It's just using some primitives that Honeycomb has designed and that work with our system in a way that's scalable for our system, because there are good ways to use our software and there are ways that page us. And we would prefer to keep it in the ways that don't page us if possible.

Adam Zimman: Fair enough.

Vera Reynolds: I was going to say it's all fun and games until, oh, I don't know, a CVE drops that you need to update all your Go versions all across the board, which is something that we and I'm sure many others were doing last week.

Adam Zimman: Another thing that comes up for me is this notion of responsibility or accountability. And I think that when you are running an organization that is saying, "Hey, look, our product is here for your worst days," people do more often use Honeycomb because things are not going the way they want them to than they do when they're just like, "Things are great. I'm going to go check Honeycomb."

And I think that there are teams who do that, who are looking for improvement or looking to understand why things are going well. But more often than not, observability tooling is designed or intended for people that are wanting visibility to problems.

And so I can only imagine that this is something where more and more pressure is on you all with the things that have been accelerating these days in the CVE attack vector space. What are you thinking about that? How has this changed your priorities of what you're working on or what you're building?

Reid Savage: Well, there's some things that haven't been announced yet that I really wish we could talk about, but I cannot. Just around the kind of proactiveness and when you go to Honeycomb and all those sorts of things. But was the question more about this world where things change really fast and then we have to respond? Or what were you focusing on?

Vera Reynolds: I actually had a thought, maybe answering that question, maybe just inspired by it.

And one of the teams that has always had both less success and less trust with AI generation is our storage team, which is one of the core components of our whole product in a way that both the code is more bespoke. I hope none of the models were trained on it, right? So they're trying to really navigate it.

They don't have a lot of training data to really pull from, which it tends to just be worse because it has to load a bunch of content. It's complicated and large. And so it has to navigate it all. I know that later models have gotten better, but in the beginning, it was just kind of unusable.

So they have that going and it's a mission-critical piece of our product. And so combined, they have been a lot more cautious and slow in moving in adopting that compared to even my team, where I can test things on a sandbox and it's a very controlled rollout per customer where I can break things and roll them back fairly easily or not even roll them out, or say a team who can flip a feature flag for one or two customers just to see how it lands.

So the closer to the metal, the closer to the critical parts you are, the more cautious, I think, the more you're pulling back and pushing on the brakes, whereas the people at the front, especially you have no customers, I can dark factory anything and it's great, and it's a great story. But like you said, okay, now you have a few enterprise customers. I don't know that they would appreciate your product going down in the middle of the night, and you're hoping that AI might fix it.

Reid Savage: Vera, have you been hearing the pace layer discourse inside Honeycomb?

Vera Reynolds: Pace layer? No, that's new to me.

Reid Savage: It's exactly talking about that sort of thing. It sounds like people on this podcast are also aware. It's just, there's pace...

Adam Zimman: Yeah, we had Chad Fowler on a few months ago, so definitely familiar with it. And it was actually at Charity's recommendation. I know that this is something that is super relevant to you guys. But go ahead, Reid. Why don't you explain to Vera what it is?

Reid Savage: Well, I actually know less because all I know is the internal discourse. But the internal discourse has been, especially as a way to articulate, hey, reasonably, leadership might have a question. Why is the adoption uneven? And the language has kind of been adopted.

There's different pace layers of different levels of change. Storage can't just, we're just going to rewrite Retriever in Rust using an LLM. Maybe they could do that now, but why is that the case?

The closer the platform it gets, the slower change it should be, because if, say, storage fundamentally changed how people interact with Retriever, that's going to affect so many teams in so many different ways that it just doesn't make any sense. But teams that are on a faster pace layer, feel free to also correct this definition because I don't actually know what it is. I just know that slower pace layers change slower, more superficial pace layers or faster or whatever, more towards the periphery can move quite quicker and they can just change stuff.

Tenant is a weird one because we are creating a version of Honeycomb that companies can deploy for themselves, so everything in Honeycomb is contained in a single thing, which is inherently kind of slow, but also, since it is, we've just kind of tried to package it up and give it to customers. We can change things very quickly. And that will change once we have many, many customers, because they will not be excited about us just kind of changing how everything works under their feet.

But let's say it was Canvas. You can iterate on Canvas, how it works under the hood, multiple times a day, and that's fine. And so that would be on a faster pace layer. But I would love a better definition because I don't actually know.

Adam Zimman: No, I think you did a pretty good job. I think that ultimately the pace layering that Chad Fowler talks about with the Phoenix project is exactly that. It's like, how do you identify the different layers of your software. And then how do you start to think about the change rate for each layer doesn't have to match any other layer.

And by doing this, what you gain is you gain the ability to understand where you can continue to move really fast and innovate and where there are other parts that you need to actually move at a slower pace and have it be more stable.

And a lot of that has to do with your blast radius of the various layers, of what's the worst case scenario if something went wrong, what would that impact. If the impact is enormous, then you probably want to move slower. If the impact is indistinguishable or unnoticeable, probably means you can move faster. And thinking about that first and foremost, one of the points that he makes is that you need to actually establish layers, because one of the things that a lot of organizations have failed at when they're adopting AI and generative coding is that they don't actually think in this context of layering.

And so they will try to make a full stack change and are shocked when things don't go the way they want.

Reid Savage: That's a great definition. I actually also think, not to contradict you too much, Vera, but I think storage also, they do experiment a lot with AI. It's just the use cases that they found have been much, much smaller. Their appetite for risk is just small, but they are actually using it pretty frequently.

Adam Zimman: I'd say also another thing that you realize as soon as you start to do this notion of layers is that you can make changes within a layer that are isolated to it much more quickly than you can make changes to the shell or the outer edges of that layer.

So if you think about API changes at the edge of a layer, that's something that you want to be much more thoughtful about, because there's going to be other things that are taking that as inputs and outputs that are going to be reliant on it. Whereas if they're making a change to something that's core or central, where it's all completely contained within the layer, that has more flexibility potentially in being able to experiment or roll out a change without anyone noticing.

Reid Savage: So I guess we should rewrite Retriever in Rust.

Vera Reynolds: As long as the external API stays the same.

Reid Savage: Exactly.

Heidi Waterhouse: Right. That's the whole theory of microservice architecture, right, is that only the boundary is important to other parts. And as long as that stays intact, it doesn't really matter what's happening inside.

Vera Reynolds: Something that I've always been reminded of in this whole AI journey that we've all been on, it's a comment someone made a long time ago about accessibility and how building accessible websites is actually just good for everyone, because you're just using proper text and things, and they happen to work for screen readers, but also good for browser rendering engines.

And I think a lot of the same stuff applies to AI. It's like, separation of concerns and modular architecture is good for AI and also for humans to comprehend and operate in them.

Reid Savage: And also documentation, easily accessible documentation.

Adam Zimman: Although one of the things that we've definitely noticed is that with documentation, you should be explicit and mindful of, is your documentation intended for humans or is your documentation intended for robots. Because if it's intended for humans, it should probably be written or, at a minimum, very, very heavily edited and reviewed by humans.

Vera Reynolds: We've started a sort of soft convention where we use a sparkle AI header to indicate everything below this is just a lot of stuff, probably mostly for the robots, and there's generally a more concise, human-written or edited description above it.

Heidi Waterhouse: So it's interesting that the AI is not concise. Why do we think that is? And we know it matters for humans because they value their time, but should it matter for code?

Adam Zimman: My take on that is that I don't know that it needs to, right? I think there are times where you may want more concise code, if you have performance concerns or if you have space considerations in terms of you're working on some type of embedded platform. But the reality is that what you want is you want the code to be usable and drive the outcomes that you need. And if your outcomes don't require that concise aspect, I'm not sure that it really matters anymore.

Vera Reynolds: I find that with AI, the more details you can provide it, the better the outcome is. And so when I am trying to understand something as a human, I can fill in a lot of gaps. And it's actually easier for me to comprehend the large picture without all the details in between, because it's harder for me to filter them out. Whereas for an agent, it would infer the wrong things in between the lines if I don't fill in the lines.

But I do find it fascinating. My teammate recently posted on Slack that an AI agent he was using ignored documentation in the repo because it said, "This looks AI generated, I'm going to go read the code instead," which I think is hilarious. They are themselves not trusting their own docs.

Adam Zimman: I think part of it is also, one of the other things that Chad talks about with the pace layers is code age. And the idea that older code used to be something that you kind of didn't touch and was viewed as more durable, whereas now people are realizing that actually, you kind of want to make sure that you're refreshing or interrogating code on a more regular basis, because turns out the world around it changes.

And so how do you start to think about that in the context of, is your code actually a durable specification of your product? Or do you need to revisit that on a more regular cadence that allows you to ensure it's continuing to deliver, not the expectations when you wrote it, but the expectations of what you need now?

Reid Savage: That kind of reminds me of Factorio, because at a certain point in Factorio, I did not get very far in that game. The first major refactor I had to do when moving from coal to something else, I was just like, "I do not feel like diving in and redesigning this whole thing," and I closed it and I never opened it. And that's how I feel about old code, too.

I could dive in and search all the references to this type or whatever it is and fix it and change it. I don't really feel like doing that. But now that the LLM is annoyingly persistent in finding every single reference to this one construct, it's actually kind of reasonable.

And that also is kind of why I'm a manager now, because I didn't really like doing things like that. I feel like when I knew that Factorio wasn't for me, I was like, maybe I shouldn't be a software engineer anymore.

It totally changes the game in terms of the level of annoyance of diving into old stuff and being able to verify, if I change this thing, how many other things am I touching. How many other things am I maybe breaking. And that is something that agents are actually kind of okay at.

Vera Reynolds: I wonder if code is becoming too low of an abstraction for us to think about stuff. I've seen someone generated an artifact of the object map of our entire system or a subsystem. I don't remember exactly, but it was massive. And they were showing how things were interrelated.

And I know we've had tools like that in the past, but I feel like they've never quite gained the adoption that we might now need.

Adam Zimman: That's the next part of Chad's discussion. He starts by looking at pace layers and then he gets into exactly this, right, with spec-driven development.

Reid Savage: Maybe we just need the tools to continue to evolve. The reason why I made also a woodworking analogy was because I just helped a friend for the first time.

I'd never done this. He does remodeling and he taught me how to tear apart part of his floor, and we did that together. And when you used to do that, you would have to do it with chisels, but now you have an oscillating saw. It just got straight down, which you could never do before easily. And maybe that's not a bad thing.

I don't necessarily want to spend hours with chisels on someone's floor, and I don't really want to write Terraform that much anymore. In 2016 that was really cool to learn, or 2017 or whenever it was, and now I actually don't want to touch it. I just care about what is changing as a result of this Terraform, how easy it is to make future changes. And it's the same for code, I think.

Adam Zimman: Absolutely. Well, awesome. I think that we've coming up on the top of the hour, but really appreciate the time you both spent with us today. Thank you so much for joining us. Kim, you want to close us out?

Kim Harrison: Yeah, there's a question we like to ask everybody. Who else do you think we should be talking to? And this could be an individual or a certain type of person, a role. It doesn't have to be somebody in tech.

Vera Reynolds: I'm going to cheat a little bit because I'm running a book club of Cat Hicks' new book. And I don't know if you already talked to her, but she's a great one who's paying attention to how our lives are changing.

Adam Zimman: We spoke with her actually a couple of weeks ago. So that episode will be dropping shortly. Enjoy it.

Reid Savage: When we were talking about juniors and learning, I was thinking about the learning opportunity skill. And Vera, I think you used that and you liked that skill. That is another one that I enjoy. I don't know if I have anybody. I work with a lot of cool people, so I'm very biased.

Fred Hebert, he writes a lot about this stuff, and he loves providing spicy internal opinions and external opinions about all of this stuff. Everything he says will have like six citations of papers from the 50s to the last year, and so talking to him is often a very overwhelming learning experience.
