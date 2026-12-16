---
{
  "id": "cc799c17a54f42be",
  "feed": "agents-and-engineers",
  "show": "Agents and Engineers",
  "title": "Reviewing the 4,000-Line Pull Request",
  "date": "2026-12-15",
  "published": "2026-12-15T09:00:00.000Z",
  "link": "https://agentsandengineers.com/episodes/0029-reviewing-the-4-000-line-pull-request/",
  "audio": "https://media.transistor.fm/ccf44dd1/d51c56bc.mp3",
  "duration": 4175,
  "description": "Allan MacGregor is CTO of LiORA, where he builds an environmental intelligence platform with science and hardware teams. He previously led technology and product at Humi through its acquisition by Employment Hero. He writes The Pragmatic CTO, is building Bloccs for declarative orchestration of AI agents on the BEAM, and has written two technical books on Magento development. Dan Gerlanc and Allan discuss how LiORA uses AI to prototype tools for environmental remediation while keeping people responsible for decisions about contaminated sites. Coding agents helped the small team produce more code, and Allan explains why stacked pull requests still proved hard to review. He describes StructPR, his side project for prioritizing changes, and how LiORA’s review agent uses feedback from the team. They discuss how directing agents changes the work of writing software, how junior engineers can develop judgment, and what product teams can learn from engineers embedded with customers. Allan shares why he built a Feedly replacement for himself and how an agent found users for a side project by offering to migrate customers from products that were shutting down. Full episode notes Transcript Chapters (00:00) - AI in regulated work (06:20) - When code output outruns review (10:45) - StructPR and the limits of stacked pull requests (16:05) - Liability and formal proofs (19:05) - Why working code still needs judgment (23:01) - Shared tools and skills at LiORA (25:35) - Trust and the shift from coding to managing agents (28:35) - Burnout and the changing role of developers (34:49) - Senior expertise and the junior hiring pipeline (39:05) - What it means to be a pragmatic CTO (44:41) - What executives expect from engineering (47:40) - Forward-deployed engineering at Palantir (51:05) - Smaller teams and the future of hiring (56:37) - Inference economics and open-weight models (01:02:37) - Personal software (01:06:23) - Using agents to find customers ⠀ Links from the show -------------------- LiORA StructPR Lean Postgres The Pragmatic CTO forward-deployed engineers TypeSafe Jev formal proofs The Pragmatic Engineer trunk-based development Cohere Thinking Machines CVE ⠀ Guests ------- Allan MacGregor Website LinkedIn GitHub X The Pragmatic CTO ⠀ Follow the podcast ------------------- LinkedIn Threads Instagram TikTok ⠀ Follow Dan Gerlanc ------------------- X LinkedIn Threads Bluesky",
  "transcriptSource": "feed (text/vtt)",
  "words": 11660,
  "slug": "2026-12-15-reviewing-the-4-000-line-pull-request",
  "summary": "Allan MacGregor, CTO of LiORA, joins Dan Gerlanc to discuss how coding agents let a small team produce far more code than humans can carefully review. He explains why stacked pull requests did not fix review, how he built StructPR to prioritize changes, and how LiORA's internal review agent learns from team feedback. They also cover human judgment in regulated environmental work, junior engineer development, and using agents for personal software and customer growth.",
  "takeaways": [
    "Allan MacGregor standardized LiORA on Claude and Claude Code under a business account so the team shares memory and context and avoids training on company data, with some shared skills for specs and safe data access.",
    "Allan built StructPR to group and rank pull request changes such as authentication, business logic, database migrations, and churn so reviewers spend attention on high-risk areas instead of reading a 4,000-line PR top to bottom.",
    "Allan says stacked pull requests did not make review much easier at LiORA because dependencies between stacked changes and weak GitHub support still made them hard to review.",
    "LiORA replaced CodeRabbit with an internal GitHub Actions review agent trained on the team's past PR feedback and a knowledge base of coding style and priorities; Allan says it worked better than third-party tools.",
    "Some LiORA engineers write detailed specs and architecture themselves before prompting an LLM, which Allan says worked better than direct agentic coding even though review remained painful.",
    "Allan warns against AI adoption quotas such as requiring every engineer to produce 6,000 lines of code per week, noting that at a 400-engineer org this would rewrite the codebase in about three and a half weeks.",
    "Allan says human judgment remains essential in LiORA's regulated environmental remediation work because contaminated-site decisions can kill people, so AI is used to prototype tools while people stay responsible for decisions.",
    "Allan described a growth agent that found similar tools shutting down and offered migration for their customers, which produced signups without him prompting that specific tactic."
  ],
  "topics": [
    "ai agents",
    "code review",
    "engineering leadership",
    "hiring",
    "developer tools"
  ],
  "guests": [
    "Allan MacGregor"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Reviewing the 4,000-Line Pull Request

**Agents and Engineers** · 2026-12-15 · 1 h 10 min · [Original episode](https://agentsandengineers.com/episodes/0029-reviewing-the-4-000-line-pull-request/)

## Summary

Allan MacGregor, CTO of LiORA, joins Dan Gerlanc to discuss how coding agents let a small team produce far more code than humans can carefully review. He explains why stacked pull requests did not fix review, how he built StructPR to prioritize changes, and how LiORA's internal review agent learns from team feedback. They also cover human judgment in regulated environmental work, junior engineer development, and using agents for personal software and customer growth.

## Takeaways

- Allan MacGregor standardized LiORA on Claude and Claude Code under a business account so the team shares memory and context and avoids training on company data, with some shared skills for specs and safe data access.
- Allan built StructPR to group and rank pull request changes such as authentication, business logic, database migrations, and churn so reviewers spend attention on high-risk areas instead of reading a 4,000-line PR top to bottom.
- Allan says stacked pull requests did not make review much easier at LiORA because dependencies between stacked changes and weak GitHub support still made them hard to review.
- LiORA replaced CodeRabbit with an internal GitHub Actions review agent trained on the team's past PR feedback and a knowledge base of coding style and priorities; Allan says it worked better than third-party tools.
- Some LiORA engineers write detailed specs and architecture themselves before prompting an LLM, which Allan says worked better than direct agentic coding even though review remained painful.
- Allan warns against AI adoption quotas such as requiring every engineer to produce 6,000 lines of code per week, noting that at a 400-engineer org this would rewrite the codebase in about three and a half weeks.
- Allan says human judgment remains essential in LiORA's regulated environmental remediation work because contaminated-site decisions can kill people, so AI is used to prototype tools while people stay responsible for decisions.
- Allan described a growth agent that found similar tools shutting down and offered migration for their customers, which produced signups without him prompting that specific tactic.

<sub>Transcript: feed (text/vtt). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Dan Gerlanc: An agent hands you a 4,000 line pull request and tells you it's ready for review. Where do you start? Today's guest has been working through that question with his team at LiORA, where faster code generation continues to compete for rare human attention. Welcome to Agents and Engineers. I'm your host, Daniel Gerlanc. Today's guest is Allan MacGregor. Allan is the CTO of LiORA, where he's building an environmental intelligence platform alongside science and hardware teams. He previously served as CTO and then CTPO at Hume where he led technology and product through its acquisition by Employment Hero. He also writes the Pragmatic CTO, a newsletter on engineering and product leadership. In this episode we also discussed why stacked pull requests didn't make review much easier for Allan's team and how they built a review agent that draws on their own past feedback. Why Alan compares coding with agents to moving into management and what that shift feels like for engineers who enjoy solving problems hands-on. And how junior engineers might develop the judgment they'll need to review AI-generated code. Enjoy the show. Allan, great to have you on today. Welcome to the show.

Allan MacGregor: Great to be here and thanks so much for having me. I'm really looking forward to this conversation.

Dan Gerlanc: You've worked a lot of your career in regulated and compliance heavy domains. How does that look today with AI?

Allan MacGregor: uh okay, great question. And yeah, I mean I've been doing this for now nearly 20 years or around 20 years. God, I'm feeling old. Yeah. uh

Dan Gerlanc: You and I both.

Allan MacGregor: and uh a lot of that I did work in adjacent to equ regulated industries. The last two jobs, including the the one that I curr currently work for, are on heavily regulated in the industries. So 18 Yeah, nine eighteen, nineteen months ago I was working on Canadian payroll. Uh so lots of money m money movement, lots of fintech kind of regulation, which in Canada is kind of nuts. Uh it's one of the most regulated environments uh in the world. Have you asked me that question about AI at that time, I would have pushed back really hard because I didn't trust it enough. Today, I think that all the improvements that the models are having and um what uh in line the industry working in. I think there is a good opportunity for AI working in the regulatory industry, but you have to be very careful. I don't think the and I in general I don't subscribe to the whole idea of letting the AI fully take the wheel and uh you're just there for the ride. Um I think you can do quite a bit with it, uh but there is a point where um humans need to be in involved in the loop, right? Humans in the loop uh is still very much a thing. Um, the industry that I work in right now is uh environmental remediation. So we're working with regulators, and this is not uh well you got it wrong, like uh SOC2 it's like oh the you did bad and like you get a slap on the wrist. We got it wrong, whatever the AI is producing, and people could die, right? Uh they like contaminated sites kill about two million people a year across the world. Uh so we really need to be right every single

Dan Gerlanc: Yeah, I I I live in New Jersey, so we've lots lots of contaminated

Allan MacGregor: Yeah.

Dan Gerlanc: sites.

Allan MacGregor: Uh my CEO likes to use this as an analogy. You're probably closer to a contaminated site than a warm uh Walmart. Uh this they're just so common, right? Gas stations, industrial parks, parking lots, like tons of places where gas spill or some kind of chemical spill. uh San Francisco's also pretty bad apparently. Uh like there is tons, tons, tons, tons. Um but yeah, that uh that said, we are we found a really powerful case or uh use for AI and the way we work is it has allowed us to really quickly develop a lot of product, try a lot of ideas. The oil and gas industry is kind of A bit set in their ways, right? They they have a certain workflow. They there's not a lot of incentive for, at least in Canada, to try new tech. Uh so they're kind of, hey, it's a spreadsheet, this is the way we'd always done it. Uh and we we've been able to use AI to quickly prototype, try a lot of ideas, figure out different ways to give uh the people that are making decisions about, hey, do we excavate, do we remediate, do we close this out, do we leave it alone? Um A lot of information that typically would be very difficult for them to get access to or would take a lot of work to uh for them to compile themselves, right? So and that's what we've been building and AI has been very, very useful uh for quickly trading that away. Um yeah. Um it comes to with a cost, like the the amount of uh toil that I'm seeing on my team is pretty Pretty interesting as well.

Dan Gerlanc: From working with AI as opposed to in the pre I era pre AI era, you would say?

Allan MacGregor: Yeah, so two things sold true, right? So uh my team is fairly small at LiORA. We are about uh seven people, six developers, one uh scientist that is working on the groundwater models. We do we do pretty cool things with simulating water underground and how it's moving. Uh but so it's a small team. Uh the output of what they've been able to do, um we didn't start using AI until seriously for coding. until I would say middle of this year. That's when the entire team we had an off site. We all got together, we started experimenting, we play with it. Like we learn as a group okay, here's how we are gonna engage and use it as part of our workflow. I could

Dan Gerlanc: Like June, July 2026.

Allan MacGregor: Yep. We were using it before for like in research and I was using it heavily for prototyping and putting like uh prototypes for going over with customers and stuff like that. But the team in earnest was not using it for direct coding, opening PRs, building features until June, July of this year. And I track like the output of the team and it skyrocket. Um but the the thing that and I think this is a very common problem for everyone is okay cool. We can produce a lot of code, a lot of PRs, build a lot of features, but that first uh part of the workflow that is producing all those inputs, the rest of it is pretty broken. Like the way we like you code review, the way you uh check in the right tests, uh even like uh it it's no surprise that uh GitHub right now, they went down to now they're up to a single nine of availability. 'Cause they're just constantly getting fumble by the volume of PRs, changes, pushes that they're they just cannot keep up with the scale, right? So um and that also is reflected on people on my team and other teams that I talk to, right? So I have developers that they're literally I wanna read every single line of code that's on the PR and understand it. That that works great when you're dealing with other humans and the context is like, oh, four hundred lines, okay. Probably gonna take a couple hours, but you can do it. Versus agentic coding is like, well, here's a 4000 PR. Oh, don't worry, I broke it down into uh a stack PR, so it should be more manageable. It's really not, right? So I see a lot of struggle and toil with that. Um And people are also removed more removed from the creation process, right? Writing code is thinking and reasoning about the problem, and now you're prompting. And yeah, you're given specifications, you're given direction to the model, but you're still the it's not the same. You don't get into that state of flow, you don't get to reason about the problem in the same same way.

Dan Gerlanc: Yeah, I think that last part is definitely a challenge 'cause you can really exceed your understanding of the problem more quickly than the agents can write code.

Allan MacGregor: Well, i I mean, we both we already established that we are both old

Dan Gerlanc: Mm-hmm.

Allan MacGregor: guys, right? So the the the loop of development was okay, cool, we have a feature or a bug that we're trying to solve. You start with an idea. Okay, this is what I think is probably happening or needs to happen in the code. You write that, maybe you write some tests, although people never wrote as many tests as they say they did. Uh run it, test it, it failed or work, and then you get that little piece of feedback, right? So that development loop that we had manually, uh uh, which also produced dopamine, right? Like it's it's you're solving a puzzle, you're challenging, you're failing, you're solving that problem, and like you're getting all that. And as you're doing that loop, you're reasoning about the problem. That's all gone. Like you're like uh you're not writing code anymore, you're working with an LLM, you don't see a lot of the steps that are there. So um I there's a there's a bunch of people uh ah That are really, really struggling with that. Um and I do worry uh about how we are gonna be uh as a professional, right? So f two years from now, five years from now, like when you everyone is that removed from the code, what happens? You really don't understand it. So where do we end?

Dan Gerlanc: How have you been dealing with this within your team? Like what what

Allan MacGregor: Ha ha.

Dan Gerlanc: is the like what is the strat what is the remediation or mediation strategies for existing in this agentic world?

Allan MacGregor: Well, um ah we are trying a bunch of things. As I said, I don't think anyone has really solved this a hundred percent. I think peop people are trying. There is a lot

Dan Gerlanc: And it's changing so fast too that it also is is uh yeah.

Allan MacGregor: It is changing it is changing incredibly fast. It seems like every couple of weeks there is a new model, something new. Um I well, so okay, let me let me break it down. So there is uh a couple things that I tried. So I do have a side project called StructPR and that was me trying to okay. We're not gonna necessarily change the way AI write code, but at least we can make it more sensible for people to review, right? Like the thing that is becoming uh uh very scarce and expensive is human attention. You only have so much bandwidth uh and focus to review code. So okay, let's assume that we cannot change the 4,000 line PR. But the in those 4,000 lines probably 10-20% is worth actually reading by a human. Like there's a lot of scaffolding, there's a lot of templates, there's a lot of stuff that If it goes wrong, who cares? Like it's fine. But how do we really like that? So I built this project to try to, okay, let's take the PR, uh, let's do some analysis, break it down into what are the areas that are important. So group it, right? When you go to GitHub PRs, it's like, here's a list of files and diffs and good luck figuring out. Like just read from the top to the bottom and good luck, right? So there is not a lot of like tooling uh or help. uh for the code reviewer. So that the StructPR what it does is like groups them, ranks them. So hey, here's all the authentication changes, here's all the business logic changes, here's all the database migrations, uh, here's things that keep changing. So just to try to help uh the redirect the human attention to where it really needs to. So try doing that. Still running that project. Uh

Dan Gerlanc: How does it gener how does it does it use AI to classify the different parts of the PR or how do you actually organize that?

Allan MacGregor: Uh there's a bit of s there's a bit of secret sauce there. Uh I try to build as much deterministic rules into it. Uh 'cause you'd I don't want uh well AI reviewing AI or AI classifying it's your it's a bit of a problem there, but uh

Dan Gerlanc: Who watches the who watches the watchmen? Something like that.

Allan MacGregor: Something like that. I am trying to use uh Type uh uh Safe uh Jev uh because it's a little bit better

Dan Gerlanc: Mm-hmm.

Allan MacGregor: to build a rule. So I'm testing a version of that right now and uh it's not really used yet, but uh it's looking promising, uh just as as a better classifier, which is really what it does well. Um

Dan Gerlanc: And and from a a cost standpoint as well, ver fast and relatively inexpensive, yeah. So

Allan MacGregor: It is really cheap. uh That does help. Uh that definitely does help. Um, so that's kind of an answer. Uh anyone can try it right now. Like there is a way to preview a PR. So if you

Dan Gerlanc: Mm-hmm.

Allan MacGregor: have a public PR, it will do the classification. Um so that's one. Um

Dan Gerlanc: So are you using that internally with your team currently? Oh.

Allan MacGregor: Not yet. Uh because we try well I tried a little bit, didn't help the team because okay. We tried stacked PRs uh as an example. Okay, well we're gonna break it into PRs that are about four hundred lines of code because that's what typically people can hold in their head in terms of context. Doesn't really work because there is some interdependency between the stack, uh GitHub. It's a little bit better now, but when they launch uh support for stacked PRs, it really, really suck. Um, it's it was not easy. Um, it's been getting better. Um, so we tried that. Uh we try uh well the team has tried a couple they're have tried to build a couple things, their own harnesses, their own tooling. So I have a couple people on my team that prefer to do the specification handling. Okay, so I'm gonna here's exactly what I want. how I want it architected, all the key points, and then feed that into the LLM and create that code. Uh

Dan Gerlanc: So they'll write the spec themselves ahead of time with without an LLM helping.

Allan MacGregor: And that gets uh I think that's been working better. the PR review is still still painful. Um, 'cause it's hard to it's hard for the particularly a lot of the stuff that we do, um because of the regulatory environment, because of how what's the like science part of it, right? So you have to really spend a little bit more time reasoning about it. Um There's some stuff that is heavy in statistics, heavy in math. Uh so we're still experimenting with that. Uh we're we're still trying to find the best solution. I I think that's true for every single team right now. I don't think anyone, even like the big labs, uh have found a solution. Although who who was it? Is the uh Claude team? Uh that Claude code is pretty much written by Claude code and they're kind of hands-off. So I don't know if I've ever I'll

Dan Gerlanc: Yeah.

Allan MacGregor: ever get to that point personally, 'cause that uh to be fair, uh to be honest, it scares the shit out of me, uh that point.

Dan Gerlanc: But yeah, I mean also for Claude Code, I mean I guess uh there are mission critical things, but they're also not taking they're saying, hey, this is AI, you should be checking this too, right? It's not just don't just accept what Claude is telling you. the responsibility still lies with the user versus if you're writing

Allan MacGregor: Oh.

Dan Gerlanc: science based code or th like that. I mean you I think well with AI you own the output regardless of whether and a model wrote it or you wrote it at the end of the day as I think at least

Allan MacGregor: Well we yeah, we own the output and we own the liability at the end of the day. But uh yeah, I mean uh that'll be an interesting problem in the future. Uh 'cause w if AI is writing all the code, all the tests, doing all the checking. Is there like where are we where are we placing the ownership and the liability? Um so uh I don't know. Um the other thing that I've seen people trying a lot that I don't think I'm gonna try anytime soon is formal proofs. If you're looking at at it right now, uh there's a lot of conversations about Lean and formal proofs for testing code. Um I don't see how that really I mean I'm not an expert, so anyone that is watching this and wants to uh crucify me on the comments uh because i got this wrong feel

Dan Gerlanc: Mm-hmm.

Allan MacGregor: free. Uh I don't think lean is really uh the answer here because it's not gonna be what like it's not gonna apply to every single piece of code. And I don't know if you ever look at lean proofs, but okay you have this four line function. Here is the 60 line uh lean proof that goes against that function. So it just not I don't see how that is the answer. And if you're gonna let the LLM write the lean proofs We're back to square one of the problem of like who watches the watchers, right? Like are you really t test uh or sorry, tr uh trust the lean proof um that the LLM generated.

Dan Gerlanc: Yeah, I similarly agree that maybe there is some part of the software, like if you've got some well-defined state machine that you already know that this is how it should work in your domain, right? Or then maybe you could do that, or in building the proof, maybe it would require you to define undefined parts because it's try it's not succeeding. But outside of those fairly narrow circumstances, I'm I don't know how useful it it would be, right? Because at some point someone needs to say this is actu actually how it should work. Like you can't just make that up. Or you can, but it might not be what you think it is.

Allan MacGregor: Yeah, I mean yeah, a lot of people are kind of like uh cutting corners and like the whole vibecoding deserves some of the hate that it gets 'cause uh there's a lot of projects out there that are oh boy, uh like security nightmare uh happening. Um what was it? A couple of months back I found one of like there's this directory is where you can list your startup project Uh link it to Stripe and self-report MRR, right? So it's kind of bragging great. So I'm making 150 MRR amount. Great. Um, I found one of those ones that had very lax API access. So I have a database of 8,900 and change uh tiny SaaS products. And so I went and did a very light audit from the outside, and the amount of projects that They look kind of polished, they have nice landing pages, but have like um security holes big enough to drive a freaking tank through is pretty concerning. I I published a couple audits, I reached out to a couple people, I found one with uh database open to the internet, unencrypted password, in unencrypted API keys from uh third party services. It's like there are so many of those, right? So again, like uh Yeah, I can write a lot of working things but human judgment, expertise, knowing what you what are the important things, uh, is still very relevant. And we're kind of like I don't know. I I worry about as an industry that a lot of the that knowledge and skills is kind of gonna get a little bit lost or um yeah. Atrophy for lack of a better term.

Dan Gerlanc: Yeah, I I mean person like personally I know a lot about Postgres. like

Allan MacGregor: There you go.

Dan Gerlanc: one project I was working with, I've looked at LLM generated Postgres code and like some of the functions or things it was using, I'd be like, Yeah, this is something in standard if you were doing this From someone who knows about Postgres, you'd never want to do. Like you don't want to write a stored procedure that has loops or things like that.

Allan MacGregor: Ha ha.

Dan Gerlanc: and yeah, you can encode that stuff then in later. You could build skills and things like that. But in the first place, you need someone who actually knows these things.

Allan MacGregor: Yeah, because the LLM is not gonna give you that that part, right? Uh I mean, unless you're you know what you're looking for. Um being very vague without naming names. Uh funny enough on Postgres, I actually uh uh heard about someone, uh knew that uh computer science, not a programmer, but needed to access uh data from a database. And so okay, Claude, give me uh give me a query where I can get all this information, like look at the table structure. Um That query, which was read-only, uh supposed to be read-only, somehow managed to lock all the tables. Which I didn't again, I'm not um a Postgres expert like, ah, I thought you couldn't do that, but uh

Dan Gerlanc: Uh huh.

Allan MacGregor: just without read queries, it's like, well, that's interesting. So the and I I had this conversation before, I think the LLMs, as capable as they are, who's driving still matters quite a bit. You're gonna get as much mileage uh as the person that is driving and prompting the LLM. Yes, the skills helps, yes, and plugins help, but like it you need to like the pi the person that is using it's still very, very relevant to get uh the best resort the the sorry, the best result possible.

Dan Gerlanc: Yeah, do you see this or how do you manage this kind of within a team or do you think this as being something that is addressed? Like, do you g go and take like a team that's starting to use AI, be like, all right, we're gonna walk through with everyone here's kind of how we set our skills up or do we ha have a standard kind of harness that we're going to use.

Allan MacGregor: Um we limit it to standard harness. Like uh we use Claude Uh and the team has we try Cursor with the people that were starting different models, we try ChatGPT because of the nature of what we like I I personally for for myself uh I'm liking Astra more and more. Like it's it seems to be better uh some of the tasks. Uh although there's a bit of always like a arms race between those two labs. Uh but uh for LiORA because of both give you the same kind of business guarantee. We're not gonna use your data for training. We're not gonna steal your stuff. Uh so we are all in Claude, we use Claude code, that's where the team has settled. Uh it's a lot easier to standarize at that point. Same set of skills. Uh it is all under the business account, so it has the advantage of sharing the company mem memory if you're using Claude.ai um So which I think that's way more important in some cases, like just having that centralized understanding and memory and context about what we built, versus uh I don't know, eleven, twelve different uh individual Claude uh AI accounts.

Dan Gerlanc: And you have standardized skills or

Allan MacGregor: Some. uh We have some for like uh setting up the uh specs and that the team has tried. Uh we have some for accessing data um that we have uh also extended to uh the science side of the the organization. So they're not uh programmers and every now and then need to pull data sets and do that. It's like okay. We we traditionally would build APIs, maybe a little app where they can do the data, or you are working with Claude already. Here is like the instructions, let your agent pull from uh the database in a way that is safe. Uh it's not gonna take anything down, uh, and that we can control. So we done that and it's worked well.

Dan Gerlanc: mean you've mentioned, I mean, one the code review side being a challenge. What do you think have been the biggest I mean other than pr increases in productivity, kind of the biggest challenges in ongoing adoption?

Allan MacGregor: Um by my team.

Dan Gerlanc: Yeah.

Allan MacGregor: trust. Uh uh there is still that again. My my uh my team is an interesting mix of people that have been doing this for as long as I have a little bit in between and a couple people that are a little bit more junior. And one thing that I found very interesting is seeing every single one of them going through the journey of like trying these tools, right? So Uh there is someone that is like an old man like me, he's like, ah, this I don't like this, this is bullshit, it's all hallucinations, and they're very much uh resistant. And okay, trying a couple things, can try on a couple things, and uh find a little bit better, a little bit better. I wouldn't say they would be uh even today AI evangelists or like fully on board, like they're using the tools. Um I see like the biggest challenge is probably the same challenge. That I have, which is you get a lot more tired uh working with this tool. Like they're they're doing great work, they're producing good work, uh, they're gauging with the the LLMs, but I don't know. When when I started my career and like uh for the vast majority of my career, even if I was working like long hours overnight, I still got that little reward from that. Okay, I solve it as the deploy to production. problem fix. Uh and you don't get that. And like I'm seeing in and and those people that are wired like me from my team where it's like, yeah, I solved the problem or the LLM solved the problem. I still I'm very tired. I'm gonna go do some pottery or some other stuff and like fuck this. It's like

Dan Gerlanc: Huh.

Allan MacGregor: it the the because you don't get that uh like reward. It's like you're constantly just putting the effort, putting the attention or waiting for the LLM and you don't get it. So I With LLMs, I haven't had that much of a problem because I already made that transition when I started managing people. It's it's exactly the same thing, right? So I no longer get to solve the problem the same way I did it when I was an IC. I'm working with my team, coaching, like giving instructions, unblocking them. And um one of my favorite lines uh to describe the new state of reality is like to every single developer out there, congratulations. You just got promoted to manager. Which is Not that far off, uh, if you're doing your code with uh LLMs. It's like kind of that same um uh distance from the problem. Yeah, that makes sense.

Dan Gerlanc: So do you think ev we're just in a new world now where everyone's more tired or more stressed all the time in managing AI?

Allan MacGregor: Um, I think there's I think that's happening quite a bit. Uh I think a lot of people so let me break it down. I think the genie's not going back in the bottle. For better or worse, like it or not, LLMs and AI is gonna be part of like the software development and like the way we work. Um I don't think that's unless every single major Frontier lab collapses or the economy completely crashes, or like something like drastic like that. This is here to stay. um We haven't figured out the how the workflow and the way to engage with the tools needs to look like. uh So a lot of the things that we did for the software-development life lifecycle with humans, like we talk a lot about PRs, uh not go not it's not working well enough uh in this new reality. So we're gonna see a lot of changes in the next coming years. I laugh 'cause uh you see a lot of the things that are all become new again. Oh where are waterfall or spec driven development or uh uh I saw someone make an argument to go back to trunk based development. Oh we don't need branches anymore. We don't need like PRs, It's like fuck's sake. Um so uh the

Dan Gerlanc: Yes, it's like it's using subversion again. Yes.

Allan MacGregor: I know, it's like a

Dan Gerlanc: Yes, it's also it's like, no, don't make branches because it's too expensive. So it's always just going to main. Or or CVS, yeah. Yes.

Allan MacGregor: Um yeah, so there might be that change. Oh CVS, yeah. Uh what was the SVN? Tortoise SVN? Yeah, yeah, yeah.

Dan Gerlanc: Yeah. The Windows client, yeah. It's Tortoise SVN, yeah.

Allan MacGregor: but that might become a thing again. Um the other thing that is gonna be true is a lot of people right now that are software developers are not gonna survive. They're they will eventually burn out and leave the industry because not everyone will be able to. Uh and you really need to change, right? It was like the same way that again, uh I make this comparison because it has the same feeling to me. Uh when I like not all developers are uh ah cut out to become managers because you you you're the way you engage uh and how you get satisfaction from the work completely changes, right? Uh it's the same thing. It's literally the same thing with LLM. So uh unfortunately A lot of people now in this case we're not gonna have a choice. It's gonna be the way that the the industry works, I think. Uh so that will push a lot of people out or a segment of people out. Um the other thing that we might see is uh the job several roles kind of collapse into one. Uh so do we really need coding, product managers, and designers as part of the stack right so your typical pod of engineers you had front end, back end, product manager, and you had like typically a floating designer, right? That was the traditional, traditional model. Do we need all of those roles anymore?

Dan Gerlanc: Probably not. I think uh I mean I think there's less definitely less specialization that you need relative to historical necessity, right? Like it didn't make sense to specialize in back end and front end, because you're always gonna be kind of behind in one of them. Like you just you can't be an expert in everything, right?

Allan MacGregor: Well, n yeah, and that is true. And now that that's changing quite a bit, right? So I mean, the whole backend versus front-end developer kinda went away or for a w like

Dan Gerlanc: Yeah.

Allan MacGregor: a long a while ago. Uh but now um maybe what we have in in store is more of a product engineer, uh where they're we don't need a pro a dedicated product manager when like that and I this is uh an actual a back and forth I keep having with A friend of mine that uh he's more of a product person and like uh chief of product uh product officer is like is like, well okay, we don't need software engineers, product people can do the software them well. I was well, we don't need uh product people that be like the engineers can do the discovery, the interview, the research, the prototype in uh with all the LLMs

Dan Gerlanc: Yeah.

Allan MacGregor: and do the coding. So who's uh who's gonna win? Who knows? Maybe it's gonna be a mix of both, maybe neither. Um but I I I think we will see that. type of change in the industry if it's not happening already.

Dan Gerlanc: Yeah, I think it's gonna push more towards product s are like forward everyone's kind of a forward deployed engineer by default. But uh unless you need some I mean the parts I think where you still need to know what you're doing is like if you need to do infra things that aren't like uh not Heroku like or like Vercel like like

Allan MacGregor: Mm-hmm.

Dan Gerlanc: if you need to deploy stuff on AWS, yeah the agents can tell you what to do, but the the mistakes are subtle if you need security, right? Or uh so that part I still think I still think there's areas where having the knowledge is kind of is remains important, at least I've seen that I've seen.

Allan MacGregor: Yeah, I well, uh I will agree and slightly disagree there 'cause I think LLMs can actually do a pretty good job setting up AWS and like it's uh you can do pretty much everything with AWS CLI. The problem is you how do you freaking hell you know if they did a good

Dan Gerlanc: Yes. That's a they

Allan MacGregor: Cause

Dan Gerlanc: they will do a good they will make it work, but the

Allan MacGregor: Mm-hmm.

Dan Gerlanc: qu uh uh

Allan MacGregor: Yeah, and uh that is I think I think the what we also see is there's gonna be a certain type of uh roles for like senior people that are gonna be incredibly valuable. Uh 'cause that expertise is not getting replaced. Um we're not building more seniors, right? A lot of like in the last two, three years, the junior market has really, really slowed down. Um I I said the story a couple of times, but one of the universities uh local in Canada that has a it's widely regarded as one of the or if not the best university for engineering Uh it's having a really hard time placing uh people for um internships. Like really, really struggling. Like they I think for the first time they're under fifty percent uh placement and But what I heard is that they're getting that desperate that they're willing to pay or subsidize the placements just to get the students in. Um and I talk with plenty of people in the industry, both in the US and Canada, and no one is hiring juniors, or very few people. Um so older guys like us eventually will retire, hopefully sooner rather than later. Uh ah and uh who's replacing? that knowledge, like who's replacing that experience? Who's replacing uh uh like all the scars that you build over the years and like here here is why we don't do migrations this way, because so on and so like LLMs don't don't have that context. Um so I do worry a bit about that. Uh we might see a lot of I don't know, what's the the the right terminology? More s unstable software worldwide.

Dan Gerlanc: Yeah, and I mean I wonder it's it's do the L LLMs just get better at a handle these kinds of things, right? Like they compared to a year ago, eighteen months ago, like I mean, I think most people weren't using LLM for coding prior to Opus 4.5 or October, November of 2025 But like compared even compared to then the increase in quality is pretty significant. But at the same time they can't Right. There you still need to know, I guess, what the space of your problem is. Like what are the important engineering trade offs? Like an LLM might be able to walk you through them at some point, but at the end of the day, you need to be able to reason about that, or I I think still at least I could be wrong.

Allan MacGregor: No, I I I think you're right. I I if I had to I think judgment will be at a premium in the upcoming years. Uh 'cause I don't think like LLMs will have a ceiling. Uh like the technology can't like this is why I don't believe the AGI and ASI bullshit, 'cause like you can only get so much uh of that. They can be really, really good and I think we'll see improvements. But we're eventually gonna hit a ceiling, uh, with the current technology. Uh and they don't know what they don't know, right? Like LLMs for all the capability as good as they can get the code, they don't have context of time, they don't have context of estimates, no understanding of the physical world, Like wasn't the um uh uh FAA issue, uh uh like the underlying like there was other parts of the infrastructure that couldn't keep up with the traffic that the new system was producing, right?

Dan Gerlanc: Yeah.

Allan MacGregor: Like that probably a human architect would have picked on that. Hey, we probably should upgrade uh this other parts of infrastructure or have a rollout. There is gonna be a category of things where I don't think L LLMs will be able to replace us. Now, on the opposite of that, if your job was building Shopify themes, you're probably fucked. Uh but there is a certain level of expertise that I think uh it will be. Very, very difficult, if not a lot impossible for all the LLMs to replace.

Dan Gerlanc: So you have a newsletter, The Pragmatic CTO.

Allan MacGregor: Yeah. Yes, I do.

Dan Gerlanc: Uh what what what does it mean to be a pragmatic CTO in the age of AI?

Allan MacGregor: Uh don't be too optimistic. Don't be too pessimistic about these tools. Try a lot of things. Like the best advice that I can give people with any of this stuff, LLMs, any of those models, play a lot with it. Uh like try a lot of different things. Like, um, I don't know, this was before the rec the we started recording, but like I I've been trying like building an executive assistant uh using uh ChatGPT and one other models on a little bit of homegrown stuff and has worked really well, like reach out to book the podcast, coordinate, do a lot of the work uh for that. try to use it as much as you can without being uh there's a lot of I hate the term, uh but AI psychosis. You see it a lot. Go to X and it's like people is like, well this is a great thing's well no it's n not and there is nuance and it can be useful. But it's not solving every single problem. Uh so it's finding where it works, where it doesn't, and knowing how to apply that. It's like the same thing with every single tool. Like every language, every single stage that we gone through in the last 20 years of building software is kind of the same thing. It's like you have to have that level of pragmatism to know where where to apply it, right? I'm never gonna get like um I don't know, AI writing a book for me, because no. It's slop, it's bullshit. Uh I did exercise trying to write articles with AI and they they're terrible. Uh and there is so much prompting that you can do and it will never work out. So that experiment, yell, don't do that. Um they're useful for research, so I'm gonna keep doing that, right? Um they've been really useful, for example, for building software. I just killed my Feedly Pro Plus subscription, uh, because you know what? I can probably build this better. to my own specifications and I did. It took me two days to replace it. So I don't know. Does that make sense? Like you have to play. Uh you have to experiment with those tools. Uh 'cause here's the fun part. No one has really figured out how to best use them.

Dan Gerlanc: No, yeah, I think uh I imagine being within a very large organization, like if you're far, far away from the coding, that it's that's even more important because versus in smaller organizations seeing you probably as a CTO actually now have you can write some code actually more than maybe you would have before. Uh

Allan MacGregor: Yeah, uh my team doesn't like that and they've been incredibly brutal. They will eventually watch this, but uh they keep me honest. Um one fun thing that we did, um, just to give you that, is we we tried tools like CodeRabbit where like it's doing the agentic review and uh I found CodeRabbit um not very good. Uh it was always very defensive. Much setup and prompting as we get, it just created noise. Uh so what we have now is we have an agent that runs on the uh GitHub Actions uh with the code review and it's trained on the feedback from all the PRs that the team did. Right. So the actual feedback from my team is like, uh, you probably want to use this

Dan Gerlanc: Mm-hmm.

Allan MacGregor: syntax or like this version, or like no, this is not the way we do things. That all gets recorded and there's a knowledge base that goes alongside with the project that the agent referenced. So

Dan Gerlanc: Mm-hmm.

Allan MacGregor: Now we're getting feedback that is based on the coding styles, what the team considers important, what we care and didn't care, don't care about uh when building the code base. That has worked better than any third-party tool uh out there. And on the pragmatic side, because you're you you mentioned a lot of short I there's a lot of people right now that are really falling on the FOMO of uh AI and Like I I roll my eyes whenever I see a company that declares themselves AI first. Uh I know of a very large organization that has gone the the leadership has gone pretty nuts. Uh at some point every like they have a large software team to begin with, like three

Dan Gerlanc: Mm-hmm.

Allan MacGregor: hundred, four hundred people. They mandated every single software engineer needs to use AI starting today, and they need to be able and they put a quota on lines of code that the team had to produce using uh AI. eh

Dan Gerlanc: It's not it's not gonna go well. Well.

Allan MacGregor: Uh Well, it didn't make sense from the get-go, because I think someone did the the math internally. It's

Dan Gerlanc: Right.

Allan MacGregor: like, okay, so you have 400 engineers, you want 6,000 lines of code a week per engineer. Cool. It will take three and a half weeks before we rewrite the entire freaking code base. Uh

Dan Gerlanc: Yes, you're just gonna end up generating, deleting it all, writing more code. Or or all your or you can write infinite tests, right? Of the same nonsense. Yeah.

Allan MacGregor: Yeah, so i I I think uh I I try this is what I was going with pragmatics, like don't do things for the sake of doing them, like think about what you're getting. Uh what's the value of the thing, right?

Dan Gerlanc: Do you think it's harder to be a CTO today with AI?

Allan MacGregor: Ha ha. Oh, that's a good question. Um In some ways, um in some ways can be a little harder. Uh in some ways uh I think can be a bit easier. Um my like I I I have a lot more ability to uh solve some problems, build some tools that typically I would be lacking. Like uh the executive assistant is a pretty good example. It's like okay, I had executive assistants before. Uh uh this AI version is the best one that I had that beats even like the the ones that I had paid. Um so the it's a little harder in some ways because like your board, your executive team is well, why why don't we doing things faster? Why aren't we not building more product? Why are we not doing more things? Um uh and I haven't run into this, but like imagine the CEO that now has access to Claude and the code base and oh well I built a feature. Why do you guys not shipping it? I was like, Well, 'cause it's garbage and like we don't

Dan Gerlanc: Yeah.

Allan MacGregor: want to take them this So the it makes that kind of things a little harder. Um um it could the other thing that I I haven't experienced this, but I heard. Um middle management I think is the one that is feeling the the pain. So your directors, VPs, engineering managers, uh I think uh The Pragmatic Engineer, like that newsletter, uh He had a pretty good article a couple it's gonna be a couple months now. Uh there's a bit of an exodus happening at those levels because a lot of them are getting stuck on companies that are going through FOMO. So all their their work

Dan Gerlanc: Yeah.

Allan MacGregor: is like, go beat your engineers because they're not using AI enough, right? So people

Dan Gerlanc: Yeah.

Allan MacGregor: are like, Yeah, this is not what it's enough for.

Dan Gerlanc: Yeah, I think he had also there m might have been a Pragmatic Engineer newsletter about some challenges in like early stage CTOs.

Allan MacGregor: Um I it's so it's funny that you mentioned that 'cause I've been seeing a bit of a trend uh on job postings for more senior roles, head of engineering and CTO or VPs. where now you like you actually look at the job description and what they want is like well we want someone that can manage the software team grow the team help with strategy talk with the board code and also handle the customer support teams like the the there is a bit of uh dissonance there where people are looking for a bit of unicorns and or not knowing what they need I think is probably

Dan Gerlanc: Yeah.

Allan MacGregor: what is really happening. Um, I think the same can be said true about forward deployed engineers. A lot of companies are now trying to apply forward deploy engineers but are really understanding

Dan Gerlanc: Yeah.

Allan MacGregor: what that means.

Dan Gerlanc: Yeah. Yeah, I mean I think unless you have a business that has a large kind of consultative aspect to it, like what is your forward deployment here doing, right? They're they're there to customize your software to a specific client, at least historically. I mean, otherwise they're just a regular engineer I would think.

Allan MacGregor: Well, um I actually that's it's funny because I actually had the chance to talk with uh someone that was uh forward deploy engineer and uh hiring manager for forward deploy engineers at Palantir. Because I I had tons of questions, right? Is how does this actually work? What it doesn't make sense, and the way he set it up uh or like explained to me, it's probably the best explanation that I heard. Is forward deploy engineers are really product uh research and development. That's really what they are. Like the way Palantir did it is,

Dan Gerlanc: Mm-hmm.

Allan MacGregor: yes, you're sending someone where with the in this case it's an agency, government agency,

Dan Gerlanc: Mm-hmm.

Allan MacGregor: uh deploy there, they customize the software, but that's not where they stop. They brought back the learnings uh and and

Dan Gerlanc: Yeah.

Allan MacGregor: built it into the platform, right? So you're literally doing your research and development, like discovery and planning for new features based on what your customers are asking and bringing that back. Um the way he explained it was like you had uh forward deployed engineers that loop a couple times and eventually they became so valuable that okay you need to go back to the core uh platform team uh building things because you understand this particular aspect. Um I think there is a number of industries where that really would apply. Um we are in one uh oil and gas, right? So every oil and gas major will probably need something different. Um because There's only like twenty thirty companies in the world that we would consider like oil and gas like major clients. So and they're large and they're gonna they're gonna have their own requirements for security, for data residency, for customizations integration. So it's like that'll be pretty interesting. If you're building another, I don't know, CRM or uh pr you're run-of the mill of SaaS, you probably don't need uh for another Palantir

Dan Gerlanc: No, yeah, it it's where the customization is I I feel like important to the core product is uh

Allan MacGregor: Yeah, and again, importantly, can you can you know what your customers uh what what your customers need from your product, right? So I think that was

Dan Gerlanc: Right.

Allan MacGregor: that's the second thing that I saw that was pretty interesting. It's like 'cause you're not gonna get uh Palantir example was great because you're not gonna get the NSA to come in and give you a list of specs right. Now you go deploy there and you're gonna build it and probably never tell anyone what you built.

Dan Gerlanc: Right, exactly. Yeah, it's uh your the software grows to the

Allan MacGregor: Yeah.

Dan Gerlanc: specific customers versus um oh yeah, more.

Allan MacGregor: So where do you think the industry is going? Uh uh like you're obviously doing a lot of this podcast, you've been working

Dan Gerlanc: Yeah.

Allan MacGregor: on this industry for a long time. What what are your thoughts?

Dan Gerlanc: Yeah, I mean it changes, I mean, I think some of it depends on like what what do the capabilities how do the capabilities of the models continue to grow and change? Um I mean right now I kind of sometimes go back and forth between look how much more you ca I can do and like all the things where wow you still need a lot of knowledge. And I think as long as that's the case. I mean there you're gonna need there to be software engineers. I mean I think you can get by with much fewer software engineers in a lot

Allan MacGregor: Yes.

Dan Gerlanc: of cases it's starting to seem like and the question I have in some cases is how to what degree then Do companies reduce the number of engineers they have? Like, is there just gonna be more software that's built that then makes up for that? I I don't really know yet. So I feel like those are

Allan MacGregor: Mm.

Dan Gerlanc: those are kind of the I I think the two, like one, what are the capabil how do the model capabilities continue to evolve? And two, what can be done with smaller teams as or sometimes more effectively cause you reduce some of the communication overhead that is kind of inherent in managing larger teams or multiple teams.

Allan MacGregor: Mm, I I actually hadn't considered that last one. Uh I I do have a preference of like trying to build the smallest possible team that I can. Um with obviously the best possible people. Uh but yeah, like the I mean look the reality of it is like uh the way companies work, no one is gonna say, Well, we have four hundred engineers and we can get support

Dan Gerlanc: Yeah.

Allan MacGregor: the current product with a hundred. Let's figure out another Three products to put the the other three

Dan Gerlanc: Yeah. Yeah.

Allan MacGregor: hundred engineers. Companies typically don't work like that. So the answer will be cuts. uh

Dan Gerlanc: No, yeah, exactly. Yeah. oh

Allan MacGregor: I mean not all of them. There's the scarce few, but rule of the thumb it will be um Microsoft is doing it, right? Like they just you saw that in the news, right? They offer

Dan Gerlanc: Yeah.

Allan MacGregor: uh packages to what, sixty thousand people, twenty five percent of their

Dan Gerlanc: Yeah.

Allan MacGregor: workforce. Expect quite a bit more of that, I think. Um Yeah, I I think that that'll be I think that'll be interesting. Uh I think that'll be interesting to see. Um it's hard to for me in particular, it's hard to predict where this lands 'cause I don't I'm pretty certain that LLMs and the models that we have, with the current technology and approaches that we have have a limit,

Dan Gerlanc: Mm-hmm.

Allan MacGregor: have a ceiling that we're gonna hit. I don't know how far are we from getting that ceiling, right? Um it might be high enough where 99% of the software development can be done with LLMs. It might be not. Um so that's that's what makes it hard. Um Um yeah, oh I'm very curious to see what happens uh what happens with the industry of overall.

Dan Gerlanc: Yeah, I mean I am worried about on the junior side what who how are people learning to do the job outside who are just starting. Uh yeah.

Allan MacGregor: They're not. That's it, that's the short answer. Uh uh if you remove like what do you think if tomorrow uh uh magic wand, snap of your fingers, LLMs disappear from the face of the earth? Uh what percentage of uh currently paid employed software developers, junior to senior, uh could still do their job? Yeah.

Dan Gerlanc: Yeah, definitely definitely probably some amount fewer than before. Uh I mean I do think we'd go back to more like we'd remember things, right? But I I think it would be

Allan MacGregor: See yours whipped.

Dan Gerlanc: yeah, seniors would, junior is less, yeah. Yeah.

Allan MacGregor: Yeah. Um yeah, 'cause look in it's moving that way, right? So uh uh who had uh I don't I don't remember where I saw this, but like uh I saw a blog post where uh this company is dropping uh uh code review or coding to as part of the coding as part of their interview process. So they're no longer gonna

Dan Gerlanc: Yeah.

Allan MacGregor: be evaluating programming skills or coding skills. Um right now that's the that's the exception. As I said, like if

Dan Gerlanc: Yeah.

Allan MacGregor: you like I'm seeing that now added to oh you want to be head of engineering, uh we need to put you through the three loop uh coding

Dan Gerlanc: Yeah.

Allan MacGregor: interview and systems. Uh typically that's not the way it would go. Uh

Dan Gerlanc: Yeah.

Allan MacGregor: but I think 2027 we might see a lot of companies dropping coding completely from their interview process. So I don't know. It's good we're regardless, I think we're inter in for interesting times and uh

Dan Gerlanc: It's it's definitely interesting times whether uh for whatever that is. Uh yeah, I mean I yeah, I wonder also like what the cost of compute of inference goes down continues to go down, right? But also the cost of training has continued to go up and like how does this balance out with open source versus frontier labs too? I think that like that part as well we it's what's gonna happen there. I don't know.

Allan MacGregor: Well, I mean I think there's a pretty established trend right now where a lot of those models you get more intelligence for equal or less compute. I think Entropic

Dan Gerlanc: Yeah.

Allan MacGregor: just published this where the last batch of Opus five uh is uses way less compute than five five one. So

Dan Gerlanc: Yeah.

Allan MacGregor: I think that will continue to happen. Also, I don't I might be wrong on this. So again, for the people that are watching this

Dan Gerlanc: Yeah.

Allan MacGregor: or listening to this, uh and if there's a comment section. I don't think anyone really knows what the actual compute number uh usage is for any of those uh models, right? Like there's pretty educated guesses, but and for example, like the token cost of a Claude

Dan Gerlanc: Yeah.

Allan MacGregor: on a on Opus model, what's the actual real cost uh for

Dan Gerlanc: Yeah.

Allan MacGregor: Anthropic? No, I don't think that that that number is is pretty clear. So things might not be as cheap or as expensive as people people's people think.

Dan Gerlanc: Yeah. Yeah. Yeah, I th I think s I mean from some of the like IPO documents, some of the estimates might be the margins around like eighty seventy five, eighty percent

Allan MacGregor: Ha ha.

Dan Gerlanc: on inference. Uh well

Allan MacGregor: That's crazy.

Dan Gerlanc: which I think is mainly because most of it i is cached tokens. Like that's where and that is pretty low cost. Uh So but I mean that is not great I think for the Frontier Labs in a sense because anytime the margins are that high,

Allan MacGregor: I mean good luck. Uh I here in Canada we have um Cohere

Dan Gerlanc: Yeah.

Allan MacGregor: and they just got a massive amount of uh cash injected by

Dan Gerlanc: Uh-huh.

Allan MacGregor: the Gulf Rom like it's the largest uh uh investment rant uh s

Dan Gerlanc: Yeah.

Allan MacGregor: uh by in Canadian history. They're so their models are so far behind.

Dan Gerlanc: Yeah.

Allan MacGregor: Where I don't I don't see how they're catching up at the at this point, right? Like I don't I don't I if I was I would personally not worry about that, right? Like

Dan Gerlanc: Yeah.

Allan MacGregor: I I don't think it's it it would be very hard for someone to come out of nowhere and try to do that. It's gonna be between Anthropic, OpenAI, uh probab maybe Google, uh maybe uh uh SpaceX AI or whatever the name is now.

Dan Gerlanc: Yeah. Kur yeah. But I mean they haven't released a new model and quite like Grok four seven is the last model they released. I don't even uh

Allan MacGregor: That's true.

Dan Gerlanc: it's I mean it's yeah, it's strange in that like there have been some big I mean like thinking machines, I mean they've had some interesting model releases lately. I mean, in open weight side, but I mean I still not necessarily competitive with the top frontier lab models. So I mean I think right now it's still you're using a closed source model for the most part, what people are doing. Um

Allan MacGregor: Yep.

Dan Gerlanc: Unless you need to host it yourself or other so I mean sometimes you have no no choice but to run it locally or something like that.

Allan MacGregor: Well, that's where uh the whole business model for Cohere is, right? 'Cause they they do like the thing that they do really well is the governance, data sovereignty

Dan Gerlanc: Mm-hmm.

Allan MacGregor: and protecting things. So they

Dan Gerlanc: Yeah.

Allan MacGregor: but that's not a I mean any of the bigger labs could eat that moat uh in a heartbeat, right? 'Cause okay, cool. We'll give you your own like uh version of ChatGPT or open AI. Like they

Dan Gerlanc: Yeah.

Allan MacGregor: could do that if they really wanted to. Um I don't think

Dan Gerlanc: Yeah.

Allan MacGregor: there's enough use cases. Um yeah I would be curious to see the open weight models get good enough and cheap enough in terms like of like the hardware they need to run to

Dan Gerlanc: Yeah.

Allan MacGregor: replace a bunch of the more menial cases um where

Dan Gerlanc: Yeah.

Allan MacGregor: like the the frontier lab models or frontier models are being used

Dan Gerlanc: Yeah.

Allan MacGregor: today. now that I'm you mentioned Grok, I'm actually remembering that uh Elon Musk has complained about Grok uh not making any money and

Dan Gerlanc: Yeah.

Allan MacGregor: being too expensive.

Dan Gerlanc: Yeah, I mean there's well, I I don't yeah, I mean I think uh once you're getting to the scale of where they are now, it's the model I don't know, the model training side is you you can have these very expensive runs and if it doesn't get you somewhere new, you just spent a lot of money and don't don't don't have anything. So it's

Allan MacGregor: Mm-hmm.

Dan Gerlanc: it's a tough, tough world. It's tough world to be in. But uh Relative to inference serving, which is that's where you're printing your money, versus the training is where you're possibly burning your money, yeah. So

Allan MacGregor: All your expenses Yep. Yep. Yep. Yep.

Dan Gerlanc: What are you most looking forward to ahead?

Allan MacGregor: Uh at this point the holidays. Uh no. Uh Um I um Hm So uh That's a very good question. So oh I hmm. Alright, I'm thinking 'cause there's a couple ways I could answer that. Uh I one thing that I'm finding really enjoyable and interesting is for as much as we talk about people getting burned out and getting removed with the problem and um what I've been able to do with AI and LLMs is is allow me to play with it and experiment with a lot of different languages and frameworks that I would never have the inkling the time or the patience to to try it out. Uh like Rust or I wanna oh like what would it look like to do a 2D game? Like or I I gave you the example earlier, it's like okay, like uh I I'm gonna build my own Feedly for my own workflow. And so I think there is a a world where uh I don't think SaaS is dead as has been claimed or programming is dead, but it definitely is making Commoditizing a lot of software and making a category of startups in SaaS very easy to replicate. So I think the whole idea of personalized software, uh, with base like with the help of AI, I think it's gonna be I think it's gonna be coming back a bit different, uh, but uh with a lot more force. Uh and I find that very interesting. Because what what I find that interesting because okay, you remove all the uh Like uh there is a lot of uh incredibly uh hypervaluated SAS that since AI took over, uh they've been just taking a dive. Like Notion and Airtable and all this shit, right?

Dan Gerlanc: Yeah.

Allan MacGregor: Like uh they just like they're they should have solved two years ago. Um

Dan Gerlanc: Yeah. Yeah.

Allan MacGregor: uh so when you remove that from the market, what is left? Those are gonna be the really interesting companies, the really interesting SaaS, the really interesting

Dan Gerlanc: Yeah.

Allan MacGregor: problems that LLMs can't really solve. Or at least not fully. And I think it's gonna be a more interesting uh market, uh

Dan Gerlanc: Yeah.

Allan MacGregor: employment uh environment, whatever you wanna call it. So I'm looking forward to that. Um I'm looking forward to cybersecurity companies popping up up the every single rock 'cause we definitely have that problem. Um and we're gonna have that problem uh It seems that every morning I'm waking up to a new tool, getting compromised or a new CVE at this point. So that'll be

Dan Gerlanc: Yeah, that

Allan MacGregor: that'll be interesting too.

Dan Gerlanc: Yeah, that the security pock the secure pocalypse or whatever you wanna call it.

Allan MacGregor: Yeah.

Dan Gerlanc: Yeah, but yeah, no, I uh I agree the prospect of willing software into being or building it specifically to your problem, right? Like I have software to help me publish the podcast and things like that, right? Things that otherwise would have taken me much more time than they do now. So would not have had the time to build that software without AI. So personally you can simplify or automate a lot of things that are important to you specifically, but wouldn't necessarily have warranted building software historically. And I think that is possibly some of the most transformative part of it. Uh

Allan MacGregor: Well they might start uh help people start businesses, right? And do other things that like I think the people are kind of getting stuck at building the SAS, but that's not always been the problem is finding

Dan Gerlanc: Yeah.

Allan MacGregor: customers, building and doing demos. I have a couple experiments running, funny enough, with uh uh Grok Bots uh for

Dan Gerlanc: Mm-hmm.

Allan MacGregor: I have one three three side projects, they're they're uh listed as um or tasked with growth And they're running a bunch of experiments and tried three different things. My favorite so far. They had not prompt this. They just

Dan Gerlanc: Mm-hmm.

Allan MacGregor: did the only task is growth. It went and found out a bunch of similar tools that solved kind of the same problem that were shutting down, that had public announcements.

Dan Gerlanc: What what what kind of task is it doing?

Allan MacGregor: Growth. And like it's find customers, find subscriptions.

Dan Gerlanc: Yeah.

Allan MacGregor: That's that's the the whole problem. So it's like, hey, we have this project, here's kind of the guidelines. Uh we have zero or ten customers. I wanna get ten by the end of December. Uh and so the favor like this is like where I got really surprised where okay, there might be something here. It went and found projects that are shutting down that had customers. So it's like, hey, you like

Dan Gerlanc: Mm-hmm.

Allan MacGregor: send emails, say I noticed notice we were reaching out. We have this similar software where here

Dan Gerlanc: Mm-hmm.

Allan MacGregor: like we are offering migration for every single one of your customers. Would you like to put it

Dan Gerlanc: Mm-hmm.

Allan MacGregor: on your web page? Found like three of those.

Dan Gerlanc: Mm-hmm.

Allan MacGregor: I was like, okay. And I got a couple signups from that. I like, all right, that's that's promising. And I would have never come up with that idea. It's

Dan Gerlanc: Right.

Allan MacGregor: like like so I think there is an interesting use case for not only writing the code, but like, okay, can you promote the product? Can you grow the business? Can you actually build a business? I think we're gonna we should start thinking more about that rather than just uh building more software. Like build like thinking about us from a business perspective.

Dan Gerlanc: Yeah, I think it brings it that's the part where if you f focusing on what is the useful thing that people need is in part as well what's gonna be most important as long as this kind of tool exists. Like it's not just the job's not just writing code anymore, it's tying it all together. Well, Allan, thanks for joining us today. It was great to have you on the show and talk about everything from the future ahead with a AI to uh being a CTO in this new world.

Allan MacGregor: Well, thank you so much. I I really enjoyed the conversation and thanks so much for listening to my rambling.

Dan Gerlanc: Oh thanks. Thanks for uh letting me be part of
