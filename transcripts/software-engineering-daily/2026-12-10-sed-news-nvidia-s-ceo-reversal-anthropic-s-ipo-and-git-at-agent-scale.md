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
  "transcriptSource": "transcribed from audio (google/gemini-2.5-flash-lite)",
  "words": 57680,
  "slug": "2026-12-10-sed-news-nvidia-s-ceo-reversal-anthropic-s-ipo-and-git-at-agent-scale",
  "summary": "This is the monthly SED News episode of Software Engineering Daily, hosted by Gregor Vand (of Supabase) and Sean Falconer. They cover Jensen Huang's resignation and rapid reinstatement as NVIDIA CEO, Anthropic's IPO pricing and slide below the offer price, a Microsoft outage where responders sent 11,000+ messages while diagnostics sat in fragmented systems, and a run of acquisitions. The main segment examines Git at agent scale — Anthropic replacing Git with an internal system called Scion versus OpenAI keeping the Git protocol and rebuilding the server side as Pando — plus Hacker News highlights.",
  "takeaways": [
    "Anthropic chose to replace Git entirely with an internal system called Scion, while OpenAI kept the Git protocol and rebuilt the server side as Pando — two competing answers to agents committing code around the clock.",
    "Jensen Huang returned as NVIDIA CEO with no succession plan in place; reporting cited by the hosts notes he still doesn't believe in CEO succession planning, and the company had 60 direct reports and no board chair.",
    "Gregor flagged NVIDIA's Singapore subsidiary booking roughly $20 billion in sales but only about $50 million in profit as a governance issue worth cleaning up.",
    "Anthropic's IPO priced at $83, touched about $115, and then traded below the offer price at roughly $82.79 — both hosts warn against buying hot IPOs on day one given the natural post-offer hangover.",
    "The Microsoft outage saw responders trade more than 11,000 messages while diagnostic data sat scattered across fragmented internal systems, a case for consolidating observability before an incident rather than during one.",
    "Sean noted AWS re:Invent's week-after-Thanksgiving timing means teams effectively have to plan around it whether or not they attend.",
    "The hosts' Hacker News picks included an AI model that beat Google's code golf record, a site of professionally recorded button sounds, Doom running on a 3D printer, and a workaround for iOS Safari's 60fps limit."
  ],
  "topics": [
    "ai agents",
    "infrastructure",
    "developer tools",
    "open source",
    "industry news"
  ],
  "guests": [],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# SED News: NVIDIA’s CEO Reversal, Anthropic’s IPO, and Git at Agent Scale

