---
{
  "id": "5fb44383b001d92c",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "SED News: NVIDIA’s CEO Reversal, Anthropic’s IPO, and Git at Agent Scale",
  "date": "2026-12-10",
  "published": "2026-12-10T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/sed-news-nvidias-ceo-reversal-anthropics-ipo-and-git-at-agent-scale/",
  "audio": "https://media.transistor.fm/8eaf8f30/86410b21.mp3",
  "duration": 3203,
  "description": "SED News is a monthly podcast from Software Engineering Daily where hosts Gregor Vand and Sean Falconer break down the biggest stories shaping software engineering, Silicon Valley, and the broader tech industry. In this episode, Gregor and Sean discuss Jensen Huang’s brief resignation and rapid reinstatement as CEO of NVIDIA, and what it says about succession planning and governance at one of tech’s most important companies. They also cover Anthropic’s IPO and its early pop and slide below the offer price, a major Microsoft outage where responders traded more than 11,000 messages while diagnostic data sat scattered across fragmented internal systems, and a run of big acquisitions. The main topic examines Git at agent scale. As AI agents commit code around the clock, the tools built for human-speed development are starting to buckle. Gregor and Sean compare Anthropic’s decision to replace Git entirely with an internal system called Scion against OpenAI’s approach of keeping the Git protocol and rebuilding the server side with a system called Pando, and consider what other human-scale infrastructure, from databases to CI to API rate limits, will need rethinking next. As always, the episode wraps up with a few standout Hacker News threads, including an AI model that beat Google’s code golf record, a site of professionally recorded button sounds, Doom running on a 3D printer, and a workaround for iOS Safari’s 60 frames per second limit. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post SED News: NVIDIA’s CEO Reversal, Anthropic’s IPO, and Git at Agent Scale appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/12/SED1995-News-December-2026.txt",
  "words": 9542,
  "slug": "2026-12-10-sed-news-nvidia-s-ceo-reversal-anthropic-s-ipo-and-git-at-agent-scale",
  "summary": "This is the monthly SED News episode of Software Engineering Daily, with hosts Gregor Vand (Supabase) and Sean Falconer recapping late-2026 headlines and then digging into one big topic. The main segment covers how AI agents committing code around the clock are breaking Git and GitHub, contrasting Anthropic's full replacement of Git with an internal system called Scion against OpenAI's approach of keeping the Git protocol and rebuilding the server side as Pando. They also cover Jensen Huang's resignation and reinstatement at NVIDIA, Anthropic's IPO pricing, a Microsoft outage where responders traded 11,000+ messages, recent acquisitions, and Hacker News picks.",
  "takeaways": [
    "Anthropic replaced Git entirely with an internal system called Scion, built by seven engineers over five months, migrating its whole monorepo and claiming a 200x smaller CPU and memory footprint; Gregor Vand notes Anthropic says it will not be released as a product.",
    "OpenAI kept the Git client and protocol unchanged and rebuilt only the server side as Pando in about 10 weeks, in production since April, using per-branch write coordination, causal consistency per reference instead of a global snapshot, and reusable pack files served via packfile URI from regional caches.",
    "Sean Falconer's framing of the root problem: Git treats a repository as one shared piece of state, so concurrent pushes get ordered and queue against each other even when the branches are unrelated, and adding CPU shortens the queue but never removes it.",
    "During the November 12-13 Microsoft outage, responders exchanged more than 11,000 messages across 11 Teams chats and struggled to keep a coherent picture because diagnostic data was scattered across fragmented internal tracking systems; Falconer argues that adding diagnostic agents on top of those same silos will not fix it.",
    "Gregor Vand's incident practice: if you are pulled into an incident without the right information, tell the incident commander to find the right person and drop out, rather than adding hypotheses to the channel.",
    "For teams not at frontier-lab scale, the episode points to Cursor Origin (standard Git on the wire with GitHub mirroring and PRs, designed for agentic use), an open-source option called Oak, and Pierre, which exposes native git clone/push/fetch plus TypeScript, Python and Go SDKs, webhooks and sync with GitHub, GitLab and Bitbucket, and is used internally by Lovable.",
    "Vand says Supabase is targeting millisecond database provisioning versus the seconds-to-minutes that used to be acceptable, because agents spin environments up and down constantly and act on data that may already be stale.",
    "The Hacker News pick on iOS Safari: WebKit caps requestAnimationFrame at 60Hz on 120Hz screens unless you enable the 'prefer page rendering updates near 60 FPS' flag in iOS Safari developer settings, and the linked article ships a replacement controller for smooth dragging and scrolling."
  ],
  "topics": [
    "ai agents",
    "infrastructure",
    "version control",
    "incident response",
    "developer tools"
  ],
  "guests": [],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# SED News: NVIDIA’s CEO Reversal, Anthropic’s IPO, and Git at Agent Scale

**Software Engineering Daily** · 2026-12-10 · 53 min · [Original episode](https://softwareengineeringdaily.com/podcasts/sed-news-nvidias-ceo-reversal-anthropics-ipo-and-git-at-agent-scale/)

## Summary

This is the monthly SED News episode of Software Engineering Daily, with hosts Gregor Vand (Supabase) and Sean Falconer recapping late-2026 headlines and then digging into one big topic. The main segment covers how AI agents committing code around the clock are breaking Git and GitHub, contrasting Anthropic's full replacement of Git with an internal system called Scion against OpenAI's approach of keeping the Git protocol and rebuilding the server side as Pando. They also cover Jensen Huang's resignation and reinstatement at NVIDIA, Anthropic's IPO pricing, a Microsoft outage where responders traded 11,000+ messages, recent acquisitions, and Hacker News picks.

## Takeaways

- Anthropic replaced Git entirely with an internal system called Scion, built by seven engineers over five months, migrating its whole monorepo and claiming a 200x smaller CPU and memory footprint; Gregor Vand notes Anthropic says it will not be released as a product.
- OpenAI kept the Git client and protocol unchanged and rebuilt only the server side as Pando in about 10 weeks, in production since April, using per-branch write coordination, causal consistency per reference instead of a global snapshot, and reusable pack files served via packfile URI from regional caches.
- Sean Falconer's framing of the root problem: Git treats a repository as one shared piece of state, so concurrent pushes get ordered and queue against each other even when the branches are unrelated, and adding CPU shortens the queue but never removes it.
- During the November 12-13 Microsoft outage, responders exchanged more than 11,000 messages across 11 Teams chats and struggled to keep a coherent picture because diagnostic data was scattered across fragmented internal tracking systems; Falconer argues that adding diagnostic agents on top of those same silos will not fix it.
- Gregor Vand's incident practice: if you are pulled into an incident without the right information, tell the incident commander to find the right person and drop out, rather than adding hypotheses to the channel.
- For teams not at frontier-lab scale, the episode points to Cursor Origin (standard Git on the wire with GitHub mirroring and PRs, designed for agentic use), an open-source option called Oak, and Pierre, which exposes native git clone/push/fetch plus TypeScript, Python and Go SDKs, webhooks and sync with GitHub, GitLab and Bitbucket, and is used internally by Lovable.
- Vand says Supabase is targeting millisecond database provisioning versus the seconds-to-minutes that used to be acceptable, because agents spin environments up and down constantly and act on data that may already be stale.
- The Hacker News pick on iOS Safari: WebKit caps requestAnimationFrame at 60Hz on 120Hz screens unless you enable the 'prefer page rendering updates near 60 FPS' flag in iOS Safari developer settings, and the linked article ships a replacement controller for smooth dragging and scrolling.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Gregor Vand: Hello and welcome to SED News. This is the monthly installment of SED Daily where we look through the headlines, we tackle a bigger topic in the middle, and then we look at our favorite highlights from Hacker News. At the end, as usual, it's myself, Gregor Vand, and I've got with me Sean Falconer.

Sean Falconer: Hey there, everyone. Hey, Gregor.

Gregor Vand: Yeah, so we're recording this. Technically, it's Thanksgiving where I am. It's almost US Thanksgiving where you are, Sean. So this is kind of the holiday edition, I guess. We've got Thanksgiving. And then listeners won't hear from us before Christmas. So this is also, I guess, rolling into that whole holiday season. But yeah, as usual, many, many things going on since we last recorded. Why don't you take us for a quick spin? What have you been doing since we last caught up?

Sean Falconer: Well, this week I'm actually off. I'm speaking of holidays. I'm taking sort of a holiday right now. I took the whole week off because my parents are here visiting from Canada. So we have a whole house full of people. So lots of craziness going on. But then I actually take off Monday morning next week to head to re:Invent, as I'm sure probably people listening to this, when the time they listen to it, maybe re:Invent will be done. But they would have attended there. I have three talks that I'm doing there. But I don't know if things are bigger at re:Invent this year, but I feel like the number of things I've been invited to is just off the charts on parallel too. You normally get invited to a lot of stuff, but I feel like I've had 50 dinner invites for Monday night. Thank you everyone, but I can only eat so many dinners. There's been car races, golf trips, gambling, celebrity chefs, like it's all on the menu right now. And I actually need to work some when I'm there.

Gregor Vand: Yes.

Sean Falconer: So, I'm trying to get in, get out. So I can only do so much, but I appreciate all the invites.

Gregor Vand: Yeah, it always strikes me that re:Invent is this - it's almost less about AWS, to be frank, and it's sort of a carnival for all tech people to come together. I guess at the end of the year as well, they seem to clearly book this out in this, I guess, the week after Thanksgiving.

Sean Falconer: Yeah, they always do it the week after Thanksgiving. I'm assuming that someone at AWS got a deal 10 years ago somewhere. Because running a tech conference the first week of December is not typically strategically the best time to run a tech conference. But at this point, AWS is such a big event. And things like that, people are going to go. But if you're sort of optimizing for people to go, the week after Thanksgiving is probably not the best time to run an event like that. But here we are.

Gregor Vand: Yeah. And it's interesting because it throws off internally for us at Supabase. For example, we have to work around it basically. It's like, "Oh, these people will all be at re:Invent. Don't do it this week," and so on and so on. So it's probably the only, I would say, conference run by another company where I feel like, yeah, you kind of have to actually have it in your calendar whether you're going to it or not because then you have to kind of work around it and people say, "Oh, we'll be at re:Invent." So either you're there or we have to post the meeting until the week after or so on and so on. Yeah, it's quite a big one on the calendar.

But yeah, on my end, as it sounds like, a lot of work going on until the end of the holidays, which is both fun and just a lot to get through. We've got quite a few launches coming up. But I have managed to squeeze in quite a bit of GTA 6 time, which I was quite happy about. It has involved getting up at the day of the launch. I got up at 5am, because Singapore got it quite early because they were releasing it on the midnight of everyone's local time zone. Yeah, I decided to get up at 5am, play it for an hour or two and then hit my 7am meetings, which was pretty nice. I'm sure a lot of people listening have played. And it's also like a special thing to me where I'm from Edinburgh in Scotland, which is where it's made. I do have like high school friends who have been working on this and the previous games. So it's kind of nice to see them. We used to like grow up together playing the original GTA Vice City. And then here, some of my high school friends are literally releasing the new Vice City. So that's kind of fun.

Sean Falconer: That's really cool. Yeah, it's like a full circle. I think that's how I learned originally the various neighborhoods in Los Angeles was probably through GTA. I'm probably not alone with that, "Oh, Venice. I know of that."

Gregor Vand: Yeah. There's a fun fact, which is on the original Vice City. The golf course is called Leaf Links, and it's actually a play on words. There's a golf course in Edinburgh called Leith Links. And that's where they got the name from. And then I otherwise just managed to compete in my first cycling race in two years. So it was nice to have something that's not tech related.

Sean Falconer: Wow. Nice. Congratulations.

Gregor Vand: Yeah. Been off racing for a little while, but it was a good marker to be like, "Right, let's train for this." And again, I think you probably feel this as well, like in tech, it's very easy to get something sucked into just always working. And so it's nice to have this other thing, too. You've got family, obviously. I don't have kids. But it's nice to have this other thing to kind of channel energy into that's not work as well.

Sean Falconer: Yeah. Yeah.

Gregor Vand: Right. Let's get on to the headlines. I mean, it would be remiss not to mention Nvidia. Since we last recorded, quite a lot's happened. We don't probably need to rehash most of the details. People have probably heard it or read about it, but the fact that Jensen Huang resigned as CEO. And now before recording, he was reinstated as CEO. And I think that's just where we're going to kind of start things in terms of what does this really mean for the AI ecosystem in general? And what does this really mean for sort of corporate governance, FT reporting that Huang actually still doesn't believe in CEO succession planning.

So this was something that had really come up when he had resigned, which was he hadn't put any plan in place. He had these 60 direct reports. The board didn't have a chair. It basically kind of means who actually is the one in the room that people look at to sort of take the nod of approval. Well, clearly, it's him. They do have a chair now, but it's still slightly strange to see someone come back and say, "No, I think that the way I was running this before was exactly actually how it should continue to be run." Yeah. What are your thoughts, Sean?

Sean Falconer: Well, I mean, why change if there's absolutely zero consequences to anything that you've done, right? It's just kind of business as usual. It's crazy. I mean, I remember when this first started, my wife and I had a conversation about it. And we both thought that he was probably going to get pushed out, as many people did. In some ways, I'm not shocked that he found his way back in. But to have it happen as quickly as it did was surprising.

I mean, overall, of course. It's probably good for NVIDIA. You've seen what happened with their stock before and after. It's probably good for tech billionaires. But I think it's pretty terrible in a lot of ways. I think people already have a pretty negative impression about AI. They have a negative impression about tech billionaires. And it just feels like sort of zero consequences of this. It's just unchecked power. I don't think it's great for women in the workplace with everything that's happening. Overall, I don't think it's a great situation, even if it helps the overall stock market. I think it's kind of a bad look for technology, AI, and Nvidia.

Gregor Vand: Yeah, I completely agree. I think, yeah, it's pretty disappointing to kind of see how he came back in to be the CEO. I mean, I could imagine why they would still kind of keep him around as a very lofty advisor, effectively. But yeah, it feels like as a company, it's not being able to take a bit of stock market pain on their own stock for like - I don't know, probably would have been a few months. But I think as we understand, it's Trump who's organized this as much as the company has. So it's the economic landscape we're in and political landscape that we're in as well as what's going on here.

Sean Falconer: Yeah, because of the way the company was run as well, where 60 direct reports, like all the things you named, I think it's almost impossible for someone to be able to - there's no person, admittedly, whatever you think of Jensen Huang, that would be able to run the company the way that he's done it. He's very much like a unicorn. It would take probably four people to do the job that he's doing. It kind of creates a situation where even if there was overwhelming sense of wanting to get rid of them, like push him out and change things, they'd have to be willing to ride like a negative stock market reaction to that for probably quite a while before they were able to put the right pieces in place and things like that. And a lot of companies just aren't going to be willing to do that.

Gregor Vand: Yeah. That said, this does seem - so the extreme example of when effectively the founder - Jensen wasn't the only founder of Nvidia, but he's sort of the remaining founder and obviously has been CEO for a long time. And it seems like this is the extreme example of where the founder at some point just is not the right CEO for the stage of company that this is. He could have become president or something else.

But yeah, again, we can't rewind the clock now. We don't know how successful Nvidia would have been if the sort of more normal path would have been taken where you bring in a slightly more seasoned CEO to run the company. Obviously, we've seen examples of that not work as well like Apple when Jobs was sort of kicked out by a sort of very corporate CEO on board. And then Jobs came back and then products vastly improved. But then they did - obviously, Jobs died. And then Steve Cook -

Sean Falconer: Tim Cook.

Gregor Vand: Tim Cook. There we go. Tim Cook took over, who was a slightly more staid CEO. But the whole point there was to like just become a cash machine. And now Apple is flipping back to kind of product mode. But I'm just wondering here if this is where Nvidia's moment needs to be more of the cash mode where they actually straighten out all their operations and processes. And there's been a lot of comments around the Singapore subsidiary where they do something like 20 billion of sales but only make 50 million of profit, which just looks really bad on paper. There's something going wrong there. Why is so much flowing through this entity, but no profits are made? Lots of things to clean up there. And I wonder if - yeah, I hope that they sort of put in a bit more governance for this one.

Sean Falconer: Yeah. I mean, Tim Cook was actually one of the names that was kind of floated around as a possible CEO replacement when Jensen was first removed, because I don't know that he wants the job, but you probably couldn't find a better person that kind of has that experience of stepping into a position of a CEO that everyone knows and is identified with a company that's in hardware. But he stepped away from Apple. I'm sure he's very happy and not necessarily looking to take on and course correct whatever's happening at Nvidia.

Gregor Vand: Yeah. Another big thing, I guess, in the last couple of weeks, Anthropic's IPO. I think we kind of known this was on the cards for quite some time. OpenAI, same thing. I mean, they're going to be IPO-ing at some point, but I think it's maybe not on ice, but OpenAI is maybe just sitting out on the sidelines a little bit longer given the market turmoil of the last couple of weeks.

Yeah, I mean, and Anthropic obviously got kind of caught up in all of this. The price, we're not a sort of financial analyst podcast, but it is kind of interesting. It was priced at $83. Touched about $115. But as of yesterday, at least, it was actually below the $83 offer price.

Sean Falconer: $82.79 right now, I think.

Gregor Vand: Yeah, okay. Yeah, it's not like we haven't seen this before. Kind of like the classic pop in a tech stock. And a lot of people get their very nice money and cash out. Because I believe the time for which employees could start cashing out was actually pretty shot. It was like 24 hours, and then they could start effectively. And there's like two specific tranches, like 24 hours and 48 hours or something to that effect. I assume that's kind of what's going on here. Just a lot of people have ended up managing to cash out and good for them. But any retail investors on the side probably shouldn't have jumped in quite so fast.

Sean Falconer: Yeah. I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be just like natural hangover from the original offer. I don't think overall it says that much about what the stock's going to be valued at a year from now, because it's really going to be what is their long-term sustainability? Can they continue to grow at the rate that they are? Can they continue to optimize their margins and gross profits and things like that? We'll see.

Right now, I don't think there's a lot you can take from it in terms of, "Oh, they're down from the original day. Like, oh my God, AI is doomed or anything like that. I don't think we're quite there yet. We'll have to wait and see. But I am very glad given all the very newly rich people that now live where I live that I bought my house earlier this year.

Gregor Vand: Yeah, that was definitely foresight on your part for sure.

Sean Falconer: Yeah.

Gregor Vand: Yeah. I know there's gonna be IPOs coming. I've got to get this one done -

Sean Falconer: Exactly. Yeah, get it locked down.

Gregor Vand: Yeah. Nice. And yeah, so the final, I guess, headline after we recorded the last episode, there was the major Microsoft outage on November 12th to 13th. I believe it was - well, yeah, everyone was saying Friday the 13th. But a lot of people getting a nice early Friday when effectively their whole email systems were not working. Not for myself or probably a lot of tech who tend to use Gmail, for example, as their work email. But yeah, certainly a significant proportion of the world didn't have their work communication available to them on Friday.

But what is interesting is just we've seen now by Bloomberg that they actually declared and I think are still in what's declared as a code red. That's when a tech company basically says like all things should be focused towards this unless otherwise stated. And we've got some details from the outage now or what was actually going on in terms of how they were trying to deal with it. And this was interesting to see that apparently despite deploying top engineering personnel, responders exchanged more than 11,000 messages across 11 teams chats and struggled to maintain a cohesive picture of hypotheses and decisions because diagnostic data was scattered across fragmented internal tracking systems. Sounds pretty normal actually when something goes wrong, but I don't think people expect that of Microsoft.

Sean Falconer: Well, I think that from my own experience of working with a lot of enterprise, this would be my expectation. You end up with all these different silos that happen. You have different software systems. And I always say that when it comes to building AI systems, data silos are the enemy of intelligence. But the same is true for humans. You can only keep in your head so many simultaneous dashboards and log reports or whatever tools that you're looking at. This is the exact same context problem that we have with building AI agents that limit AI agents, which is applying this to human intelligence in this case.

I think one of the interesting things from the article that they talk about is how they have this plan to have agents help diagnose this system health later and have agents help deal with future problems like this. But if you have the same scattered data systems in the same silos, like throwing in an agent is not going to fix the problem. You can have the most amazing, incredible model and harness on top of that. But if you can't get access to the data in some way that is reasonable and accurate and that you can actually rely on, then it doesn't matter how powerful the model and the harness is. It's just like you're putting this castle on a garbage heap and then hoping that the castle doesn't fall over, but it's going to fall over every time.

Gregor Vand: Yeah, Microsoft should be quite well-versed in incident triage and that kind of thing. They'll have incidents just not nearly as severe as the one here. But yeah, I think what ends up happening is if you have a large incident, unfortunately, at the exact time it starts to kick off, as many people are sort of are around start pitching in and pitching in opinions on where it might be and where it might not be. And I can actually become this big cloud of information that just isn't helpful.

And I've seen retrospectives on incidents before where actually the outcome was we would have solved this much faster if only three people had been the one in the room and we'd like locked down the channel that was available to talk about this so that not anybody could just jump in and start hypothesizing.

Sean Falconer: Probably solving an incident by committee is never that effective. It's kind of like designed by committee, right? It's going to take way, way longer. It's better to have a smaller team that has the autonomy to make decisions and move quickly than to have like a massive amount of people because you're going to spend more time generating, what was it, 11,000 messages back and forth. You're just creating more communication bottleneck, essentially. You can't mythical man-month it.

Gregor Vand: Exactly. And I think it's often just anyone, somebody online maybe thinks they're being helpful because they're like, "Oh, I'm online. I can help." Actually, happened to me a couple of weeks back where I was pulled into an incident, but I knew I didn't have the right information. So I just said, "No, incident commander, you should go find the right person." And I was like, "I'm ducking out of this one now," which, yeah, I think everyone just needs to know when they just don't have the information to hand. Right.

Moving on from the, well, I guess main headlines, but we tend to now just hit some of the A&R, acquisitions and raises, that have happened in the period since the last episode. There's been a bit of a security roll up. I mean, one of the largest deals that's happened was CrowdStrike buying Zscaler for 43.9. I'm curious how they got there and not 44, but 43.9. All stock deal.

Sean Falconer: Billion. You got to remember to say the billion.

Gregor Vand: Billion, yes, of course. Not million. But I mean, I think, what is a million deal these days?

Sean Falconer: That's true.

Gregor Vand: Yeah, CrowdStrike, large security company doing endpoint detection response, buying Zscaler. Zscaler, yeah, it's a bit of a confusing company maybe to some. I think they generally produce products that they sort of sit on your local machine. And there's kind of this new - I say new wave. It's not that new. But this wave of let's not use a company VPN. Let's have a layer that sits there and basically protects traffic and can do filtering and all sorts.

We use WARP from Cloudflare as an example. I can't access certain things unless WARP is running and WARP knows where I am and what network I'm using and all that kind of thing. I'm curious why CrowdStrike felt they had to go here. That's a pretty chunky acquisition. And I'm curious if they're going to roll that into. Will this become just CrowdStrike's cloud protection offering or will Zscaler stay around? Yeah, interested to see how that one shakes out.

Sean Falconer: Yeah, I mean, the explanation in the news is that they want to add Zscaler's cloud network security and zero trust model to their Falcon platform and secure AI agents across networks and devices. So it's, of course, AI motivated like most things these days, but that's a pretty generic statement. It's hard to say.

Gregor Vand: Yeah. Yeah. Okay. So probably rolling it into their Falcon product, that sort of makes sense. There was a slightly smaller one, actually slightly smaller, but yeah, still big numbers. Palo Alto Networks are to buy Applied Compute in a 4.5 billion all stock deal. Yeah, I think you had a little bit more sort of thoughts on this one, Sean.

Sean Falconer: Yeah, I mean, Applied Compute, the founders were from ex-frontier lab. So they were from their OpenAI researchers. I think fairly small team, like 50 people, 100 million annualized run rate, which is 4.5 billion on 100 million annualized run rate. So pretty good outcome at least for that team. I wonder what evaluation was at the level that it was, but they basically train and deploy custom models.

I think this is an area we're going to continue to see a lot of consolidation. There's a lot of these companies right now that are doing post-training on existing open-weight models, customization for various businesses. There's 100% business there. But do you need 50 companies that are doing that? Probably not. Especially when there's some of these companies like very well funded now and seem to be growing really quickly, like Baseten and Fireworks and so forth that also offer those capabilities. But I think there's this whole area now around specialized intelligence where a lot of businesses are looking for ways of tuning models specific to their data, but also to the task at hand, kind of making these more general-purpose open-weight models a little bit more purpose-built for their needs and will also be able to run them either in their own environment or in a place where they don't have to rely on one of the frontier labs to run it.

Gregor Vand: Yeah. Then onto a more - I think is one of the most interesting ones just because of sort of familiarity with the product, but Bending Spoons, which is this publicly listed company that basically just buys up SaaS companies that a lot of us would have known from our childhood or our teenage years, for example, or the last 10 years. But Bending Spoons has decided to buy Mailchimp from Intuit. So I think that's kind of interesting that Intuit had already bought Mailchimp. That was five years ago. And they paid $12 billion for it. And now it's being sold off to Bending Spoons for the knockdown price of $3.68 billion, which is $3.3 billion in cash and $368 million in stock. This is the cautionary tale of the sort of cross-sell thesis that Bedding Spoons, their playbook is basically to centralize operations and just reprice products and cut out. I look at it really as just they're basically publicly listed private equity for buying up SaaS companies.

Sean Falconer: Yeah. So like it's that model, it's just that they're publicly listed. They seem to hold onto them for a long time and they optimize headcount, optimize margins and revenue and so forth. But I mean, I always really respected Mailchimp. They were bootstrapped for like 20 years and then they sold for 12 billion, which is a pretty good outcome for that company. I always liked that model. When I had my own company, I was kind of like, "Oh, I wish we could have modeled ourselves a little bit more after Mailchimp, kind of a focus on making money from day one rather than raising money and kind of grow things slower rather than necessarily trying to go for broke. But I think part of that was just my own. I'd probably be singing a different tune if things had worked out better for me.

I always liked the idea of the company. But I think like where things are today, pretty hard to make mail delivery service like that. What's the growth model at this point? Now it's so easy to spin up stuff with AI. You don't need as many of these tools available for you to kind of just be like a WYSIWYG editor hands-on for doing your newsletters and so forth.

Gregor Vand: Yeah. And the mail layer has really moved to more the Resend type layer where, yeah, that's actually what you'll pay and integrate. Because as you say, the person building it can do all the design of the emails, etc., in some other platform and then it just gets like compiled and like thrown through a Resend.

It's interesting how, yeah, mail, email still sticks around as this protocol that gets used by every platform but just kind of evolves. And likewise, from my past startup, always thinking there was opportunity there. And again, just couldn't quite nail it in that startup. But it's kind of still nice to see Resend doing so well with it.

Yeah, Mailchimp was an interesting one, because when I was doing a lot of work with Shopify, we used to build back-end applications that you had to use the Shopify APIs quite extensively. But there was this point in time where Shopify's official Mailchimp connector was removed from their marketplace. And this was like a huge deal. And we got the story from Tobi Lütke at one of the Shopify conferences. He went on stage and someone said like, "What's going on with Mailchimp?" And he said, "Basically, we gave them such a significant amount of top of funnel. They weren't very appreciative of it. Clearly, in the end - or they didn't think that we were as important as we were to them. So we called a timeout with them basically."

And I do see this sort of playing out in some other places. You have a company that grew so much with another platform but then the power imbalance doesn't quite sit right somewhere, clearly, yeah, in that case. But clearly, Mailchimp continued to do well. But I think they got a huge bump from being kind of the key mail creation platform for the e-commerce boom, basically. And that was like a lot through Shopify.

Sean Falconer: Right. Yeah. And I think that's an area of the market that is in jeopardy right now. So your base of users isn't necessarily growing.

Gregor Vand: Yeah. But this prior equity kind of playbook is, okay, this company does throw off cash. It's just that it's maybe not growing. So what do you do instead? You cut all the costs that you can, basically, and then just like keep the cash flows but reduce the costs that it takes to ge there. Yeah, pretty interesting.

Yeah, and then moving in just onto the AI sphere, Meta are to acquire Conductor. There are quite a few companies called Conductor.

Sean Falconer: Yes. There's a well-known one in my world with a K. But yeah.

Gregor Vand: Yeah. There's another one that we did an episode with as well. That was Netflix Conductor originally. And then this is a different conductor. They're still quite a young company. They did their series A this year, 22 million. But basically, they do - it's basically running coding agents in parallel. And they had a Conductor cloud product that was shut down six days ago, November 20th. And the desktop app will stop getting new models in early '27. Yeah, it looks kind of more like an acquihire into Meta's superintelligence lab.

Sean Falconer: Yeah. I mean, Meta already has their own coding agent, Muse Code. So it sounds like they kind of lacked a workspace orchestration layer and ability to manage multiple agents working in parallel. So this seems probably like a good fit, accelerates the roadmap, gets them some additional talent into the team. And probably in the grand scheme of the amount of money that Meta's spending on AI probably didn't cost them that much.

Gregor Vand: Yeah, exactly. I think moving on to our main topic for this month, which is basically just looking at Git and Git sort of agent scale. We have talked a lot about writing code, effectively agents having moved the bottleneck from the writing of code to everything built for human speed commits. And the two biggest labs, Anthropic and OpenAI, they are the most prolific committers, it looks like these days, with Anthropic claiming that they made about 2,500 mergers a day in May 2026, which is pretty insane.

And so I think one of the areas that they've had to really rethink how does software development work is basically Git, because Git is this protocol that was designed, and then GitHub is the product on top. And the protocol maybe is still partly working for this, but certainly the product side is slowly, I think, or maybe acceleratingly getting not fit for purpose for the kinds of things that people are trying to - or the speed that people are trying to go at. I see it in my daily work as well, GitHub is the bottleneck and it becomes a whole extra piece of work just trying to traverse through GitHub and do the things you want to do there.

Sean Falconer: Yeah. I mean, Git was always designed for people. People are committing a handful of times a day and then suddenly you have agents that are committing constantly or in parallel and the infrastructure can't keep up. There was a recent video I watched where one-woman engineer, a very good video, I forget the name of it or I would recommend it, but did 3,000 commits in one week. If you had 10,000 engineers doing 3,000 commits a week, that's a lot suddenly to scale up. Git was never designed and GitHub was never designed for that.

My understanding essentially is that Git treats a repository as one shared sort of piece of state. So when two pushes arrive, they end up having to be ordered and updates the same repo contend with each other. So if thousands of agents essentially pushing these things, even if they're unrelated, they're still queuing up one after another. Even if you scale up the CPU in a server, it shortens. It makes it faster, but it doesn't remove this overall line, this queue.

It looks like OpenAI and both Anthropic are running into this problem, I'm sure, at their scale and at the speed that they're going. It's probably massive. And at that scale, too, any efficiency gain they can get has massive impact. It's like a massive win for them as well. So they're kind of taking two different angles on this problem. But they're, I think, a good example of like where - to use a Canadian hockey analogy, it's where the puck is going. And you got to skate to where the puck's going.

They're ahead of probably where most companies will maybe be in the next handful of years. But this is a problem that many, many companies will probably end up hitting in the next handful of years as people get more used to using these AI tools and people start committing more and more.

Gregor Vand: Yeah. And as you say, two approaches have seemed to have been taken by the two frontier labs. Anthropic, they've gone kind of full kitchen sink. They've basically just replaced Git entirely with something that they call Scion. Apparently, it took seven engineers, five months, and their entire monorepo migrated off Git basically to this. And then they have some companion pieces. One is called Antique, which is apparently code review. And then they've got their own code search and then like source control, IAM as well, identity management, all API based.

They also claim that, performance wise, there's a 200x smaller CPU and memory footprint from what the original kind of Git setup was. But curiously, they claim that this is not going to become a product. They say it's not suitable for general replacement of Git and they don't have plans to release it. Obviously, they can say that maybe next year, surprise.

Sean Falconer: And then everybody's stock that does anything source control suddenly goes down.

Gregor Vand: Yeah. But I think it does sound right that at least initially they didn't design this to be a product. they said we have this massive problem because we need and want to commit so much. Git is falling over with it. We can't move the pace that we want to. And they had the resources, money and team to be able to kitchen sink this, which is pretty impressive.

Sean Falconer: Google went through a similar transformation. And they have their own sort of proprietary system that's not a product outside of Google. So they were using Perforce, if you remember Perforce back in the day. I was saying about these AI companies kind of being - where they're sort of ahead of the market. Google's always been sort of ahead of the market when it came to scale. And also the number of engineers that kind of had working on these things. So they ran it out early. They developed a system called Piper. There's a paper about this from 2016, but it's a single giant mono repo. And it works for them, but it's not a product outside of it.

Other companies have similar, like Facebook or Meta. Microsoft has similar scale issues with different systems. Mercurial was at Facebook and Git was at Microsoft. So they've kept the protocol, but they had to make some of their own customization to work at their scale. And I think now we're just seeing the pace of scale at such an incredible speed because of people leveraging these AI coding tools, especially as people like not only speed up their coding, but also speed up the review process. Just because you write more code doesn't mean that you end up - you kind of shift the problem. But if you can get to a place where you're kind of doing like software factory mode, where it's like the output of one AI system is the input to another AI system, and the answer is always more AI, then you can really scale up the automation. And that's when I think some of these systems start to fall over.

Gregor Vand: So then, yeah, looking at OpenAI's approach, they have kept Git as the protocol, but they sort of went for, hey, let's rebuild the server side of that. Yeah, the Git client and protocol is unchanged. Basically, engineers and agents, they could keep the workflows and fixes can go upstream. But it apparently built it in about 10 weeks. This is called Pando, apparently, and it's been in production since about April. Apparently, the design of this is they have like per branch write coordination, i.e. unrelated branches don't queue, causal consistency per reference rather than a global snapshot, and pack files and blob storage. So they release reusable packs served via pack file URI from regional caches.

That sounds like quite a complicated way to look at the problem, I guess, which is sort of let's try and still use Git but let's try and replace all the bits that we thought were kind of slowing us down. But I guess it's interesting how they actually say this so that engineers and agents can keep using Git. Whereas Anthropic have just said, "Well, I'm sure we can teach the agents pretty fast to use this other thing."

Sean Falconer: Yeah. I mean, in theory it makes sense to stick with the known protocol because there's a whole ecosystem around it. Clearly, the models are really good at working with Git. They're far superior to Git than I am. You can take advantage of that. But if anybody's also going to teach a model to use some sort of new proprietary replacement for Git is probably Anthropic, so maybe they're just not worried about that. But I don't know. I guess if it was my call, being a complete outsider, I would probably still continue to leverage the Git protocol and figure out other ways of doing it.

It sounds like the Pando design is largely an architectural design. Fix some of these architectural limitations of Git today while not changing the overall protocol. And then that way they don't have to do so much of a hardware change by making it overall more efficient in the back end.

Gregor Vand: Yeah. And for those of us kind of sitting thinking, "Oh, this is great," but we're not working in a frontier lab, is there anything that we can be doing to use differently? Well, I mean, there is Cursor Origin. That's been described as a Git forge for agents, which is standard Git on the wire. It's got GitHub mirroring and PRs, but it's been designed very much for the agentic use case. So that's like one place people can go. There's also open source. There's one called Oak. Yeah, go check that out. I think this is just clearly a space that is actually going to only increase with products and offerings.

One that caught my eye was actually Pierre. So the company Pierre, they have this code storage product. So they call it like a programmable storage layer. And basically, they expose native Git clone push and fetch endpoints, but you can leverage full read-write access to the Git repo via SDKs in TypeScript, Python and Go. You can subscribe to webhooks for integrating with build systems, bots and AI agents. Fully integratable with GitHub, GitLab, Bitbucket. It's what they sort of call a first-class sync engine for code and any files actually in your business basically.

And I do note some pretty interesting names using it apparently like Lovable internally. Go check their website out as well. Pierre is one of these slightly abstract websites with lots of fancy WebGL things going on there. But yeah, the product sounds kind of interesting. It's definitely one I'd love to check out.

Sean Falconer: Yeah, I think this Git issue too, it's just one example of the types of things that were built for sort of a human product development lifecycle, that as we start to scale these things up at incredible scale that we've never sort of perceived before, it's just like one of the many things that's going to start to fall over. Even if you look at something like rate limits for cloud APIs or SaaS tools, those were really designed around like a human scale request pattern, not an agent scale request. And then, suddenly, you have these just incredibly data-hungry agents that are just going to be hammering these systems that we're going to have to rethink a lot of these pieces if we're going to go at the speed that the agent's kind of demand.

They're moving at machine speed, and we've just developed so many of these systems from our data systems. Even what we've seen with databases, where databases, a lot of the newer databases, and you can probably, I'm sure, speak to this, is they are able to spin up and spin down so much faster than what we ever thought of before. The idea from 10 years ago of having - maybe I spend 30 minutes provisioning a database. It's not that big a deal. I could just provision it in the cloud, come back, check later, because I'm not going to be doing that that often. But if I need an agent that's just spinning it up, spinning it down constantly, that's a completely different interaction pattern that we've never really built for.

Gregor Vand: Yeah, I mean, on that point, yeah, I mean, we're working to targets of literally milliseconds to spin up a database versus seconds or indeed minutes. But yeah, which is just like how crazily, literally fast how things have moved. Nobody would have ever thought 10 years ago, "Oh, I need a database split up in milliseconds." Why would you need that? It's okay. 30 seconds is kind of fine. I just need one, right?

Sean Falconer: Well, it's just like even batch delivery of data and things like that has gotten faster and faster over time. But still, now, minutes is not fast enough if the agent's going to be hitting it all the time and making decisions on the fly. Because it could be making decisions, taking actions on things that are no longer relevant or accurate, which is going to, at scale, if that's like thousands or millions of these things, is going to be massively disruptive.

Gregor Vand: Yeah. And I mean, yeah, that touches on an interesting thing, which is concepts that we're all used to with Git and like the main one being branching. Everyone understands branching as a developer. Such a major thing. You have usually a main branch, probably a developed branch. And then when you want to work on new stuff, you "should be branching off one of those", making some changes bringing in.

And I'm noticing that basically behind the scenes, the thing that is the bottleneck to a lot of builder platforms succeeding is how do they branch for their user in such a way that the experiments that that user is doing while building can then be effectively merged back into " main". Again, this builder mostly wouldn't have this idea of what a branch is, but it's like how do you maintain consistency through these branches?

Back to the database thing, in many cases, you might want a database per branch, which is just not something, because you want to experiment with different data organization and so on, and then kind of pick the best one effectively or a merging of two, which again, as a human, that would have been horrible. Trying to maintain two different databases for two different branches and then being like, "Oh, I'll just merge these now and see what happens," that would be absolutely horrible. But that's literally the speed of what builder platforms want to achieve now. And I think Git definitely struggles a bit there. And so quite a few on-top layers need to be built to make it all kind of work.

Sean Falconer: Yeah. And from the cloud infrastructure standpoint, of course, it's not just the database. It's everything. I want to be able to spin up my compute environment wherever my storage is, its own version, basically its own equivalent within a branch, be able to run this kind of experimentation. And the faster I can make that, then the better it is for agents. Same with my test cycles and my CI cycles, like all these things essentially need to be able to move at machine speed or you're limiting essentially the value of the tokens that you're putting into these systems.

Gregor Vand: Yeah. Yeah, I mean, we'll probably sort of leave it there today, but I think it's this sort of maybe understood piece of the AI landscape which is we thought we've kind of solved a lot of the, well, code output piece. Yeah, that's not a bottleneck now. And then we have talked a bit about sort of like CI in the past of like, well, how do we actually get this thing through checks and call it code review. But actually, we're now getting to the stage, yeah, where just the volume of code being generated and how that all kind of merges into the - whether it's a monorepo or, as I was saying, these builder platforms. You might sort of have different "branches" and then sort of just land on your final idea and then it just sort of goes from there.

But Git as a protocol, not in a negative way, but quite an old protocol by this point in time has been fundamental for most developers to just have a basic understanding of it to be able to contribute especially to open source. But now, that fundamental protocol is just in some ways not fit for purpose for the speed and the volume for where we're going. Pretty interesting.

Sean Falconer: We have to rethink everything.

Gregor Vand: Yeah, every week.

Sean Falconer: Yeah, every week, yeah.

Gregor Vand: Every week, pretty much. Okay, moving on to our favorite part of the show, Hacker News highlights. I'll let you kick us off, Sean.

Sean Falconer: Yeah, so this is an interesting one. So it was about how GPT 6.2 Astra is the first model to beat Google's Code Golf record. So I didn't know about this, but there's this thing called Code Golf that was started at Google in 2015. And it was 32 different problems that they had. And essentially the way it worked was, this is back when humans used to write code, a human would have to solve this problem, get it 100% correct for all the unforeseen inputs and outputs. If you've ever done anything like top coder or ACM, ICPC programming competitions, kind of like that. But also, it wasn't just correctness, but it measured how many bytes did you program take up as well. Essentially, you're trying to come up with the smallest amount of code that could correctly solve this problem. And for the first time ever, an AI model, the GPT 6.2 Astro model beat humans in this leaderboard.

Gregor Vand: Very interesting. Yeah, if I go in - as you say, there's 32 things they have to solve?

Sean Falconer: Yeah, there's 32 different problems. People probably are familiar with some of these. There's game of life, like the queens problem. So you have a bunch of queens on a chess board and some of them are going to eliminate each other. How many queens are left over at the end of that? Some of these are kind of well-known computer science problems that you would run into if you've done a computer science degree, sum of primes and so forth.

Gregor Vand: Yeah. IPv4 addresses being number one. And we've got Bulgarian solitaire on there as well.

Sean Falconer: Yeah, cracking Caesar ciphers.

Gregor Vand: Well, that's pretty impressive from GPT Astra 6.2. Yeah, on my end. Yeah, the first one, kind of a fun one. But I mean, when I found this yesterday, it was at 60 points on Hacker News. And today it's at 800. I'm glad to see it's as popular as I thought it could be maybe, but it's called Button Sounds, a collection of professionally recorded button clicks and presses. It's just a really nice, fun site where this guy, Josh Comeau, I've probably pronounced that wrong. This was posted by Garang Tandon. And basically it's just a nice site where you can press buttons and hear button sounds.

This guy has recorded the click of a certain type of keyboard or a certain type of button. I think he claims that he made all these recordings himself. And then he's literally assigned them to buttons on the screen, and you can just click around. And there's a bit of like you can string some sequences together if you like as well. But yeah, I know that I'm not one of them, but i know people are really into their keyboards these days and the exact sound or click that it makes and they choose a special keys or types of bases for these things. I think it's maybe playing into some of that as well. But yeah, it's quite nice when you just get to hear the very precise sound that a button makes.

Sean Falconer: Yeah, that's fun. It's also a quite a nice-looking website.

Gregor Vand: Yeah, exactly. Yeah, he's kind of gone for the kind of like a - well, like a video game-esque. I don't want to say it's like pixel art because it's not exactly. But it's sort of video games of the 90s. Yeah, Game Boy meets SNES.

Sean Falconer: With TypeScript.

Gregor Vand: Yeah, with TypeScript, yeah. Yes, thank you, Josh, who created that site. That was really, really nice. What else did you turn up?

Sean Falconer: It's been a little while before we've been able to find one of these, but bringing it back, running Doom on a 3D printer. This was Batilia, I think, who's posted this. So wrote up a blog post about it, how it works. There's a little video, you can watch it. But essentially, the 3D printer has a little LCD screen on it that renders the game on it. And it has like a rotating dial that allows you to go control the person back and forth. And then there's like some random button that you use for like shooting.

But I think I read through the article, one of the biggest challenges was that there's only - it's an Ender-3 V2, which is a 3D printer, but there's only 256 kilobytes of flash and 48 kilobytes of RAM, which is too small for Doom's 4MB WAD file. He had to do a bunch of stuff to essentially scale down the graphics, remove a lot of - I think he basically turned them into just like single colors rather than being textured to shrink down the overall size of the game to make it fit onto this thing.

Gregor Vand: Wow. Yeah, I just watched the video. Yeah, it's pretty funny using the little dial on the printer. And like the frame rate, if you want to call it, that looks about five.

Sean Falconer: Yeah, it's not great. And then he didn't end up releasing the code because apparently it makes the printer run I think at extreme temperatures that are not really safe. So he didn't feel like it was in good conscience he could release the code for people to try it out.

Gregor Vand: Nice. Yeah, my final one is called bypassing iOS Safari's 60 frames per second limit to build web applications that feel native. This was posted by VinNX. Thank you for that. Yeah, basically this is the fact that partly on Safari on iOS as opposed to macOS, that basically unless you flip the prefer page rendering updates near 60 FPS flag buried deep within Safari developer settings on iOS, that WebKit limits request animation frame to just 60 hertz on a 120 hertz screen.

And what that ends up kind of manifesting as, they have like a really nice - lots of demos as well as the solution that they came up with. But if you run this on a Safari on iOS, they have like these side by sides and you can drag things around and start to see like, "Oh, yeah, you're right. If I drag this pointer thing, it doesn't feel smooth."

And it's interesting, I have noticed this. I don't have an iPhone, but I have an iPad, and sometimes I'm a bit perplexed by like why doesn't this feel smooth. Yeah, they effectively have rebuilt the controller that deals with this. And you can implement it in your own code if you want to basically then have very nice native smooth scrolling and smooth dragging of things on websites on iOS Safari.

Sean Falconer: That's surprising that they - because I feel like one of the things that iOS did so well early on was scrolling, at least in the native apps. It was far superior to Android and it took a really long time, I feel like, for Android to get scrolling that didn't feel really clunky. So I'm surprised that they hadn't really fixed this in Safari.

Gregor Vand: Yeah, I'm not sure if the article deals with it, but this is the why. Why has Apple done this? Yeah, not super clear. I mean, my Occam's razor on this is it probably affects battery life and this kind of thing. If you can eke out these little things where people are just doing weird stuff on the screen and it just like starting to rack up a lot of GPU time on the device, then that's how you can save battery life. But I mean, yeah, it's just one theory. But really nice article. And lots of interaction as much as the explanation as well. Thank you for that.

I guess this is us sort of at the end of the episode. We are cruising into the holidays, as we mentioned. What do we think we're going to see through Thanksgiving and sort of the festive period before we come back at next month? Sean, do you have any predictions?

Sean Falconer: Well, I think we're due for at least another major AI company scandal. I don't know that Jensen Huang is the last one that we hear for the year. So I think there'll be at least something else that's like a big headline. It's not very specific, but I think that we're going to have something over the holidays. And I was actually thinking about this, that it's almost two years to the date that Sam Altman was pushed out to OpenAI with all this stuff that's going on. I think it was November 17th, 2023. Or is that three years ago now? 23. Three years ago. Wow.

Gregor Vand: Wow. Yeah. And almost everybody forgets that, right? "They're like, "Oh, Sam Altman." And then they're like - yeah, that was a whole scandal.

Sean Falconer: Yeah, OpenAI almost - there was a wild weekend where it almost ceased to exist, basically.

Gregor Vand: Yeah. I mean, it's a wild prediction. But Amodei. Does something come up like the way that Anthropic is run - I mean, Anthropic have this very different governance structure, but commentary has been that now they're a public company. They might have to rethink it, but I think it's more like who's going to force them to rethink that governance structure. But yeah, I will probably go with you on this one. I think, yeah, there's probably something simmering in the background. I mean, I know some of the reporting I think has been a bit off base, but I think New York Times has been really the ones trying to really get the information out.

Sean Falconer: I wouldn't be surprised if there's probably going to - I don't think we're done with the Jensen Huang saga as well. I think the reporters will continue to dig there and they'll be - also with it changing the guard between the Republicans and Democrats, there's probably going to be some follow-up and things like that to some of the things that are potentially criminal in nature and stuff.

Gregor Vand: Yeah. Okay. So we're sort of going with another AI scandal and/or more scandal Nvidia, basically. Sounds about right. Yeah. Amazing. Well, yeah, obviously enjoy your US Thanksgiving, Sean. And yeah, I guess we'll catch up after the holiday season.

Sean Falconer: All right. Thanks, everyone. Thanks, Gregor.

Gregor Vand: Thanks, everyone.
