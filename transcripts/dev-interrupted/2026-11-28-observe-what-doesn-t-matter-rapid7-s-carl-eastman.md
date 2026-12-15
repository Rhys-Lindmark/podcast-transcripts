---
{
  "id": "d142eba45c77a2b7",
  "feed": "dev-interrupted",
  "show": "Dev Interrupted",
  "title": "Observe what doesn’t matter | Rapid7's Carl Eastman",
  "date": "2026-11-28",
  "published": "2026-11-28T00:00:00.000Z",
  "link": "https://devinterrupted.substack.com",
  "audio": "https://www.buzzsprout.com/1422892/episodes/20191831-observe-what-doesn-t-matter-rapid7-s-carl-eastman.mp3",
  "duration": 2003,
  "description": "One Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Insights: Go beyond DORA with AI-powered recommendations and dashboards to measure and improve performance. AI-Powered Workflow Automations: Use AI-generated PR descriptions, smart routing, and other automations to reduce developer toil. MCP Server: Interact with your engineering data using natural language to build custom reports and get answers on the fly. OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Insights: Go beyond DORA with AI-powered recommendations and dashboards to measure and improve performance. AI-Powered Workflow Automations: Use AI-generated PR descriptions, smart routing, and other automations to reduce developer toil. MCP Server: Interact with your engineering data using natural language to build custom reports and get answers on the fly.",
  "transcriptSource": "transcribed from audio (google/gemini-2.5-flash-lite)",
  "words": 43907,
  "slug": "2026-11-28-observe-what-doesn-t-matter-rapid7-s-carl-eastman",
  "summary": "Carl Eastman, a principal software engineer at Rapid7, talks with host Andrew Zigler at Grafana's ObservabilityCON in San Francisco about restarting a stalled observability practice by using adaptive telemetry to cut metrics costs and reinvesting the savings into logs and traces. He also describes how Rapid7 is wiring Grafana Assistant and MCP into deployment tooling so releases are validated and rolled back automatically, and how AI coding agents and citizen developers are changing what telemetry gets produced.",
  "takeaways": [
    "Carl Eastman caught a jump from 30 million to 40 million active series on a Saturday morning by watching Rapid7's cardinality dashboard against a known daily baseline, then traced it to a single offending metric.",
    "Grafana gives roughly a 36-hour window to drop unwanted series with an adaptive metrics rule before the spike hits the monthly bill, which is how Carl removed the 10 million extra series.",
    "Carl suspects the spike came from an overeager coding agent enabling auto-instrumentation on a Friday afternoon deploy, and notes nobody has asked for that metric in the year since he dropped it.",
    "Rapid7 did not cut its observability budget after the adaptive telemetry savings; it reinvested them into shipping logs and traces, then layered on adaptive logs, profiling, and traces to keep shrinking the bill.",
    "Rapid7 is changing its deployment tooling so a deploy hooks into Grafana Assistant, checks metrics, logs, and traces, and decides whether to ramp a canary up or roll the release back automatically.",
    "Carl built a Grafana Assistant skill that compares a service's behavior before and after each deployment, and Rapid7 is also connecting its coding agents to Grafana's MCP gateway.",
    "Carl argues the practical framing is 'observe what matters' — adaptive telemetry is the inverse, observing what doesn't matter so you can stop paying for it.",
    "Carl warns that AI-written code in unfamiliar languages is eroding domain expertise, making code review harder and pushing the responsibility onto experienced engineers to build durable practices so citizen developers can ship safely."
  ],
  "topics": [
    "observability",
    "ai agents",
    "pricing",
    "platform engineering",
    "devops"
  ],
  "guests": [
    "Carl Eastman"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Observe what doesn’t matter | Rapid7's Carl Eastman

**Dev Interrupted** · 2026-11-28 · 33 min · [Original episode](https://devinterrupted.substack.com)

## Summary

Carl Eastman, a principal software engineer at Rapid7, talks with host Andrew Zigler at Grafana's ObservabilityCON in San Francisco about restarting a stalled observability practice by using adaptive telemetry to cut metrics costs and reinvesting the savings into logs and traces. He also describes how Rapid7 is wiring Grafana Assistant and MCP into deployment tooling so releases are validated and rolled back automatically, and how AI coding agents and citizen developers are changing what telemetry gets produced.

## Takeaways

- Carl Eastman caught a jump from 30 million to 40 million active series on a Saturday morning by watching Rapid7's cardinality dashboard against a known daily baseline, then traced it to a single offending metric.
- Grafana gives roughly a 36-hour window to drop unwanted series with an adaptive metrics rule before the spike hits the monthly bill, which is how Carl removed the 10 million extra series.
- Carl suspects the spike came from an overeager coding agent enabling auto-instrumentation on a Friday afternoon deploy, and notes nobody has asked for that metric in the year since he dropped it.
- Rapid7 did not cut its observability budget after the adaptive telemetry savings; it reinvested them into shipping logs and traces, then layered on adaptive logs, profiling, and traces to keep shrinking the bill.
- Rapid7 is changing its deployment tooling so a deploy hooks into Grafana Assistant, checks metrics, logs, and traces, and decides whether to ramp a canary up or roll the release back automatically.
- Carl built a Grafana Assistant skill that compares a service's behavior before and after each deployment, and Rapid7 is also connecting its coding agents to Grafana's MCP gateway.
- Carl argues the practical framing is 'observe what matters' — adaptive telemetry is the inverse, observing what doesn't matter so you can stop paying for it.
- Carl warns that AI-written code in unfamiliar languages is eroding domain expertise, making code review harder and pushing the responsibility onto experienced engineers to build durable practices so citizen developers can ship safely.

<sub>Transcript: transcribed from audio (google/gemini-2.5-flash-lite). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Andrew Zigler: Welcome to Dev Interrupted. I'm your host Andrew Zigler and I'm on site today at Observability Con by Grafana here in San Francisco. And we're talking with leaders about how observability has changed for them and the things that they're doing to change how they work with tools. I'm sitting down with Carl Eastman. He's a principal software engineer at Rapid7 and we're going to be talking today about the opportunities that he saw on his own team for resuscitating an observability practice that had simply gone out of vogue within his company and using it to agentically transform and see opportunities beyond what was immediately available. So I just want to start by saying, you know, Carl, we were chatting a little bit before we started, you're a listener of the show. I'm really appreciate that. It's so great to have somebody who who listens to the show here. And I just want to start by saying like, what is it been like for you to be here at Observability Con and how's your conference been so far?

Carl Eastman: Yeah, it's been really good. I mean, I work with a lot of people at Grafana, so it's really nice to actually meet them in person. Um, because they are a fully remote company, so they don't have offices you can go into. So it's a lot of slack, it's a lot of zoom and everything. So it's really, really been great to physically meet them.

Andrew Zigler: Yeah, just like get back together, right? You know, reminds me, is Rapid7, are y'all fully distributed? Do y'all have offices? Do you work in person?

Carl Eastman: Uh, we have offices, but it's mostly we're we're hybrid. So going to the office a couple days a week, which is really good because you get that in person contact. But we are a global company, so we got offices around the world.

Andrew Zigler: So when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other. And, you know, you mentioned about how observability initially had kind of stalled out. It wasn't really going anywhere. You had to revisit the problem. And part of that problem was, you know, cost surrounding being able to leverage the knowledge and the stuff out of observability. And that's something that I think we've been talking about actually a lot here today, um, obviously about balancing the cost of your product and your engineering org versus like the ratio of how it's your investing into observability and and actually having the right kind of tooling. And if that tooling is really expensive and hard to work with and bulky, then it becomes slower, more expensive to fix the problems that actually matter to your customers. And so by investing in, in making that practice faster and lighter, and then using the cost savings, not just like the pocketing it, but really redirecting that mental attention and all of that money into new processes, new resources. And then suddenly observability becomes part of a virtuous cycle that's allowing you to start, uh, leverage newer technology and move faster, ship things and understand incidents even.

Carl Eastman: Yep. So, um, when you're globally distributed, I think the stakes are even higher to have really good, uh, ways of communicating within your own company about what matters and about what the real state of things are. And I kind of want to start just by getting a sense of what maybe agentic, uh, engineering and agentic transformation within Rapid7 has looked like. And then how did that, uh, ultimately then start to open the door to revisiting observability as like a first practice?

Carl Eastman: Yep. So a couple years ago, our observability journey like stopped. I mean, we were with a different vendor and, um, there were just really costly. We couldn't only look at our metrics at that point. We couldn't really look at logs or traces. Um, and there wasn't, it just kind of stalled. So, um, at that point we, we did a, uh, proof of concept, picked a couple different vendors. Grafana was one of them. And, um, during the evaluation, one of the things we we saw was their their adaptive telemetry. And at that point it was called adaptive metrics. And we saw the the potential there. And I was a short POC, so we couldn't really dig into that much, but we saw the potential. So, um, we signed a contract and we started moving and we moved all of our metrics over. And then we started turning on the adaptive telemetry stuff, start reducing our bill. Then it's great, we're saving money. But we didn't like drop our budget to nothing from all the savings. We actually reinvested that saving. So now we're shipping logs and we're shipping tracing in. And then adaptive telemetry came out. So now there's adaptive logs, adaptive profiling, adaptive traces. We can keep turning all that stuff on, just to kind of keep shrinking our bill down. But then it keeps lending us use more of what Grafana has to offer. Um, and then they've come out with Grafana Assistant, which has been fantastic. There's, um, so many people are using it in so many different ways. Um, it's phenomenal. Then their MCP gateway, and, um, we're hooking our quad code into it. And it's just, it's been very transformative.

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each

Andrew Zigler: It sounds like Grafana becomes like the workspace, the work platform almost on which like teams are able to understand the work that they're doing and communicate it with each other.

Carl Eastman: Yeah, and I think that's a really great place for how like you have to have the tooling to understand who your users are because your users will surprise you. And you can't work with off of the assumptions. You had just as a assumption, I use it and maybe like some other people like, no, it actually ended up being this incredible thing that otherwise would have been largely invisible to you if you didn't have that kind of observability to reach into it. And I think like that becomes like a huge opportunity for folks of just like getting signal. Like I'm building a bunch of stuff, we're shipping a bunch of things, we're making a bunch of skills, but like are people using it? Is it working for people? And part of that too is like creating an ecosystem, I think, where instead of getting pockets of people reinventing the same process over and over again, having a good like company-wide approach like this is how we use AI, this is what we, this is what we care about, this is our north star, these are our, these are how we measure AI ROI, right? These are how we think about our delivery. And so I'm curious like how y'all think about like, you're using observability now and you're using it to obviously use agents to ship code. And how has that enabled your SDCs to just move faster, address bottlenecks, and just curious like how your own SDC has evolved at Rapid7?

Andrew Zigler: Yeah, so it's currently evolving right now. Um, so I mean, we're actually having a new initiative where we're changing the deployment tooling. Okay. Probably a little painful to move through.

Carl Eastman: Yeah.

Andrew Zigler: But, um, we're tying that into Grafana Assistant and everything, to where now somebody makes some code, code review it, we deploy it, but the deployment checks and validates that it was a successful deployment. So it hooks into Grafana, looks at metrics, logs, traces, all that stuff. Makes a determination, is this a good release? And then it's slowly starts rolling that release out or it's a bad release.

Carl Eastman: Yeah, pull it back.

Andrew Zigler: Yeah, pull it back. So puts it in a canary first, puts some bit of test data into it, or puts a small sample of real data going into it to validate. And then it just starts ramping up or ramping back down. Yeah, yeah. Because like, you can like, you can use that as a safety net. I can be bold, I can have this experiment, we can push it, we can try it. And then I can trust my tooling to know the second that things are going to start going wrong or if there's a problem. And then we also have the tools to immediately pull it back or otherwise rectify the issue. And that was like, before AI, like shipping code scary. Because it's like, you're changing, you're changing the environment and you're doing it in a way where like, now you have to rely on all of the things that you've built yourself to see all of this stuff. And you have to accept that as a human, there are still going to be blind spots. So when you push something out on a deploy, it's like, hold your breath. And then it goes out, right? It's like that's why things like a Friday deploy, right? Gets like a bad rap because no one wants to push on a Friday because like if it goes wrong, we don't want this triage to go into the weekend. And so, however, with agents, I think it completely changes the math on like how bold you can be and what you can push.

Carl Eastman: Dev Interrupted is brought to you by LinearB. Before you hand agents more of the pipeline, you need three answers. Where does your engineers' time still go? Does agent work actually hold up? And which models have earned more scope? LinearB's software factory dashboard answers them for you. It shows who did every step of every merge pull request, compares agent code against your teams, and plots each model you use by efficiency and token cost per merge pull request. Agents earn autonomy one step at a time. See your next step at linearb.io.

Andrew Zigler: I'm curious to know too about like when you're pushing in that environment, uh, there's something about like code proliferation right now. There's just so much code. Everyone's writing code, everyone's a coder now, citizen developer.

Carl Eastman: Yeah, I know. I heard that. Yeah, we talked about that. Citizen developer on the panel, uh, here at Observability Con that I just hosted. And so, you know, like that kept, when the when the CISO Grafana brought up citizen developer, I was like, that kept him up at night. And you know, I really thought about how ultimately that's a communication problem. It's an interpersonal upskilling, uh, creating the right environment for your non-technical co-workers to leverage these technical tools. Because we have to acknowledge that the nature of all work that we're doing is just transforming. And as engineers, we're kind of first the fall into it all because we were already in the mechanics and stuff of the computer. But we know that that same kind of fate is going to come for all of the knowledge working industries and people behind us eventually. So we have this responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning, I was getting up, having a cup of coffee, and, um, what do you do on Saturday morning having coffee? Log in to Grafana. And, um, I happen to know, yeah, that's what we do.

Andrew Zigler: Yeah.

Carl Eastman: But, um, I was just drinking my coffee and I happened to go look at our cardinality dashboard. And, um, I know from day to day how much data is regenerating, how many series of data and everything. And it was around 30 million series was our average. And I was drinking my coffee and all of a sudden I saw it jump to 40 million. Which is a significant change. And, um, you get billed on your series. And I know because I remember looking at it on Friday and now Saturday. So 10 million came from somebody somewhere. So thankfully Grafana gives you about a 36-hour window to to fix those things. So that it doesn't affect your bill for the month. So I very quickly went in, I found the metric that was the offender, went into adaptive metrics, created a rule, dropped the 10 million. That was about a year ago. Nobody's asked me for that metric. So I think a citizen developer, um, on Friday afternoon to deploy production with an overeager coding agent.

Andrew Zigler: Yeah.

Carl Eastman: And, um, I'm going to look at everything going on in this. I mean, with auto instrumentation and AI now, it's like, yeah, it's like you're, you're coding agent wants to make you happy. I'll turn on your auto instrumentation. Here you go. Boom. Is it good? Ah, okay, good boy, good boy. But on the back end, that was 10 million series that came out of nowhere that didn't matter. And, um, so I'm really thankful that Grafana has that technology to show us a lot of the stuff that that doesn't matter.

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's on, uh, one of my themes of my talk is observe what matters. And with Grafana, with the adaptive telemetry stuff, um, it's the inverse of that. It's observing what doesn't matter is what adaptive telemetry is. Um, I remember one Saturday morning over coffee, Carl Eastman watched his company's metrics jump from 30 million series to 40 million. The Rapid7 principal software engineer traced the spike to a change he suspects came from an overeager coding agent switching on auto instrumentation, and dropped it with an adaptive metrics rule before it reached the bill. Recorded on site at Grafana's ObservabilityCON in San Francisco, host Andrew Zigler sits down with Carl to talk through how Rapid7 revived a stalled observability practice by reinvesting its Grafana savings into logs and traces. Carl also shares the Grafana Assistant skill he built to compare a service before and after each deployment, and who turned out to be the assistant's heaviest users at Rapid7. How to know when your software factory is ready for more autonomy Come bake with us at The Great Business Bake Off Follow the show: Subscribe to our Substack Follow us on LinkedIn Subscribe to our YouTube Channel Follow the hosts: Follow Andrew Follow Dan Follow today's guest: Rapid7: The cybersecurity company where Carl is a principal software engineer https://www.rapid7.com/ Connect with Carl: LinkedIn OFFERS Start Free Trial: Get started with LinearB's AI productivity platform for free. Book a Demo: Learn how you can ship faster, improve DevEx, and lead with confidence in the AI era. LEARN ABOUT LINEARB AI Code Reviews: Automate reviews to catch bugs, security risks, and performance issues before they hit production. AI & Productivity Ins

Andrew Zigler: Yeah, I think like that's such a smart distinction. Like we, we, I guess earlier too about how, when you, uh, sometimes when you have really great observability, it's all about then eliminating the things that you should not be paying attention to. It's more about knowing what was fine, then always just focusing on what were the problems because they sharpen each other. And I think like, that's, uh, I totally know what you mean about like, you know, the very eager citizen developer and their shipping things and this is why I think, um, you know, things like adaptive metrics, adaptive telemetry are so critical for the way the industry works. Now, because that velocity is like, we're not, we're not just like hammering chisel and we're hitting like a statue and we're making it over time. It's more like a pedal. You know, we're pressing on a gas pedal and we're, and every time it's there's thrash and there's something that goes wrong. And maybe random went over that time. And it's just like, you have to be, you know, when it starts, the motion is going to happen regardless, right? And so because that's like the way we work now, uh, the way that we get billed also has to change now. Like there's been this huge transformation in the industry around like everyone's obsessed with consumption pricing. A lot of businesses have moved towards consumption pricing because it reflects ultimately how things are getting metered into and plugged into. Everything gets almost like drawn from a tap, almost like a faucet of water, right? And so, uh, with observability, data, it's all the same. People are going to be adding new stuff. It's like think of it like a stream, right? And it's like maybe there's an overflow. You got to open some flood gates. You got to get some stuff out of there. You have to maintain the health of the waterway because if it floods, then you're not going to learn anything from it, right? So that becomes like a responsibility, I think, of like an engineer of like, how can I create the environment so that the citizen engineers or the citizen developers shipping can do so safer and the environment can just be more adaptive and bit by bit, I think we'll get there in the industry.

Carl Eastman: Yeah.

Andrew Zigler: So, do you have any other like, uh, do you have, uh, bold predictions for how you think the craft will continue to transform into 2027? You said you've been in the engineering world for a while and you've thrown a lot of transformation. Um, like what are the things that you're most excited about or interested to see as we go into next year?

Carl Eastman: Um, I don't know if excited or maybe anxious. I mean, I've got some younger children and I'm kind of glad they're not software engineers. Because, I mean, kind of going back to the, you don't use AI in college, but you get out. I mean, I just wrote a microservice in a language I don't know. I mean, I know fundamentals. I mean, you can look at the language and kind of understand how the code is working, but I mean, some of the languages, you have some really cryptic syntax in there. And it's like unless you're that expert, then you're looking at a code review and it's like, LGM. Exactly. And, um, yeah, so it's like, I guess what stands out to you as almost like the evaporation of the domain expertise. It gets harder, like you said, like for newer developers to get in and get onboarded and learn. And that becomes your responsibility and opportunity to learn and figure it out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: t out as folks that already have a little bit of the domain expertise and can get some of the booboos and fall down and get back up because we've done it before. But then we have to then create durable practices for non-technical folks to come up behind us. And for those citizen developers to be able to ship safely too. Uh, I'm curious just like what your perspective is on like, you talk about junior developers coming in and not having maybe the skills that they need. What do you think are the skills now that make for a successful engineer?

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh, a little bit of a segue. So my talk's

Andrew Zigler: So, uh, a little bit of a segue. So my talk's

Carl Eastman: So, uh