**Software Engineering Daily** · 2026-12-10 · 53 min · [Original episode](https://softwareengineeringdaily.com/podcasts/sed-news-nvidias-ceo-reversal-anthropics-ipo-and-git-at-agent-scale/)

## Summary

This is the monthly SED News episode of Software Engineering Daily, hosted by Gregor Vand (of Supabase) and Sean Falconer. They cover Jensen Huang's resignation and rapid reinstatement as NVIDIA CEO, Anthropic's IPO pricing and slide below the offer price, a Microsoft outage where responders sent 11,000+ messages while diagnostics sat in fragmented systems, and a run of acquisitions. The main segment examines Git at agent scale — Anthropic replacing Git with an internal system called Scion versus OpenAI keeping the Git protocol and rebuilding the server side as Pando — plus Hacker News highlights.

## Takeaways

- Anthropic chose to replace Git entirely with an internal system called Scion, while OpenAI kept the Git protocol and rebuilt the server side as Pando — two competing answers to agents committing code around the clock.
- Jensen Huang returned as NVIDIA CEO with no succession plan in place; reporting cited by the hosts notes he still doesn't believe in CEO succession planning, and the company had 60 direct reports and no board chair.
- Gregor flagged NVIDIA's Singapore subsidiary booking roughly $20 billion in sales but only about $50 million in profit as a governance issue worth cleaning up.
- Anthropic's IPO priced at $83, touched about $115, and then traded below the offer price at roughly $82.79 — both hosts warn against buying hot IPOs on day one given the natural post-offer hangover.
- The Microsoft outage saw responders trade more than 11,000 messages while diagnostic data sat scattered across fragmented internal systems, a case for consolidating observability before an incident rather than during one.
- Sean noted AWS re:Invent's week-after-Thanksgiving timing means teams effectively have to plan around it whether or not they attend.
- The hosts' Hacker News picks included an AI model that beat Google's code golf record, a site of professionally recorded button sounds, Doom running on a 3D printer, and a workaround for iOS Safari's 60fps limit.

<sub>Transcript: transcribed from audio (google/gemini-2.5-flash-lite). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Gregor Vand: Hello and welcome to SED News. This is the monthly installment of SE Daily where we look through the headlines, we tackle a bigger topic in the middle, and then we look at our favorite highlights from Hacker News at the end. As usual, it's myself, Gregor Vand, and I've got with me Sean Falconer.

Sean Falconer: Hey there, everyone. Hey Gregor.

Gregor Vand: Yeah, so we're recording this. Technically it's Thanksgiving where I am. It's almost US Thanksgiving where you are, Sean. So this is kind of the the holiday edition, I guess. We've got Thanksgiving and then listeners won't hear from us before Christmas. So this is also, I guess, like rolling into that whole holiday season. But yeah, as usual, many, many things going on since we last recorded. What do you take us for a quick spin? What have you been doing since we last called up?

Sean Falconer: Well, this week I'm actually off. And speaking of holidays, I'm taking sort of a holiday right now. I took the whole week off because my my parents are here visiting from Canada. So we have a whole house full of people. So lots of craziness going on. But then I actually take off Monday morning next week to head to re:Invent. As I'm sure probably people listening to this, by the time they listen to it, maybe re:Invent will be done. But they would have attended there. I have free talks that I'm doing there. But I don't know if things are bigger at re:Invent this year, but I feel like the number of things I've been invited to is just off the charts, unparalleled to. Like, you normally get invited to a lot of stuff. But I feel like I've had 50 dinner invites for like Monday night. Thank you, everyone, but I can only eat so many dinners. Like, there's been car races, golf trips, gambling, you know, celebrity chefs, like it's all on the menu right now. And I actually need to work some when I'm there. So, you know, trying to get in, get out. So I can only do so much. But I appreciate all the invites.

Gregor Vand: Yeah, always strikes me that re:Invent is this, it's almost less about AWS to be frank, and it's just about like a sort of a carnival for all tech people to come together. I guess at the end of the year as well. They seem to clearly book this out in this, I guess the week after Thanksgiving.

Sean Falconer: Yeah, they always do it the week after Thanksgiving. I'm assuming that someone at AWS got a deal, like 10 years ago, somewhere. Because running a tech conference, the first week of December is not, you know, typically like strategically the best time to run a tech conference. But at this point, AWS is such a big event and things like that, people are going to go. But if you're sort of optimizing for people to go, the week after Thanksgiving is probably not the best time to run an event like that. But yeah, here we are.

Gregor Vand: Yeah, and it's interesting because it sort of it throws off internally for us at Superbase, for example, like we have to like work around it basically. It's like, oh, these people will all be at re:Invent. Don't do it this week and so on and so on. So it's probably the only, I would say conference run by another company where I feel like, yeah, you kind of have to actually have it in your calendar whether you're going to it or not. Because then you have to kind of work around it and people say, oh, well, we're at re:Invent so either you're there or we have to postpone the meeting until the week after or so on, so on. So yeah, it's quite a big one on the calendar. But yeah, on my end, as a sounds like a lot of work going on until the end of the holidays, which is both fun and, yeah, just a lot to get through. We've got quite a few launches coming up. But I have managed to squeeze in quite a bit of GTA 6 time, which I was quite happy about. It hasn't involved like getting up at like the day of the launch, I got up at 5 AM because Singapore got it quite early because they were releasing it on the midnight of everyone's local time zone. Yeah, I decided to get up at 5 AM, play it for an hour or two, and then hit my 7 AM meetings. Which was pretty nice. I'm sure a lot of people listening have have played it. Yeah, it's just a and it's also got like a special thing to me where I'm from Edinburgh in Scotland, which is where it's made. I do have like high school friends who have been working on this and the previous games. So it was kind of nice to see them. We used to like grow up together playing like the original GTA Vice City. And then here some of my high school friends are literally releasing the new Vice City. So that's kind of fun.

Sean Falconer: That's really cool. Yeah, it's like a full circle. I think that's how I learned originally the various neighborhoods in Los Angeles was probably through GTA. I'm probably not alone with that. Oh, Venice. I know of that.

Gregor Vand: Yeah, there's a fun fact which is on the original Vice City, the golf courses called Leaf Links and that's actually a play on words. There's a golf course in Edinburgh called Leith Links and that was where they got the name from. So yeah. And then yeah, otherwise just managed competing in my first cycling race in two years. So it was nice to have something that's not tech related.

Sean Falconer: Wow, nice congratulations.

Gregor Vand: Yeah, been off racing for a while but it was a good marker to be like, right, let's let's train for this. And again, I think with you probably feel this as well, like in tech, it's very easy to get sucked into just always working. And so it's like nice to have this other thing to you've got family obviously. I don't have kids, but it's nice to have this other thing to kind of channel energy into that's not work as well.

Sean Falconer: Yeah. Right, so let's get on to the headlines. I mean, it would be remiss not to mention Nvidia since we last recorded, quite a lot has happened. We don't probably need to rehash most of the details, people have probably heard it or read about it. But the fact that Jensen Huang resigned as CEO and now before recording, he was reinstated as CEO. And I think that's just where we're going to kind of start things in terms of what does this really mean for the AI ecosystem in general? And what does this really mean for sort of corporate governance, FT reporting that Huang doesn't actually still doesn't believe in CEO succession planning. So this was, you know, something that had really come up when he had resigned, which was he hadn't put any plan in place, he had these 60 direct reports. The board didn't have a chair. So like basically kind of means who actually is the one in the room the people look at to sort of take the nod of approval, well, clearly it's him. They do have a chair now. But it's still slightly strange to see someone come back and say, no, I think that the way I was running this before was exactly actually how it should continue to be run. Yeah, what are your thoughts, Sean?

Sean Falconer: Well, I mean, why change if there's absolutely zero consequences to anything that you've done, right? Like it's just business as usual. It's crazy. I mean, I I remember when this first started, my wife and I had a conversation about it. And we both thought that he was probably going to get pushed out as many people did. In some ways, I'm not shocked that he found his way back in. But that have it happened as quickly as it did was was surprising. Um, but I mean, overall, of course, it's probably good for Nvidia. You know, you see what happened with their stock, you know, before and after. It's probably good for tech billionaires. But I think it's pretty terrible in a lot of ways. Like, I think people already have a pretty negative impression about AI. They have a negative impression about tech billionaires. And it just feels like sort of zero consequences of this is just unchecked power. I don't think it's great for women in the workplace with everything that's happening. Overall, like I don't think it's like a great situation. Like even if it helps the overall stock market, I think it's kind of a bad look for technology, AI, and Nvidia.

Gregor Vand: Yeah, I completely agree. I think, yeah, it's pretty disappointing to kind of see how he came back into being the CEO. I mean, I could imagine why they would still kind of keep him around as a very lofty advisor effectively. But yeah, it feels like as a company, it's not being able to take a bit of stock market pain on their own stock for like, I don't know, probably would have been a few months. But I think as we understand it's Trump who's organized this as much as the company has. But so it's the economic landscape we're in and political landscape that we're in as well.

Sean Falconer: Yeah, because of the way the company was run as well, where, you know, 60 direct reports, like all the things that you name, I think it's almost impossible for someone to be able to, there's no person individually, whatever you think of Jensen Huang, that would be able to run the company the way that he's done it. You know, he's a very much like a unicorn. It would take probably four people to do the job that he's doing. So it kind of creates a situation where even if there was overwhelming sense of wanting to get rid of them, move like pushing them out and change things, they'd have to be willing to ride like a negative stock market reaction to that for probably quite a while before they were able to put the right pieces in place and things like that. And a lot of companies just aren't going to be willing to do that.

Gregor Vand: Yeah, that said, like this does seem so the extreme example of when effectively the founder Jensen wasn't the only founder of Nvidia, but he's sort of the remaining founder and has obviously been CEO for a long time. And it seems like this is the extreme example of where the founder at some point just is not the right CEO for the stage of company. That this is like, you know, he could have become president or something else. But yeah, again, we can't rewind the clock now. We don't know how successful Nvidia would have been if the sort of more normal path would have been taken where you bring in a slightly more seasoned CEO to like run the company. Obviously, we've seen examples of that not work as well, like Apple when Jobs was sort of kicked out by a sort of very corporate CEO and board. And then Jobs came back and then products vastly improved. But then they did Jobs died. And then Steve Cook, Tim Cook, Tim Cook took over who was a slightly more staid CEO. But the whole point there was to like just become a cash machine. And now, you know, Apple's flipping back to kind of product mode. But I'm just wondering here if this is where Nvidia's moment needs to be more of the cash mode where they actually straighten out all their operations and processes. And, you know, there's been comments around the Singapore subsidiary where they do something like 20 billion of sales, but only make 50 million of profit, which just looks really bad on paper. Like there's something going on there. Why is so much flowing through this entity but no profits are made? So lots of things to clean up there. And I wonder if, yeah, I hope that they sort of put in a bit more governance for this one.

Sean Falconer: Yeah, I mean, Tim Cook was actually one of the names that was kind of floating around as a possible CEO replacement when Jensen was first removed because I don't know that he wants the job. But you probably couldn't find a better person that kind of has that experience of stepping into position of a CEO that everyone knows and is identified with the company that's in hardware. But he stepped away from Apple. I'm sure he's very happy. Not necessarily looking to take on and of course, correct whatever is happening in Nvidia.

Gregor Vand: Yeah. So another big thing, I guess in the last couple weeks, Anthropic's IPO. Lots of, I think, you know, we kind of known this was on the cards for quite some time. OpenAI, same thing. I mean, they're going to be IPOing at some point. But I think it's maybe not on ice, but OpenAI maybe just sitting out the sidelines a little bit longer given the market turmoil of the last couple weeks. Yeah, I mean, and Anthropic obviously got kind of caught up in all this. The price, we're not as financial analysts podcast, but it is kind of interesting, you know, it was priced at $83. Touched about 115, $115. But as of yesterday at least, it was actually below the $83 offer price. So $82.79 right now, I think.

Sean Falconer: Yeah, okay. So, yeah, it's not like we haven't seen this before, kind of like the classic pop in a tech stock. And you know, a lot of people get their very nicely money and cash out. Because I believe the time for which employees could start cashing out was actually pretty short. Like it was like 24 hours and then they could start effectively. So.

Gregor Vand: Yeah, and I think it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Sean Falconer: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in

Gregor Vand: on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these really hot IPOs immediately. There's going to be this natural hangover from the original offer. So.

Gregor Vand: Yeah,

Gregor Vand: Yeah, I mean, it's probably not always advisable to jump in on these
