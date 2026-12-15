---
{
  "id": "2bcb9e39669f152e",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "The Rise of the Software Factories",
  "date": "2026-11-19",
  "published": "2026-11-19T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/the-rise-of-the-software-factories/",
  "audio": "https://media.transistor.fm/81856baa/00172ed9.mp3",
  "duration": 2179,
  "description": "AI coding agents have made individual developers dramatically more productive, yet most organizations aren’t seeing anything close to that gain at the company level. A key reason is that shipping a feature to production involves far more than writing code. Triage, review, context, guardrails, and human approvals all surround the work, and agents add new risk by acting in ways teams can’t always see or control. Turning individual gains into real organizational throughput, has become one of the central challenges of the agentic era. Port is an AI software factory platform that lets platform engineers build, operate, and govern an AI software factory which is a layer that sits above the coding agents. The factory is model and agent agnostic while supplying a context lake that encodes an organization’s taxonomy and data, governance, and guardrails across each stage of the software lifecycle, human-in-the-loop checkpoints, orchestration across different agents, and a registry of approved agents and skills. Yonatan Boguslavski is the CTO and a co-founder at Port. In this episode, he joins Kevin Ball to talk about the shift from writing features to “factory engineering,” how a context lake structures organizational knowledge so agents can actually use it, how governance works across an agentic software lifecycle, and the build-versus-buy question of where a platform like Port fits. Full Disclosure: This episode is sponsored by Port Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post The Rise of the Software Factories appeared first on Software Engineering Daily .",
  "transcriptSource": "transcribed from audio (google/gemini-2.5-flash-lite)",
  "words": 19211,
  "slug": "2026-11-19-the-rise-of-the-software-factories",
  "summary": "Yonatan Boguslavski, CTO and co-founder of Port, talks with host Kevin Ball about why individual AI coding gains aren't translating into company-level throughput, and what it takes to build an \"AI software factory\" layer above coding agents. He describes Port's context lake (an organization-specific taxonomy plus ingested engineering data), governance and MCP tooling for agents, and the shift from writing features to \"factory engineering.\" The episode is sponsored by Port.",
  "takeaways": [
    "Define the organizational taxonomy first — what a service, environment, deployment, and workload mean in your company — the way you'd design an ERD before ingesting any data, says Yonatan Boguslavski.",
    "Ingest from Git, Datadog, Kubernetes, and AWS, mapping monorepo folders or whole repos to services, then join ownership from Jira users, PagerDuty schedules, and CODEOWNERS files to answer \"who owns this and who's on call.\"",
    "Keep the context lake fresh with a full sync plus real-time listeners, so a new pod or pull request shows up in the platform immediately.",
    "Handle taxonomy exceptions with intermediate blueprints (e.g., separate blueprints for repo and monorepo layouts) plus scorecards and initiatives that nudge teams via Slack or Teams to add missing tags.",
    "Expose logical MCP servers with renamed tools — e.g., a single \"get current incident\" tool — so agents never see internal concepts like blueprints and entities, and configure different servers per persona and use case.",
    "Instrument MCP tool usage: Port reports which agent called which tool and whether it succeeded, which Yonatan notes is only a first step since fixing the incident process usually requires changes downstream.",
    "Under \"factory engineering,\" engineers write skills, supply context, and write evals rather than features — and every production incident should generate an eval so the agent handles it better next time.",
    "Build rather than buy the factory itself: Yonatan argues no off-the-shelf software factory fits, so teams should own skills, evals, and taxonomy while using a platform for tool access, data, orchestration, and monitoring."
  ],
  "topics": [
    "ai agents",
    "platform engineering",
    "infrastructure",
    "governance",
    "devtools"
  ],
  "guests": [
    "Yonatan Boguslavski"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# The Rise of the Software Factories

**Software Engineering Daily** · 2026-11-19 · 36 min · [Original episode](https://softwareengineeringdaily.com/podcasts/the-rise-of-the-software-factories/)

## Summary

Yonatan Boguslavski, CTO and co-founder of Port, talks with host Kevin Ball about why individual AI coding gains aren't translating into company-level throughput, and what it takes to build an "AI software factory" layer above coding agents. He describes Port's context lake (an organization-specific taxonomy plus ingested engineering data), governance and MCP tooling for agents, and the shift from writing features to "factory engineering." The episode is sponsored by Port.

## Takeaways

- Define the organizational taxonomy first — what a service, environment, deployment, and workload mean in your company — the way you'd design an ERD before ingesting any data, says Yonatan Boguslavski.
- Ingest from Git, Datadog, Kubernetes, and AWS, mapping monorepo folders or whole repos to services, then join ownership from Jira users, PagerDuty schedules, and CODEOWNERS files to answer "who owns this and who's on call."
- Keep the context lake fresh with a full sync plus real-time listeners, so a new pod or pull request shows up in the platform immediately.
- Handle taxonomy exceptions with intermediate blueprints (e.g., separate blueprints for repo and monorepo layouts) plus scorecards and initiatives that nudge teams via Slack or Teams to add missing tags.
- Expose logical MCP servers with renamed tools — e.g., a single "get current incident" tool — so agents never see internal concepts like blueprints and entities, and configure different servers per persona and use case.
- Instrument MCP tool usage: Port reports which agent called which tool and whether it succeeded, which Yonatan notes is only a first step since fixing the incident process usually requires changes downstream.
- Under "factory engineering," engineers write skills, supply context, and write evals rather than features — and every production incident should generate an eval so the agent handles it better next time.
- Build rather than buy the factory itself: Yonatan argues no off-the-shelf software factory fits, so teams should own skills, evals, and taxonomy while using a platform for tool access, data, orchestration, and monitoring.

<sub>Transcript: transcribed from audio (google/gemini-2.5-flash-lite). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Kevin Ball: AI coding agents have made individual developers dramatically more productive, yet most organizations aren’t seeing anything close to that gain at the company level. A key reason is that shipping a feature to production involves far more than writing code. Triage, review, context, guardrails, and human approvals all surround the work, and agents add new risk by acting in ways teams can’t always see or control. Turning individual gains into real organizational throughput, has become one of the central challenges of the agentic era. Port is an AI software factory platform that lets platform engineers build, operate, and govern an AI software factory which is a layer that sits above the coding agents. The factory is model and agent agnostic while supplying a context lake that encodes an organization’s taxonomy and data, governance, and guardrails across each stage of the software lifecycle, human-in-the-loop checkpoints, orchestration across different agents, and a registry of approved agents and skills. Yonatan Boguslavski is the CTO and a co-founder at Port. In this episode, he joins Kevin Ball to talk about the shift from writing features to “factory engineering,” how a context lake structures organizational knowledge so agents can actually use it, how governance works across an agentic software lifecycle, and the build-versus-buy question of where a platform like Port fits. Full Disclosure: This episode is sponsored by Port Sponsorship inquiries: sponsor@softwareengineeringd

Yonatan: Jonathan, welcome to the show.
Kevin Ball: Hi, thank you for having me.
Kevin Ball: Absolutely. Well, let's get started with a little bit of your background. So can you share a little bit of your career to date and what brought you to Port?
Yonatan: Yeah, sure. So I worked for many years in the intelligence unit in Israel, and I worked in the platform department. And we had like a simple but difficult problem to give services for thousands of developers in this unit. And we always should find the tradeoff between giving them the opportunity to run fast, but also we as the platform infra team to make sure that we keep our standards, that they don't do like misconfiguration, and always we you need to find this balance. And it was super fun. And then with my business partner and the CEO, we decided that, okay, the problem that we solved for so many developers in the intelligence unit, it's basically the same problems for other companies. And we thought, how we give the best tools for the platform engineers to build the platform that they expose to developers, so they can run freely, but still the platform team and the infra team will be able to sleep well at night. And now with agents, the problem is like 100 times bigger. So it's even more challenging, but also more fun.
Kevin Ball: Yeah, that makes sense. So let's maybe talk through what that evolution has looked like. What was Port originally and then how has it evolved for our new agentic era?
Yonatan: Yeah. So I will start with the most simple example. A developer wants a database or a S3 bucket. But we can't just give him access to AWS. Like there is so many parameters, so many things that he can just do mistakes. We want to create some abstraction for the developer. That will choose just the parameters that he needs. And of course, we can give also different options for different personas in the organization. So maybe the front-end developer will see like a free parameters, but the back-end developer will see 10. And also in each company, so you have abstraction for each persona, but also for each company, you have their own abstraction. And the developer just fill in the relevant properties. And behind the scenes, you can create like a flow that opening a pull request with Terraform code and the behind the scenes you do the things in the right way. And eventually like the developer get all the information that he needs and also ways to operate in this. Not only the creation, but also the second day, and they will be able to also add resources, change resources and so on. And it's one example of creating database, but it's for everything. For creating repo, for changing secret, for adding feature flag. So this is one part, like the self-service. And also the context. So we wanted to create like a context for developers. So as a developer, I log in, I see a service catalog of all the services in the organization. And I have the context. I can do like a right click on a service. And then it will ask me, okay, you want to add S3 bucket to this service? Why? And it will open the pull request in the right place.
Kevin Ball: So if I'm understanding correctly, you're essentially providing for companies their ability to run internal versions of like a Heroku or Versal style thing where it's infrastructure as a service, kind of constrained enough that you're able to very predictably generate the appropriate Terraform code.
Yonatan: Yeah, and it's not only Terraform. We basically sit on top on all the tech stack of the company. So if you work with Terraform, Jenkins, Git, GitHub, Azure, AWS, we are abstraction on top of it. So you choose the way you work, and we just give you the platform team to abstract it for the different personas. It can be the security teams, the developers.
Kevin Ball: Awesome. So now as you highlight with agents, there's a whole new world here. What has evolved within Port for that?
Yonatan: Yeah. So the first step it was that, okay, now I want to ask those things also from my using MCP, from my IDE, from Carezer, from cloud code. And I want to run also agents that not run on my local machine, also need those resources. And you need to start to build the organizational language. Also the agents need this organizational language. So we talked about like the service catalog. But what does it mean service? In every company, service means something differently. What is environment? What is workload? So you need to create this organizational language. We call it context lake. Also the same way you need for developers, the same thing for agents. So first of all, when they understand that they need to roll back a service, an agent, for example, if you try to create some self-healing incident agent, you want that the roll back tool that you give to the agent will run specific Git workflow, a specific Git workflow that the platform engineers decided that this is the best way to do a roll back. And you want to do a roll back to specific service. So you import, you define what is service, what operations the agents can do on the service. And behind the scenes when the agent decide to do roll back operation, you automatically make sure that it triggers this specific Git workflow, or do this specific pull request, or specific CLI command.
Kevin Ball: Yeah. Okay. So there's a lot of different pieces to unpack. Let's start with the context lake, because I think this is something that a whole bunch of people are trying to solve right now and figure out, okay, how do I create this, how do I keep it up to date and maintain it as things change, and how do I expose it appropriately to agents at the right time. So what does that look like for you?
Yonatan: So creating the context lake, it's couple of stages. So the first stages, as I mentioned, first of all, you need to create the taxonomy. Of how everything works. So as I said, like what is service, what is environment, what is deployment, what is workload, workload is app or lambda, it's new relic service, that you need to define what it means in your organization. So you define first of all, the organizational language.
Kevin Ball: And how structured is that definition? Is that like mapping to deterministic primitives that you have, or is that like free form text for an agent or something like that to interpret?
Yonatan: So it's like designing an ERD in database. You need to configure before you start ingesting data, you first of all, just decide about the objects that you have and the relationship between them. So you say like, every service can be deployed on couple of environments. So you create like a service, deployment, environment, you create many relationships between them. You really define the.
Kevin Ball: So you are kind of building that structured definition. That's fantastic. Okay, cool.
Yonatan: You build it by yourself. Of course, we have AI to help you to build it, but you need to define it. And then you start to ingest information from the different systems. So we are mainly want to be the engineering context lake. So you connect to Git, data dog, Kubernetes, AWS, and you start to map the data to the objects that you created. So again, I will take the example of service. If you want to map services. So if you work in mono repo, so you are going to map folders to service. But if it's not mono repo, you are going to map repo to a service. So we give you all the easy ways to configure the data to your language. Then you also start to connect between the different tools. So you bring like, let's take the ownership app. So you bring Jira users, page duty owners, the code owners file. And now you want to create a map to understand like, okay, this service, who is the owning team? On this service, who is the on call? And which page duty owner service related to this repository? So a lot of connection that you want to create in order to give a good context to the agent.
Kevin Ball: And how do you handle the data freshness? So once you've done your wiring, are you observing changes as they happen? How is that happening?
Yonatan: Yeah. So we like a full sync. We bring all the data. And then we have like listening to a changing in real time. So if some pod, you keep the pod in your Kubernetes, you will see it in the platform. There is a new pull request, you will see it immediately in the context.
Kevin Ball: Got it. Okay. That makes sense. Question I had related to taxonomies. So every organization that I've ever worked at, there is like the aspirational taxonomy, how we want everything to be defined. And then there's the tech debt pieces that don't actually fit that taxonomy yet because this service is actually split across these five places or this isn't really well factored or what have you. How do you deal with exceptions to the taxonomy?
Yonatan: So because both is so flexible, we also give you a way to handle it. So you can create like maybe in your taxonomy, it's not perfect, but maybe a blueprint for repo and a blueprint for mono repo. It's not perfect, but maybe you can do it as a middle step to the end goal. We also have a concept of score card and initiatives. So for example, sometimes you can't map everything perfectly because you don't have tags on your cloud resources. And in order to map it, you need that all the cloud resources will have the relevant tags. So you can create campaign and initiatives as a platform engineer in the company and start to send different nudges on slack, on teams, to the different teams to put the relevant tags. And then it's like we give you a way to encourage the teams to work in a more accurate way with the standards of the organization.
Kevin Ball: Yeah, nice.
Kevin Ball: I am curious to get into this MCP piece. So there are a couple of different things you mentioned there that I want to dig in. So one, you mentioned we can talk about connectors and MCP and like how to do that. Before we do that, I'm actually curious to dig a little bit more into the logical MCPs. Now, are these like from the perspective of an agent, these are new MCPs that I'm adding up, or this is a configuration and it changes the configuration of a single server I've already linked? What is that actually end up looking like from an implementation standpoint?
Yonatan: Yeah. So as a platform engineer, I give tools to the platform engineer. You can create import couple of MCP server. Really like for the agent, it will look like a completely separate MCP server. And then you can configure the name of the tools. So instead of like using port API, and things like that, we have concept blueprint and entities. But we don't want that the agent in the company necessarily, he shouldn't know what is blueprint and entities. He just want a one tool called get current incident. So you can really configure the names and the parameters and what data you can access in a really easy way. And then you configure for the right use case and persona, you can create couple of MCP servers. And then when you create an agent, in cloud manager agent, in Carezer, you can just configure the right one.
Kevin Ball: And is that something like, let's think about the lifecycle of this. So if you create one of these, say you have an incident MCP. And I am a platform engineer. I am managing that MCP. That's my ownership. What tools do I have from Port to like see, is it working well? How might I change that? How is it being queried? Those types of things.
Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't have like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.
Kevin Ball: It's probably is downstream a few steps. Yeah.
Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to improve your real incident process.

Kevin Ball: It's probably is downstream a few steps. Yeah.

Yonatan: But yeah, we give you like analytics of which agent use which tool, if it was successful, if it was not successful. And then you can

Kevin Ball: And you can use that data to like see, is it working well? How might I change that? How is it being queried? Those types of things.

Yonatan: Yeah. So we give you analytics on the MCP tools that you use in Port. So I don't like it's still not easy to always to improve the only the MCP. Eventually you need to improve a lot of stuff to

Kevin Ball: Eventually you need to improve a lot of stuff to

Yonatan: categories from like doing the work itself. So we are sitting above even the cloud agents and give the platform team the option to create this software factory with context, governance, self-improving factory. We see that companies like every company wants it, but like coding agent companies like Devin for example, or Kepler they're focusing like how to build the best harness, the best agent. But there is a lot of layer on top of it that you want to make sure not only the developer itself becoming like 10x better, but the whole becomes 10x better and this is where Port comes in.

Kevin Ball: Yeah. So that kind of points to this interesting question around like what is the role of an engineer in this new world? What is happening with software engineers, you know, in the world that Port is enabling?

Yonatan: It's a big transition. So still like the developers are writing the code and I think it's still like the complex part of the code, they're still going like to be responsible on creating like the new design architecture, the complex feature, they will take part of the product work. But there's also like a new term of factory engineering. How the developers, again, they don't be like the feature itself. They're building the factory line to make sure the agents can deliver the feature in the best way. So they see like they write the skills, they provide the context, they writing the evils. And eventually we want from every feature that produce an incident to create an evil. So for the next time the agent will know how to operate better. So instead of software engineering, it will be factory engineering and I think it will be very similar to coding, but just like you will focus on how to improve the factory and not writing the features themselves.

Kevin Ball: And some people are investing in the factories and are saying, hey, this is a competitive advantage for us. We're going to be better at this than everyone else. Obviously, you're saying, hey, like this is its own specialty. You should outsource the how all the pieces work to us. Like what is the build versus buy look like here and what is the case for like, hey, this is infrastructure that we should, you know, have Port do for us?

Yonatan: Yeah. So we see Port as a builder tool. Port is a platform for build, operate and govern your software factory. So you build using Port. We really believe that in every company, every company is a snowflake. There is their own processes, the way how much they want to give to autonomy to agents, how much guardrails they want to put, what kind of they deploy every minute or they deploy once a week. So every really every company works in a different way. And we want to give the best tools for the different dev teams, for the different platform teams. Eventually to create a factory that fits their specific needs. So I don't think that you can buy just a software factory, a software factory product out of the shelf that you just like bring your gig backlog and that's it. To your company, you need to build it. And we see like you build with Port, the same kind of like you build with Laravel websites, so you build with Port the factory lines. So a lot of things you want to own, like writing the skills themselves, the writing the evils, deciding about the taxonomy of your organization. So you want to build it. But you don't want to manage like all the back to decide which tools each agent can access, which data, how to trigger the different agents and to monitor them. So a lot of things you can use with tool like Port, but still a lot of part of your factory, you need to build it yourself and Port can help with a lot of parts there, but still you need to own it.

Kevin Ball: Yeah, that makes a lot of sense. I think the one other sort of question I have is what's next? Where is this going? Like it's hard to project in our current AI world, feels like things are really moving very quickly. But like what's on the horizon for Port, what are you tackling next and where do you see this going?

Yonatan: So we really believe that you can get to a situation that you have like zero bugs, zero vulnerabilities even with the fact that agents just writing more and more code. But you can get to a situation like this, but you need to build the right process and the right guardrails and the right context. And we want to help to more and more companies to get to it. What we see next. So eventually there is a lot of still it's not a dark factory. It's not like just you put the agents and they do all the work and the human like we don't need them. There is a lot of interaction between a human and the agent like providing more context, changing the skill and so on. And we want to create like more proactive agent inside the factory. I will give an example, a supporting engineer opened the ticket to the factory. But the ticket was not perfect, a lot of info is missing. So we want the factory will go to the will speak with the supporting engineer in Slack and ask him the relevant questions. And then we led it to the factory. And then maybe in after the coding, we even realized that okay, we have some misalignment with two different product teams because the spec contradicts a little bit. So maybe we want to add both those product managers to the factory and try to get again the relevant context for the coding agent to make the right decisions. So how we to make it more to handle those not happy flow situation in a more human way. And this we also see part of the factory's job to to make sure we get all the relevant context from the humans and give them all the relevant context.

Kevin Ball: Awesome. Well, we're getting to the end of our time here. Is there anything that we haven't talked about that you think we should discuss before we wrap?

Yonatan: I don't think so. It's really exciting times. Every week there is something new and we see like the platform teams, the AI excellence teams like they're responsible of bringing the AI to SDLC. And it's just like fascinating to work with those teams and to make those add AI to the SDLC and just to see like the whole becomes 10x more efficient, 10x more organized, 10x more secured. It's exciting times and again, thank you for having me.
