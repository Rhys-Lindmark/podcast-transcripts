---
{
  "id": "9562bc18d18cbf74",
  "feed": "agents-and-engineers",
  "show": "Agents and Engineers",
  "title": "Your Coding Agent Needs an SRE",
  "date": "2026-12-22",
  "published": "2026-12-22T09:00:00.000Z",
  "link": "https://agentsandengineers.com/episodes/0030-your-coding-agent-needs-an-sre/",
  "audio": "https://media.transistor.fm/5840c6d4/0fce93b3.mp3",
  "duration": 3538,
  "description": "Elliot Gardiner is a software engineer with a background in site reliability engineering (SRE) and developer infrastructure, including roles at Adobe, Capital One, Kustomer, JPMorgan, and Mastercard. Elliot founded Code Telemetry, an observability platform for AI coding assistants such as Claude Code and OpenAI Codex. Elliot also co-founded Mirror Panel, a synthetic panel research company, and has written about validating AI-generated code for O'Reilly Radar and the Stack Overflow blog. You wouldn't ignore a load balancer throwing 500 errors, so why ignore a coding agent that silently stops testing? Elliot argues that when code carries commercial responsibility, watching how agents behave is as important as monitoring production. Elliot compares it to \"shifting left,\" a familiar idea in SRE and DevOps: a drop in agent quality can be an early warning of production errors. When Dan Gerlanc asks whether \"agent ops\" is the new SRE, Elliot says it's part of it. Elliot built an open source tool that starts a Claude session in response to AWS CloudWatch events and gives the agent access to the logs and metrics it needs to investigate. In early runs with a less capable model, the agent sometimes skipped that evidence, read the code, and guessed at the cause. Elliot treats a missing tool call like that as a failure in its own right, and trusts session logs over an agent's own account of whether it tested its work. Dan and Elliot also discuss how to tell whether AI spending is paying off, and why Elliot prefers OpenTelemetry to hooks for monitoring more than one coding agent. Full episode notes Transcript Chapters (00:00) - Introduction (01:25) - Is more AI actually helping? (04:07) - Connecting token spend to stories (07:30) - Why Elliot built Code Telemetry (12:12) - Focusing on coding agent logs (13:51) - Runaway loops and pull request monitoring (17:48) - Code mode and repeated snippets (20:55) - Missing tool calls and self-healing systems (22:42) - Rethinking tests for coding agents (28:29) - Grading coding sessions (29:18) - Do models degrade over time? (33:10) - Subagents and agent swarms (38:09) - Did the agent really test it? (42:11) - Building Code Telemetry alone (46:43) - The human side of understanding agent sessions (51:35) - OpenTelemetry, hooks, and model logs (57:00) - Thinking critically about coding assistants ⠀ Links from the show -------------------- Code Telemetry OpenTelemetry MCP ClickHouse Playwright MCP Gawk DX Jellyfish Pi code mode agent swarms test-driven development integration testing shifting left SRE compaction Linux principle quantization ⠀ Guests ------- Elliot Gardiner, Founder, Code Telemetry Code Telemetry LinkedIn GitHub Substack ⠀ Follow the podcast ------------------- LinkedIn Threads Instagram TikTok ⠀ Follow Dan Gerlanc ------------------- X LinkedIn Threads Bluesky",
  "transcriptSource": "feed (text/vtt)",
  "words": 8163,
  "slug": "2026-12-22-your-coding-agent-needs-an-sre",
  "summary": "This episode features Elliot Gardiner, founder of Code Telemetry, talking with host Dan Gerlanc about why coding agents need SRE-style monitoring. They discuss agent session logs, failure modes like runaway loops and missing tool calls, and how to instrument coding agents with OpenTelemetry, hooks, or model logs.",
  "takeaways": [
    "Elliot Gardiner says to check coding agent session logs instead of asking the agent whether it tested its code, because logs are fact-based while agent self-reports can be wrong.",
    "Elliot Gardiner treats a missing expected tool call, such as an agent not querying CloudWatch logs and metrics, as a failure mode in its own right.",
    "Elliot Gardiner built an open source tool called Self Healing that starts a Claude session from AWS CloudWatch events and gives the agent IAM access to logs and metrics for investigation.",
    "Elliot Gardiner recommends OpenTelemetry over hooks for monitoring more than one coding agent because hooks are less standardized across harnesses.",
    "Elliot Gardiner uses ClickHouse under Code Telemetry to store and query coding agent session telemetry.",
    "Elliot Gardiner suggests labeling stories by expected integration-test genre, then validating session logs for expected tool calls such as Playwright for front-end changes or SQL CLI for schema changes.",
    "Elliot Gardiner warns about runaway loops and continued token consumption after key checkpoints like edits or pushes, and Code Telemetry can alert on repeated tool use and token burn after checkpoints.",
    "Elliot Gardiner says that if a session auto-compacts six or seven times, he probably overscoped the task."
  ],
  "topics": [
    "ai agents",
    "observability",
    "sre",
    "devtools",
    "opentelemetry"
  ],
  "guests": [
    "Elliot Gardiner"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Your Coding Agent Needs an SRE

**Agents and Engineers** · 2026-12-22 · 59 min · [Original episode](https://agentsandengineers.com/episodes/0030-your-coding-agent-needs-an-sre/)

## Summary

This episode features Elliot Gardiner, founder of Code Telemetry, talking with host Dan Gerlanc about why coding agents need SRE-style monitoring. They discuss agent session logs, failure modes like runaway loops and missing tool calls, and how to instrument coding agents with OpenTelemetry, hooks, or model logs.

## Takeaways

- Elliot Gardiner says to check coding agent session logs instead of asking the agent whether it tested its code, because logs are fact-based while agent self-reports can be wrong.
- Elliot Gardiner treats a missing expected tool call, such as an agent not querying CloudWatch logs and metrics, as a failure mode in its own right.
- Elliot Gardiner built an open source tool called Self Healing that starts a Claude session from AWS CloudWatch events and gives the agent IAM access to logs and metrics for investigation.
- Elliot Gardiner recommends OpenTelemetry over hooks for monitoring more than one coding agent because hooks are less standardized across harnesses.
- Elliot Gardiner uses ClickHouse under Code Telemetry to store and query coding agent session telemetry.
- Elliot Gardiner suggests labeling stories by expected integration-test genre, then validating session logs for expected tool calls such as Playwright for front-end changes or SQL CLI for schema changes.
- Elliot Gardiner warns about runaway loops and continued token consumption after key checkpoints like edits or pushes, and Code Telemetry can alert on repeated tool use and token burn after checkpoints.
- Elliot Gardiner says that if a session auto-compacts six or seven times, he probably overscoped the task.

<sub>Transcript: feed (text/vtt). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Dan Gerlanc: If your load balancer started throwing 500 errors, you wouldn't ignore it. But what if your coding agent quietly stopped running tests or burned through half your credits over a weekend checking on a single pull request? Our guest today says that your coding agent needs the same kind of monitoring as your production stack. In other words, your coding agent needs an SRE. Welcome to Agents and Engineers. I'm your host, Dan Gerlanc. Today's guest is Elliot Gardiner. Elliot is a software engineer and the founder of Code Telemetry, an observability platform for AI coding. Elliot's background is in site reliability engineering and developer infra with previous roles at companies including Adobe Capital One and Mastercard. In this episode we discuss The failure modes to watch for in agent sessions from runaway loops to tool calls that never happen. Why you should check the session logs instead of asking an agent whether it tested its code, and what those logs still can't tell you. How to instrument your coding agents and the trade-offs between open telemetry, hooks, and model logs. Enjoy the show. Hey, Elliot. Great to have you on the show today. Thanks for joining.

Elliot Gardiner: How's it going, Dan? Thanks so much for having me.

Dan Gerlanc: I'll dive right into it. So your engineering team is using more AI. How'd you know if it's actually helping or not?

Elliot Gardiner: Oof just just jump right in with the uh the hardball questions.

Dan Gerlanc: It's an easy one, it's an easy one, I know.

Elliot Gardiner: I mean I I I think for a lot of people it's it's not even something that you think critically about, right? Like I think everybody has interacted with Claude or Codex or um Antigravity or you know whichever of these tools and you see how effective it can be um so That becomes your assumption for how effective it always is, I think is the the psychological pitfall that people run into um And you know, of course there are these stories where it's like, oh, I you know, asked the agent to build this service and write tests for it, and it did, but then you looked at the actual service and it was all mocked under the hood um and those I think those stories are becoming fewer and far between um as the the models and harnesses get better um So, yeah, I I think that uh Yeah, between the assumptions that people have about how these things work and evidence that we can collect for um how things are actually performing um and along with people getting better at using these these tools as well, like we're all we're all learning um we're converging on um Sorry, what was your original question again?

Dan Gerlanc: Yeah, so so it's your t- your team is using more AI. How do you

Elliot Gardiner: Right.

Dan Gerlanc: know that their increased use of AI is helping or it's it's let's say moving the needle so to speak more more

Elliot Gardiner: Right.

Dan Gerlanc: more than say using they could be using less AI like say you're in a say you're paying per token right like they're spending The average engineer is now spending $10,000 a month, which is a lot. I don't know, but some might some might disagree versus 5,000 a month.

Elliot Gardiner: Yeah.

Dan Gerlanc: How do you know that that's uh

Elliot Gardiner: That's actually going anywhere.

Dan Gerlanc: like they they should they be spending $1,000 a month, not 5,000. How do you

Elliot Gardiner: Yeah.

Dan Gerlanc: kind of assess

Elliot Gardiner: Yeah. Yeah, for sure. I mean, I think that something that we're going to start seeing more often is uh doing a more careful inventory of each of those sessions against Jira stories or Linear stories or whatever um and possibly seeing that get auto-tracked um One of the the funny things about AI coding is that there are some tools out there that existed before AI that almost seem to be perfectly built for AI um if that makes sense.

Dan Gerlanc: Yeah, li- or like uh what are there any in specific you're thinking of? Jira, yeah.

Elliot Gardiner: Like Jira, for example. Like if if you if you open up Jira, there's maybe 50 different fields that you can fill out and all these crazy labels and then you can specify how many hours you spent on each and everything and infinitesimal subtasks, yada yada yada um and that's You know, developers can use that a little bit, but it it starts to sap on their time. It's sort of like a classic complaint that developers have had. They're like, oh, I gotta fill out all my Jira forms just so, but um Yeah, I I just think that um like AI coding tools are better at just getting a Jira story and using that as part of its context um and then also on the reporting side um the Tokens spent in a coding session is like a relevant feedback element to a Jira story um like when we talk about hours spent on a particular piece of work which is the previous metric for developer productivity, right? It's like how much how much time does it take t- for a developer to move the ball forward um Now it's how many tokens um did it take to move the ball forward um and that's something that can be a automatically collected um and attributed back to tasks um And just sort of getting back to your original question uh I think we'll start to see better classification of story complexity against the model complexity. So you're gonna see situations where you know maybe a developer spent uh $1,000 worth of tokens on a project but they're using Sonnet on low complexity and maybe they should have used Opus on medium complexity. And even though that's a more expensive model, they may have gotten it done in less time and a lower cost. So that's that's kinda where I'm seeing things going.

Dan Gerlanc: So would you say that y- to even to be able to answer this question the first step is you need to collect data and connect that to your outcomes in some way.

Elliot Gardiner: Yeah, yeah, absolutely. I mean, the collecting data is going to be step one of of all of this.

Dan Gerlanc: So that's I guess a nice segue. You have a company, Code Telemetry, which is a platform that helps to monitor agent work. How does that

Elliot Gardiner: Yeah.

Dan Gerlanc: tie into this, or what like what are the learnings that led you to build this product, and how that ties into this kind of problem?

Elliot Gardiner: Right um yeah, and for what it's worth not to be too salesy, anyone can uh you can build your own version of it if you if you want to um The the best way to do that is by um using the OpenTelemetry hooks that the coding agents has which um then if you look up uh OpenTelemetry collectors there's a variety of different tools out there that you can um modify for your own purposes if this is something that you're interested in uh interested in exploring on your own um But yeah I mean the the reason that prompted me to do this was just to learn for myself, right um um if you look at all of the different coding sessions uh that you have if you're maxing out a Claude ultra plan, you're never gonna be able to read through all of that. It's just it's just too much um So I wanted to uh create a system to look at coding system coding agent behavior in aggregate um and to try to improve the throughput and quality of my work through Through that practice.

Dan Gerlanc: Are there specific practices you found that are somewhat universal to how people should be approaching this problem? Like are these things that you encode in Code Telemetry or are uh some of these things that need to be figured out on a per business? For a problem plan or may maybe it's a bit of both.

Elliot Gardiner: Yeah. Yeah, it's it's interesting. The there's the the. The challenge with this space is that there's really a a long tail of different issues that can come up um So it's hard to build a dashboard for what are like the top 100 things you can do to improve your coding agent because everybody's application is different. Everyone's sets of skills are different. There's everyone has different MCP configurations that they've added to their um Yeah. It's it's different every time and a lot of that open-endedness I've solved by just slapping an MCP interface on top of Code Telemetry and then creating a ChatGPT plugin where people can do recursive que- uh not recursive questions um periodic questions like what are some what are some things that other people tried uh in our repo? What are some skills that other people tried people tried to use this week that worked out that I haven't been using um stuff like that um or like what are some common errors that we see showing up in the coding process that we could build a tool to eliminate going forward?

Dan Gerlanc: And how do you track these over time and track the accuracy of the answers you're getting?

Elliot Gardiner: Yeah, I mean it's it's a good question, right um it's hard. The the advantage of doing it uh via an MCP plugin is that you can add in additional context. So the system I've created doesn't actually have access to GitHub, doesn't ac- have access to Jira. It's just making assessments on what's happening within the coding logs itself. It's sort of done that way um but in- intentionally so um so Yeah, the the quality of those observations are, I would say, something that is up to the business to to decide and to and to track.

Dan Gerlanc: How did you decide to only look at the coding agent telemetry versus other contexts? That seems that I mean that seems like an interesting choice.

Elliot Gardiner: Yeah um Obviously it would be better to. Have every possible type of information, right um like let's also instrument GitHub, let's also instrument Jira, let's uh do surveys of the employees and ask them how they're doing. And once you start doing all of those things you're you've ended up more in the DX/Jellyfish space um And it's not to say that that's those tools don't provide uh provide valuable insights. I think they do um it's just that it's already been solved um So the rationale for only looking at the coding agent logs is kind of like the Linux principle. A command should do one thing and do that one thing well.

Dan Gerlanc: Sounds.

Elliot Gardiner: And for what it's worth, it's hard to do that well also. I'm still working on it. I I haven't, yeah, it's not perfected yet. I think there's a lot to explore just within that space, so um yeah, down the road though, I think it'd be good to make more integrations.

Dan Gerlanc: Are there specific kinds of failures that you focus on or trajectories that not I mean I guess failure or non-success I mean I guess you could

Elliot Gardiner: Yeah.

Dan Gerlanc: you could have the wrong answer but also you could have just not solving the problem like incompletion things like that.

Elliot Gardiner: Right. Yeah, I mean the I think one of the failure modes that um I think is really easy to understand is just uh an agent entering a recursive loop that's not producing any work

Dan Gerlanc: um uh

Elliot Gardiner: um So there's been a few iterations in the harnesses um it's kind of quieted down over the last month but from early November to late August I wanna say um both Claude and Codex were making a lot of changes to the behavior of the tools and how they push pull requests and how they monitor the

Dan Gerlanc: um

Elliot Gardiner: status of those pull requests um so in Claude, for example, there's a a button you can press for auto-resolve um auto-resolve CI failure, which is super valuable, right? Like that's that's great um but uh There are failure modes in that, so one of them was I, anecdotally I had a a Fable session spin up a plan for a new feature that I wanted to write. Generated a bunch of markdown, opened a pull request. And uh then I stepped away for the weekend. Was going to visit family, came back on Monday, half my credits were were consumed, and basically the The mode that it was using to check the status of that pull request that it opened was actually just reloading that into context um so that's that's one example, right um where a session has made its edits It's uh pushed a commit, it's created a PR, and that's 2% of the token usage from that session is just that phase. And then once we've gone to okay now its initial production cost has gone Two X just in the review process, it it should stop at that point. Like that's a clear sign that this is

Dan Gerlanc: Yeah.

Elliot Gardiner: something has gone wrong with the the monitoring process.

Dan Gerlanc: And so are you in this kind of case you would need a monitoring process that's checking to make sure you're not in some kind of loop doing the same thing unless you want to be in

Elliot Gardiner: Yeah.

Dan Gerlanc: I mean maybe you want to be in that loop doing the same thing.

Elliot Gardiner: Right, right, exactly. Like there are there are some situations where you you want agents to be doing things over and over again. But yes, I mean that's one of the things that Code Telemetry provides is a interface for creating alerts against different system behaviors. So um repeated tool use uh continued token consumption after key checkpoints like edits or pushes um stuff like that. There's there's multiple ways. To create that alert now um But that's just one failure mode. There's tons of other things that can go wrong um and that's

Dan Gerlanc: Yeah, and that one hope I guess some of the like a lot of dino Claude recently added support for code mode and Pi has had those for a long time but my understanding is that's part of the reason for using something like code mode is you put the loop that's checking to see if the PR is ready in in code so you're not Using tokens and endlessly to do the same thing.

Elliot Gardiner: Right, right, yeah, I mean that's that's a really good point. I mean the the the process of looking at How can we take the. the steps of the software development life cycle that are somewhat deterministic and just wrap that into its own script or harness versus like what needs to be non-deterministic agent behavior that burns tokens um Yeah, it's it's super interesting um it's something I haven't really explored but it's always been fascinating to me the the way that the tools were will just write its own little snippets of like of Python and just run it as part of its like coding process. And those little Python snippets that it writes could be cached within the code base, like those could become helper snippets um or utilities uh or skills um and that's yeah not something I've addressed yet but I think an interesting area for improvement.

Dan Gerlanc: Yeah, I f- I f- feel like that's one common failure pattern where if you repeatedly see uh the model writing small snippets of code that would say maybe there's a utility you should add that does this.

Elliot Gardiner: How have I not how have I not finished this part? I'm gonna make a note.

Dan Gerlanc: Oh, I mean, yeah, it's well, it's definitely a good one, I would think um Yeah, I know.

Elliot Gardiner: Quantity of snippets generated, snippet complexity. Repeat snippets. Yeah, that's a great area to explore. Yes, and this is the thing, right? There's there's always going to be this and maybe always is a strong word, right? Like when we started getting into deploying things to AWS, we were uh we were thinking, oh, there's so many things that can go wrong in the cloud. How are we ever going to monitor

Dan Gerlanc: Yeah.

Elliot Gardiner: all of these things? And then after a few years, we kind of, as a engineering community, You distilled it down and said, well, you know, there's a bunch of common error signals that you could look at that covers a lot of things, and you know, we'll we'll get everything categorized. But for now, I guess it it still feels like an open-ended,

Dan Gerlanc: Yeah.

Elliot Gardiner: never-ending set of problems to look out for.

Dan Gerlanc: Yeah. What are s- what are some of these other failure modes that you see and?

Elliot Gardiner: um the other one that I really like is the test versus edit order of operations

Dan Gerlanc: um

Elliot Gardiner: um and test quality um along with the uh tool usage um so I guess I'll talk about the tool usage first just cuz that's um what's uh a Kind of more exciting to me at this exact moment. So there's a open source repo that I created um called Self Healing that basically takes uh CloudWatch events from your AWS environment. You could do it for Azure if you wanted to. That's um and it uh triggers a Claude session um and it also gives that Claude uh agent access To an IAM role that lets it query CloudWatch logs and metrics and do a little bit of investigative work. So. When I first ran that I used a low complexity model and I found that sometimes it was just reading the code and making an inference about what the problem was um based on the code instead of using the AWS CloudWatch commands to go look at things. So that's an example of where an absence of a tool call is a failure mode.

Dan Gerlanc: One thing I've actually found interesting lately with some models is after they've implemented the test I'll say go and see if you can delete 90% of the test you've written.

Elliot Gardiner: OK, cool.

Dan Gerlanc: And I've actually found it somewhat uh surprisingly successful perhaps uh uh or the models will come back and say, oh yeah, we can do that, but it will bring coverage down from like 90% to eightythree percent.

Elliot Gardiner: It's pretty good.

Dan Gerlanc: Right, and if if you're gonna download I mean or if you're gonna delete or like possibly thousands of lines of tests I it's like okay like uh

Elliot Gardiner: Yeah, that's really interesting. I mean the so you're kind of touching on like a code quality issue there is what you're uncovering, right? If you can achieve the same level of coverage with significantly less code um that's still understandable code um then Yeah, that's a good quality problem. But that's not really what what I've been exploring, right? I'm not making observations into the or assertions about the quality of the output. It's more about the quality of the process that I'm looking at um but nonetheless I I think there's something something to that, right um the I think we haven't really figured out how to get. The agents to write tests yet.

Dan Gerlanc: um uh

Elliot Gardiner: You know um like some some people talk about it being well maybe you should have one agent write the tests and then another agent implement the functionality

Dan Gerlanc: Yeah.

Elliot Gardiner: and sometimes in different orders right like some people are still thinking about test driven development in the age of AI

Dan Gerlanc: um um

Elliot Gardiner: coding some people aren't um

Dan Gerlanc: Yeah. Yeah, I mean I've seen I feel like there's some chatter recently around how useful is it to have your agents write unit tests.

Elliot Gardiner: um

Dan Gerlanc: And I I think there's people on both sides. I mean I would my intuition would tend to be at this point that if your agent can successfully write the implementation then it May it probably doesn't need as many unit tests um it probably ne- I mean integration tests I think still useful because it's an outside system that's not explicitly modeled by the agent but

Elliot Gardiner: Yeah, exactly. I mean, I so tests are like another one of those things that were created before before AI and are

Dan Gerlanc: Yeah.

Elliot Gardiner: now being retrofitted for it.

Dan Gerlanc: Yeah.

Elliot Gardiner: And integration tests have always been the best tests in my opinion,

Dan Gerlanc: Yeah.

Elliot Gardiner: but because of the attention and uh Like action economy of humans is so

Dan Gerlanc: Yeah.

Elliot Gardiner: poor, we've never really been able to do integration tests at scale, right? It I I

Dan Gerlanc: Yeah.

Elliot Gardiner: in some of the projects that I've done, making the integration tests suite took almost as long as the actual application development in pre-AI software development um So yeah, I mean I'm definitely on board with increasing the test sophistication.

Dan Gerlanc: Yeah, and the unit unit testing as a human software engineer, part of that is helping you to define what are the contracts of the software

Elliot Gardiner: Yeah.

Dan Gerlanc: or to make sure that it works as you're writing the software incrementally so you don't get to a point where it doesn't work and you're spending all your time debugging it. Right, like, AI has infinite

Elliot Gardiner: Yeah, yeah.

Dan Gerlanc: time so it it doesn't you can let it debug it, no no one cares.

Elliot Gardiner: Yeah. Yeah. The uh I guess like what I am starting to think about is trying to increase the breadth of my awareness of different genres of integration testing um so thinking about assigning labels to stories for what types of integration tests I would expect from them, and then

Dan Gerlanc: Yeah.

Elliot Gardiner: in turn that can become a validation for what tools do I expect to see in the agent session log. So if it's a front-end change, I'd expect it to use Playwright to launch the website and click around and make sure that the the pie chart is a pie chart, not a line chart um stuff like that. If it's a change to a database schema, I'd expect that it launches a local database and performs like an SQL command against uses the the SQL CLI or something like that um and and so on and so forth.

Dan Gerlanc: Are these? Checks you would add in Code Telemetry or yeah.

Elliot Gardiner: Yeah, yeah, exactly. And within Code Telemetry, if you look at the docs, there's a a feature called a session grader um

Dan Gerlanc: um um

Elliot Gardiner: and that's just a uh a score for different types of checks that could happen to a certain repo over time. It's something you can use as uh retroactive analysis to just see

Dan Gerlanc: um uh

Elliot Gardiner: the session quality over time um or it could be a GitHub uh Pull request validation hook. So in addition to having your uh all of your tests happening when the PR is open, you could have the session validation there as well.

Dan Gerlanc: Have you over time seen that session quality just improves with the use of newer models?

Elliot Gardiner: Yes and no um There's so many people on Reddit that are just constantly complaining about uh model quality degradation. There's lots of people that are like, oh, Opus 5.5 was great when it came out, now it sucks.

Dan Gerlanc: Yeah.

Elliot Gardiner: Boo, I'm canceling my Claude subscription um

Dan Gerlanc: No.

Elliot Gardiner: The Yeah, I I haven't actually really looked at that though um What I do look at is comparing. different models at the same time um because that's when I have the best like for like in terms of task complexity and it's it's basically easier to make apples to apples comparisons between different tasks when the tasks

Dan Gerlanc: um uh

Elliot Gardiner: are happened during a similar window um because they tend to be focused on similar problems and are at the same phase of the repo's life cycle um like the coding problems that That I have to solve today in my repo are much more complicated than the coding problems in a greenfield project versus something that's four months old um So no, I I haven't looked into that. That's a good idea.

Dan Gerlanc: I guess on that you probably haven't seen similarly like does a model degrade over time like Opus when it first starts versus Opus later.

Elliot Gardiner: Yeah. So one of the one of the dashboards that I created is um basically you can just. Make a list of keywords and it will graph the occurrence of those

Dan Gerlanc: um uh

Elliot Gardiner: keywords over time across your sessions. So people like to call out the you're right I was wrong to X Y Z.

Dan Gerlanc: uh

Elliot Gardiner: I double checked this and I was wrong like there are these kinds of

Dan Gerlanc: Yeah.

Elliot Gardiner: gotcha keywords that Claude starts using when it's um waffling uh and yeah you you can kind of start to see the models degrade over time. Over time, if you're looking at it through that lens, there's some quantitative data that shows that it does start to slip a little bit.

Dan Gerlanc: That's interesting. I mean I believe it's possible that there's different quantizations that get used or tuning to the model that happens slightly over time so.

Elliot Gardiner: For sure, or it could just be that um more of its input was created by its output

Dan Gerlanc: Yeah.

Elliot Gardiner: um Yeah, I yeah I can't like claim that I'm not trying to say that under the hood they pointed 5.5 at 5.4 for X percentage of their requests, but um yeah, I mean you can see. Deterioration metrics, for sure.

Dan Gerlanc: Right. Well, and there's also cases where depending on what's being asked the models they can use other models for.

Elliot Gardiner: Right.

Dan Gerlanc: Right. Like I think increasingly there's pressure to disclose that but I don't know if that always was the case or that was disclosed if Like you're ask- and you're asking it to do LLM research, some of the model providers would

Elliot Gardiner: Yeah.

Dan Gerlanc: will be like, yeah, we're not gonna let you use the best frontier model to do that. We'll degrade you to a lesser model,

Elliot Gardiner: Right.

Dan Gerlanc: things like that.

Elliot Gardiner: Yeah, I I have to review some of those more recent complaints. There is for a while there was a a pretty standard structure with subagents within coding sessions where um unless you explicitly said I want the subagents for this process to use X model, it would just use the default um that you had for your harness um But I think now Sometimes the subagents aren't first class sessions um they are more implicit, and I'm actually not sure how that's being tracked right now from an OpenTelemetry standpoint. I need to look into that.

Dan Gerlanc: Like how if sub-agents are fully their own session or there are some kind of special session type.

Elliot Gardiner: Exactly. It it was it I was very happy with the way that it was. It's just sessions all the way down and you all I have to account for is nested nested sessions. But yeah if they if they start to yeah run if you are using the Claude desktop app and then it uses the Claude CLI under it with different arguments that are um not part of session logs then Yeah, that's no bueno.

Dan Gerlanc: So recent or I don't know how recent but relatively recent. Paradigm has been using Agent Swarms. Is this something that you're analyzing or looking at? How do you how do you think about that kind of how do you analyze that kind of session?

Elliot Gardiner: I'm not familiar with this uh an agent swarm.

Dan Gerlanc: So in the latest I mean it at the simple case is mainly launching a lot of parallel sub-agents um or

Elliot Gardiner: Okay.

Dan Gerlanc: a graph of sub-agents um

Elliot Gardiner: Yeah.

Dan Gerlanc: with some number of with a coordinator generally but

Elliot Gardiner: Yeah.

Dan Gerlanc: I mean basically it's just a graph of agents but generally

Elliot Gardiner: um um

Dan Gerlanc: the paradigm is there's a larger number of faster um Less powerful models directed by a coordinator that is faster or is not faster but is more powerful.

Elliot Gardiner: Right, yeah, I mean. I don't know how good that is as a technique um One of the things that I monitor for is compaction rates um So if I have a session that's auto-compacted. Six seven times I probably overscoped the task that I gave it um and maybe swarms are a technique to work around that, right, like to distribute the um the size of the task across multiple sessions um

Dan Gerlanc: Yeah, I think it's I mean there's a combination. I mean I think some of it is that, yeah, independent contexts also from a speed standpoint you

Elliot Gardiner: um

Dan Gerlanc: parallel versus sequential um and I I think also there's some some of it is taking a taking advantage of the inherent Probabilistic nature to find novel solutions like if you run a bunch of different sessions they're gonna come up with different they'll they'll explore the problem space more thoroughly than a single run.

Elliot Gardiner: Yeah. Yeah, it's it's interesting um The like if you were to try to think about how you would create acceptance tests for those subsessions um That's when you start to run into a long tail within a long tail of different types of novel things um It's interesting to think about um Maybe there'd be a way to. In the creation of an agent swarm, instead of just saying go work on this subtask, say go work on this subtask and I'm going to look at your logs afterward and check that you did X Y Z.

Dan Gerlanc: And in terms of checking for X Y Z, how is that something that? needs to be carefully supervised by a person? How much of that do you trust to an agent to implement or does the agent need to implement it and then it needs to be carefully reviewed?

Elliot Gardiner: It depends, right? So. So here's the thing. Within a single

Dan Gerlanc: Yeah.

Elliot Gardiner: within a single session, at the end of the session you could say, did you test this? And

Dan Gerlanc: Yeah.

Elliot Gardiner: it might not give you the correct answer to that question.

Dan Gerlanc: Right, cry.

Elliot Gardiner: um because it's that's not that's not its skill set. It's not fact retriever um the the database uh that sits on your local laptop

Dan Gerlanc: Yeah.

Elliot Gardiner: of the session logs or in Code Telemetry servers or in your own OpenTelemetry collector servers that shows all the step by step actions, that's a fact-based answer to that question for did you test this. So that said, I would trust an agent to look up the facts um so if there was um an agent that had access to the list of commands that were run and was had a Query language to interact with that, then sure um I

Dan Gerlanc: Yeah.

Elliot Gardiner: would maybe trust it more than a human because that's a toilsome task and a human is probably going to not actually look up the logs more than an agent would.

Dan Gerlanc: And in terms of running a test, is is that. Running a specific you ran this test file or compiled this test file and it had this number of tests, like how do you know that it actually tested the thing that you care about?

Elliot Gardiner: Yeah, that's where it all falls apart.

Dan Gerlanc: Yeah.

Elliot Gardiner: That's where it all falls apart. I I don't know um I don't have a good answer to that um Yeah, it it could it could completely the test could be irrelevant, right um Yeah, that's part of the actual code review process, right.

Dan Gerlanc: Yeah, I think I mean there's the I guess the tough part of this agentic world is there's more code than ever more code review than ever but then. How do you know that the code you're producing is doing what you want, right? And the answer might be, well, I mean, I think part of a big part of the answer is you need someone to review it and then if it's not doing things, you add that as an additional check in your in your review

Elliot Gardiner: Yeah.

Dan Gerlanc: process, right? So you're just moving moving up the probabilistic

Elliot Gardiner: Yeah. I mean that's

Dan Gerlanc: ladder.

Elliot Gardiner: that's why I think the having the dictionary of different genres of integration tests is good um and not just because the integration tests will deterministically catch more problems, it's that it will add more stuff to context in in its own way um that I think is More important than the tests actually passing, it's that the agent has all of the information about what the failure modes are.

Dan Gerlanc: How have you approached this in building the actual software product? What does your setup look like?

Elliot Gardiner: um uh I basically have a bunch of different um AWS uh CLI scripts. I use Playwright um There's a ton of different mocks for different types of ingestion processes um If I'm making a change to the ingestion engine, that's definitely the most sensitive part

Dan Gerlanc: um um

Elliot Gardiner: of the application um because of a failure there means that we'll um there'll be delays in reporting for our clients and worst case scenario we actually

Dan Gerlanc: Yeah.

Elliot Gardiner: just drop data entirely um which would be a huge trust problem um so yeah just lots of different um Like, varying niche integration tests for different components within the system um and typically towards the end of the week when I'm mentally exhausted, I am like sick of thinking about this stuff, I'm not even interested in the platform I've created anymore um but I still have 20% of my token budget left over.

Dan Gerlanc: um um

Elliot Gardiner: I just Think about, okay, what's how can I use this budget to cover

Dan Gerlanc: uh

Elliot Gardiner: different failure modes going forward? Like how can I just lock off um lock off my time from here?

Dan Gerlanc: And uh what is uh are you how many people are on the team?

Elliot Gardiner: Just me.

Dan Gerlanc: It's just you, yeah.

Elliot Gardiner: Yeah. So in a way I'm cheating, right, because there's one of the problems with AI coding is concurrency. uh like kind of going back to the original question of uh you're using more AI, are you actually getting more productive um I think a lot of people are talk- starting to talk about CI as a bottleneck uh like I'm sure all of the world's Jenkins servers that were on fire are now burnt to a crisp um

Dan Gerlanc: Yeah.

Elliot Gardiner: and like think about uh Yeah. Like git conflicts um so before AI running into a git conflict with one of your colleagues is kind of a pain. It's something that you definitely wanted to avoid um at the planning phase um But now that there's so much more happening in parallel, conflicts are super common, but they're easy to overcome because the agent can can handle it um But it is sort of a a small a small failure mode that will pop up more and more. Bring more as you do more concurrent edits.

Dan Gerlanc: Do you run CI?

Elliot Gardiner: Mm-hmm. Yeah, I run it on the computer I'm talking to you right now. I self-host my CI.

Dan Gerlanc: Yeah, it's a cell phone.

Elliot Gardiner: Yeah, yeah, my my current bottleneck is thermal um is yeah, the my I have enough tokens, I have enough compute power to test the stack um it's just that the machine gets too hot to optimize to run it, it's like full optimization. So my solution to that has just been to wait till winter and now it's cold in here. Obviously, that's

Dan Gerlanc: Wait till there you go. As as as as in your room, we the room gets too hot from the machine, yeah yeah, but that's why that's why.

Elliot Gardiner: not a long term solution, but it's it's a good solution for uh a start Startup that runs

Dan Gerlanc: Yeah.

Elliot Gardiner: on hopes and dreams.

Dan Gerlanc: Yeah, that's why I still have my uh Mac Mini M1 that that's it produces

Elliot Gardiner: Nice.

Dan Gerlanc: minimal heat uh

Elliot Gardiner: Nice, yeah, this is a HP running Ubuntu that has definitely has some heating things that I don't love.

Dan Gerlanc: Yeah, I mean, I have like one of those uh Intel NUCs NUCs as well, but that as soon as you open a web browser sounds like a a jet engine, so

Elliot Gardiner: Yep.

Dan Gerlanc: uh it's not not great for uh recording any kind of podcast. What do you see as the biggest challenges to agent session understanding?

Elliot Gardiner: Biggest challenge to agent session understanding.

Dan Gerlanc: Like what are some things right now that you're you've been are there some some things that you've been working on for a while kind of where it's like the models quite aren't in the place to solve this or I don't know what the process is I need to solve this or um yeah.

Elliot Gardiner: Honestly, I I think it's more of a of a human problem than a technical problem. I think there's really a ton of low hanging fruit that I've already addressed, and I sort of have a a backlog of other ideas that

Dan Gerlanc: Yeah.

Elliot Gardiner: can be addressed relatively trivially. Like we came up with an idea earlier in this during this

Dan Gerlanc: There we go.

Elliot Gardiner: talk um which I think is great, and probably a couple days of work for me. Looking forward to putting that together um But yeah, I think it's I think it's a human problem. I think that we don't we're so surprised by how well it works that we don't think that we need to spend time optimizing it. It's j- it's just kind of like it works if it works don't try and fix it kind of thing.

Dan Gerlanc: How do you think people should be spending their time? Do you think it should be more like they're spending if they're spending 10% of their time looking at their an- or understanding their sessions they should be spending 20 or 30?

Elliot Gardiner: Depends on it depends on what you're doing, right? Like if you're a hobbyist and you're making a website and um for noncommercial purposes um probably don't need to look at your session logs. That's not a big deal um like just experiment with inputs and outputs, right? I think that's where a lot of people are still at with coding assistants. They're just trying different techniques and seeing how the output of that technique changes the quality of the work um which, yeah, that's I mean that's what I'm doing too um but As the. If if what you're doing with the coding assistant is more important um if it has um bears like commercial responsibility um then yeah I mean observing what's happening within observing the session behavior is as important as monitoring the quality of your production stack um you wouldn't you wouldn't ignore your load balancer throwing 500 errors. um you shouldn't ignore your coding assistant silently stop testing things um In a way that s- second thing is a precursor to the first one. You will likely start to see errors in production if your coding agent quality deteriorates um It's kind of the idea of shifting left um that has been kind of bandied about the SRE and DevOps community for 10 10 or so years.

Dan Gerlanc: So is that the n- the new S- the new SRE is age- agent agent ops.

Elliot Gardiner: I guess so. I mean it's it's part of it, right

Dan Gerlanc: Or part of it.

Elliot Gardiner: um like there's a element of SRE that is focused on toil reduction and so much of coding assistance just completely solves that. There's there's Yeah, there's the amount of toil that I experience is much lower and I take that for granted um Completely take that for granted. I I can't even like I experience typing into my chat agent as toil and

Dan Gerlanc: Yeah.

Elliot Gardiner: it's solving so many problems for me.

Dan Gerlanc: Yeah, I feel like it's the the the age old using a 2 trillion parameter model to center a div.

Elliot Gardiner: Yeah, yeah, yeah yeah yeah yeah um I forgot the point I was trying to make there. Oh.

Dan Gerlanc: If how w- if you were going to I mean other than kind of the standard OpenTelemetry setup like are there I mean do you recommend people use kind of built in cloud like uses what AWS like a cloud provider uses or use

Elliot Gardiner: um um

Dan Gerlanc: something like ClickHouse something like that they can store lots of logs is there any uh yeah.

Elliot Gardiner: Yeah. Under the hood, Code Telemetry uses ClickHouse, so I would recommend that. That's that's uh my my approach. It's self-hosted ClickHouse within AWS um In terms of instrumentation, apart from OpenTelemetry um another technique you can explore uses hooks um So the reason why I don't like hooks as much as OpenTelemetry is it's less standardized across the harnesses. um so if you're interested in monitoring more than one type of coding agent um that's not going to work as well. And then the other thing is

Dan Gerlanc: It's because it's just whatever the harness hook is, like, stop per turn, whatever, versus the OTel part, at least they've now pr- pr- produced that, so uh

Elliot Gardiner: Yeah, yeah. And then the other thing is like the the hook is sort of part of the agent itself and that starts to drift into the agent self-reporting things about it and I I don't

Dan Gerlanc: uh

Elliot Gardiner: think that that is As problematic as just straight up asking it if it ran tests um

Dan Gerlanc: Yeah.

Elliot Gardiner: but I do see some scenarios where you might get some data loss with that um The other instrumentation path um that we do offer is there's there's multiple ways to configure your underlying model within

Dan Gerlanc: Yeah.

Elliot Gardiner: these tools. So uh for the vast majority of people are not aware of this. You just have your Anthropic subscription, you have your

Dan Gerlanc: Yeah.

Elliot Gardiner: Codex subscription that goes to the Anthropic Codex server, you can actually point it to go to self-hosted models on your laptop, you can point

Dan Gerlanc: Yeah.

Elliot Gardiner: it at um AWS Bedrock, you can point it at Azure AI Foundry, you can point it at um can't remember if there's a company like two months ago that made like billions of dollars um

Dan Gerlanc: OpenRouter.

Elliot Gardiner: Yeah, OpenRouter. Yeah, exactly. You can point it at OpenRouter. Or um So with some I don't know about OpenRouter actually but certainly for Foundry and Bedrock there's another way to instrument observability by actually just looking at the model calls on the back end um So there you use a little lose a little bit of visibility into um some of the steps that's happening locally

Dan Gerlanc: Yeah.

Elliot Gardiner: but you still see maybe eighty ninety percent of what's happening just from the model logs. There's a little bit more extrapolation that you need to do. um But uh the flip side is that instrumentation is a little bit simpler cuz it's back end, sort of client side.

Dan Gerlanc: And do you so I mean I one thing I thought was interesting you said is that the hooks are kind of part of the model um which you can encode a lot of behavior in hooks that are happening. Do you trace the hook behavior as well as part of Code Telemetry? Yeah. Yeah.

Elliot Gardiner: Yep, yeah uh a hook is just one of the steps that that happens. So when a hook fires, you can see when it started, the event that triggered that hook um uh details on it, the output of the hook, if it failed or not um I've s- started to um Reach out to some folks who are doing hook development um and collaborating

Dan Gerlanc: What do you mean by hook development?

Elliot Gardiner: um So basically people who are building dev tools that are designed to just be within a hook. um so for example there's one called MCP Gawk that I'm working with that basically checks um if the definition for the MCP command that it's going to run has changed um since it was like last validated

Dan Gerlanc: uh

Elliot Gardiner: um so sort of like a security mechanism within um within the AI coding process. So anyway I just think that that's sort of an interesting. area of observability that's

Dan Gerlanc: Yeah.

Elliot Gardiner: kind of on the horizon for me is as people get more sophisticated with installing custom hooks and as those hooks start to in turn become standardized, how do we monitor that as well?

Dan Gerlanc: Yeah, cuz I mean hooks are another way you can perform operations outside of the model context.

Elliot Gardiner: Yeah. Yeah, it's you're like I you want more deterministic things, here's the way to make that happen.

Dan Gerlanc: Yeah, yeah. Th- this is one thing I like to ask a lot of people who come on the show is is what's one sum what's one thing you've built or done with agents that uh you wish more people knew about?

Elliot Gardiner: That I wish more. Oh man um Like in terms of development technique or in terms of like the

Dan Gerlanc: uh either, I guess.

Elliot Gardiner: um Yeah, I I honestly don't feel like my development technique is that sophisticated um which, yeah, is maybe ironic since I'm working on a dev tool um But no, I mean the Yeah, the Code Telemetry is built with agents um I definitely want uh people to check it out um ask questions about it, give it a try um talk to me if you have ideas. I love working with developers who are interested in um thinking critically about how coding assistants work.

Dan Gerlanc: Elliot, thanks so much for joining us today. It was great to chat with everything or chat about everything from what the agent session looks like through to making our agents work better is. So thanks again.

Elliot Gardiner: Yeah, my my pleasure. I really appreciated this chat, giving me a bunch of ideas that um you know I wouldn't have thought of on my own, so thank you.
