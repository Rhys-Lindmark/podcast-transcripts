---
{
  "id": "fdd5e2b3c1d6ddc8",
  "feed": "heavybit",
  "show": "Heavybit Podcasts",
  "title": "Ep. #62, World Peace with Shanea Leven",
  "date": "2026-12-16",
  "published": "2026-12-16T08:10:00.000Z",
  "link": "https://www.heavybit.com/library/podcasts/generationship/ep-62-world-peace-with-shanea-leven",
  "audio": "https://media.blubrry.com/heavybit/d3aeja1uqhkije.cloudfront.net/podcasts/generationship/20261014-generationship-062.mp3",
  "duration": 2113,
  "description": "On episode 62 of Generationship, Rachel Chalmers sits down with Shanea Leven, co-founder and CEO of Empromptu, to discuss why most AI pilots never reach production. Shanea explains why she is building for regulated industries like healthcare and finance, how her platform lets users define and measure AI accuracy for themselves, and why she believes companies should own their models instead of renting them. The post appeared first on Heavybit .",
  "transcriptSource": "publisher (episode page)",
  "transcriptUrl": "https://www.heavybit.com/library/podcasts/generationship/ep-62-world-peace-with-shanea-leven",
  "words": 4871,
  "slug": "2026-12-16-ep-62-world-peace-with-shanea-leven",
  "summary": "Rachel Chalmers interviews Shanea Leven, co-founder and CEO of Empromptu, on the Generationship podcast. They discuss why most AI pilots never reach production, especially in regulated industries like healthcare and finance, and how Empromptu adds accuracy measurement, governance, deployment, and monitoring so corrections become training data for a model the customer owns. Shanea also argues companies should own their models rather than rent them.",
  "takeaways": [
    "Empromptu lets the user define accuracy themselves with a single statement of what good output looks like, then tunes the whole multi-agent system toward that goal, rather than relying on vendor benchmarks — Shanea Leven.",
    "Optimization is fully agentic: after about 30 data points, roughly a few runs of the app, the system tunes itself with no manual work from the user.",
    "The platform does edge case detection, flagging low-scoring outliers on a graph so users can fix them, and collects those corrections to improve the system over time.",
    "Everything is containerized and on-prem by default so it can deploy inside the customer's own infrastructure, with full databases, data cleaning, and PII/PHI wipers included.",
    "Prototypes built in tools like Lovable or Replit can be imported directly into Empromptu rather than rebuilt.",
    "App outputs are gathered, structured, and normalized to fine-tune the customer's own open-weight model, so the customer owns both the data and the model.",
    "Shanea's case against renting models: the Toys R Us/Amazon precedent, token prices jumping from $1,000 to $30,000, capacity being cut when plans change, and competitors converging when both run on the same model.",
    "Shanea argues most AI pilots stall because the prevailing real-time advice about building agentic systems is simply wrong, and single-point tools (governance, LLM ops, inference) don't learn from each other."
  ],
  "topics": [
    "ai agents",
    "evals",
    "infrastructure",
    "developer tools",
    "pricing"
  ],
  "guests": [
    "Shanea Leven"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Ep. #62, World Peace with Shanea Leven

**Heavybit Podcasts** · 2026-12-16 · 35 min · [Original episode](https://www.heavybit.com/library/podcasts/generationship/ep-62-world-peace-with-shanea-leven)

## Summary

Rachel Chalmers interviews Shanea Leven, co-founder and CEO of Empromptu, on the Generationship podcast. They discuss why most AI pilots never reach production, especially in regulated industries like healthcare and finance, and how Empromptu adds accuracy measurement, governance, deployment, and monitoring so corrections become training data for a model the customer owns. Shanea also argues companies should own their models rather than rent them.

## Takeaways

- Empromptu lets the user define accuracy themselves with a single statement of what good output looks like, then tunes the whole multi-agent system toward that goal, rather than relying on vendor benchmarks — Shanea Leven.
- Optimization is fully agentic: after about 30 data points, roughly a few runs of the app, the system tunes itself with no manual work from the user.
- The platform does edge case detection, flagging low-scoring outliers on a graph so users can fix them, and collects those corrections to improve the system over time.
- Everything is containerized and on-prem by default so it can deploy inside the customer's own infrastructure, with full databases, data cleaning, and PII/PHI wipers included.
- Prototypes built in tools like Lovable or Replit can be imported directly into Empromptu rather than rebuilt.
- App outputs are gathered, structured, and normalized to fine-tune the customer's own open-weight model, so the customer owns both the data and the model.
- Shanea's case against renting models: the Toys R Us/Amazon precedent, token prices jumping from $1,000 to $30,000, capacity being cut when plans change, and competitors converging when both run on the same model.
- Shanea argues most AI pilots stall because the prevailing real-time advice about building agentic systems is simply wrong, and single-point tools (governance, LLM ops, inference) don't learn from each other.

<sub>Transcript: publisher (episode page). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Rachel Chalmers: Today, I'm absolutely delighted to have a new Generationship founder on the show, Shanea Leven, good friend of the pod and now part of the portfolio. Shanea is co-founder and CEO of Empromptu, which is a platform that takes AI apps from pilot to production in regulated industries like healthcare and financial services.

Empromptu adds accuracy checks, cost controls, governance, and monitoring to AI applications and turns every correction into training data for a model that the customer owns.

Before Empromptu, Shanea founded CodeSee, a developer tool for visualizing and understanding code bases. And before that, she led developer-focused product teams at Google, eBay, Docker, and Cloudflare. Empromptu raised an oversubscribed pre-seed round led by Precursor Ventures. Shanea, it is so great to have you on the show.

Shanea Leven: I'm so excited to be here. That's a wonderful intro.

Rachel Chalmers: It is no more than you deserve. So you've had this absolutely star-studded career building for devs. Why are you building for regulated enterprises now?

Shanea Leven: At the heart of it, I'm always building for force multipliers. Way back in the day when I learned what developer tools were, because at some point I didn't even know what developer tools were, I think I got really, really excited to be building developer tools because they always enabled some other kind of effort, some other kind of work, some other kind of outcome.

And regulated industries are absolutely fascinating from a build perspective because from a generative model, from a governance model, from a constraints model, there's all of these complexities. But if you can unlock things for a regulated industry with all of these extra constraints and still keep the quality of things, you can actually really unlock it for everyone.

Because everything is so much easier than this. You tackle the really hard problems and then everything else gets easier.

Rachel Chalmers: So regulated industries in the beachhead, and then you'll have a general product, which is up to the standard required by healthcare and insurance and banks.

Shanea Leven: Exactly. And also, it turns out that the regulated industries are actually where society truly lies, right?

Like in finance, it's everybody's money, the economy's money, the world's money. It's our health. It's buildings that we live in. It's our education, right?

And that's really the things that are the most exciting, force multiplying, all of the hardest problems in the world.

Rachel Chalmers: When you and I first started talking, you were working on CodeSee, which was really cool, but nothing like this ambitious. What did it teach you that you're doing differently at Empromptu?

Shanea Leven: I didn't dream big enough.

So I consider myself to be a fairly ambitious person, but I love solving problems that seem to be impossible to solve. And we still have not really solved developers' understanding entire code bases.

Rachel Chalmers: I think we've taken a few steps back, in fact.

Shanea Leven: Yeah, I do too. That's another story.

But I think one of the things it taught me is actually how to build a company and to dispel all of the preconceived notions about building developer tools. I think in the SaaS era, when building developer tools, the prevailing understanding was you get a bunch of developers and then you charge them 1% and now you have Datadog, right?

And that can be true for first movers in the SaaS era. But I think today in agentic, and building a sustaining company, that is very different, and only very few people can make that happen for a variety of reasons.

And I think building a lasting company that grows effectively, that actually does change the world, you need to be building it slightly differently. And it also depends on the problem that you're trying to solve.

So I think I learned a ton about company building. I learned a ton about team building. I learned a ton about how to think about go-to-market and revenue and what developers want.

And how do you build for different types of developers with different knowledge, different technical knowledge, etc.? It's just a really fascinating time to be building for anybody who calls himself a developer.

Rachel Chalmers: And for a bit of backstory for our listeners, poor Shanea pitched me on CodeSee and I passed. She pitched me on an early iteration of Empromptu and I passed.

And then she came back after a year, having done more customer discovery than most founders I've ever talked to, with this juggernaut of a company. And so I paid up 4x to be part of this round. So don't be like me. Bet on Shanea.

Shanea Leven: Everybody should get in. Get in now.

Rachel Chalmers: And it's because I think that the thing that opened my eyes was this insight that you're actually tapping into. We've all talked about everyone's a developer now, but you had real use cases, had authentic testimonials from industries that are very, very hard to crack with new technologies.

Let's come back to that, because my next question is, most AI pilots never reach production. What is it that kills them? Why are particularly these regulated industries struggling so much?

Shanea Leven: Okay, this is the truth. Everything that we're doing in agentic right now, the way that we get our information about how to build agentic systems and agentic tools, is all happening in real time, right? And so the most prevailing messages are the ones that spread the fastest. However, those are not actually correct all the time.

Rachel Chalmers: The memes are not truth?

Shanea Leven: Sometimes the creators being like, oh, this is the future, or this is the future, or what OpenAI says is this is the future. When you're building, everyone can claim to be an AI expert, right? And some people are, and some people are not.

They're learning in real time. And so what we've learned today is that many people who are learning this information, learning generative, building these tools in real time, are trying to get the information as fast as possible for wherever they get their information from.

And ultimately, much of it is wrong. It's just wrong. It's just the wrong information for how to build agentic tools, period.

I tried Lovable when it was called GPT Engineer, all the code would say GPT Engineer this and GPT Engineer that, right? I was in the GPT-2 beta of ChatGPT, right?

Early, early, early. My co-founder is one of the pioneers of recurring neural nets that actually led to the development of LLMs. And so when we build platforms about how to build these agentic tools, we don't just build platforms for agentic sake, for just, oh, for the technology sake.

We care very deeply about AI accuracy. I was talking about AI accuracy before AI slop was a term that people used, right? I have the slide decks that say AI accuracy.

And we knew that that was where the world was going because you need to architect systems around generative for them to actually work and give you the output that you're trying to achieve.

And so that's what we ended up doing with Empromptu. We have the thing that we sell, which is AI accuracy, trust in AI, and ownership of your own data, ownership of your own model, making sure that the models that you have and the data that you have actually make your company more valuable.

But then under that, under those tools, are all of the things that make buying and actually delivering and deployments easy in an organization.

And there are single point solutions out there that are great, right? You've got AI governance things out there. You've got LLM ops tools that are out there. You've got deployment systems that are out there, inference systems that are out there.

But to actually make it work, you need all of those things learning from itself.

And no one is talking about that besides myself, screaming it from the rooftops, being like, you're doing it wrong, you're doing it wrong, that's why you're still getting AI slop. So that's what we've built the company on. And that's why it doesn't get to production, because the prevailing information is simply, at the end of the day, incorrect.

Rachel Chalmers: I love your articulation of the fact that, I mean, I'm old enough to remember the early days of cloud, the early days of the web, where you could just become an insta-expert by reading the documentation because everything was so new. You could read the whole world.

But the difference with the web and the cloud was that that software was deterministic. You could say that you were an expert, but there was a real answer. There was hardcore metrics that people could point to and measure whether you were telling the truth or lying. What we're talking about is non-deterministic software that we'll all try to figure out in real time, and you can set yourself up as an expert and it's really hard to gainsay you because nobody really knows what's going on inside these things.

So you're talking about bringing back a deterministic scaffolding around it. You're talking about making the models touch grass, making them understand the regulatory framework in which the enterprise is operating, the real data that it's working with, the rules of the game.

Shanea Leven: Yeah. So we are one of the first ones, from basically day zero when we started this company and built our first UI, having a measurement of AI accuracy. We've had a measure of if our system is accurate from the beginning. No one has that at all.

And people are like, well, how do you measure accuracy? And I'm like, for the first time, we actually allow the user to define what is accuracy for the thing that they are building, right? And for the picture that they have in their head. And we fine-tune the system towards that goal.

And that is what we actually need, right? To make sure that it's not these arbitrary benchmarks that OpenAI or Arena or any of these folks are creating.

Rachel Chalmers: Our model performs amazingly against our benchmarks.

Shanea Leven: It's great. You can make your own benchmarks. Awesome. No problem, right? But I'm just like...

Rachel Chalmers: I give myself an A plus on this assignment.

Shanea Leven: Correct. I'm the teacher and the student and the grader and everything is great.

And so I think that's really taught some of the folks that we work with, who require these pieces to know that things are working and getting better with the data that they add, with the products that they build, with the models that they build, because these are really, really important.

And so if we don't have a picture in our heads for how these things are measured and graded, to understand what we're trying to achieve, it's just going to be kind of all over the place. And I think that that's really what we're trying to do. We're trying to spread a different message.

There cannot just be two messages about AI, even though AI is going to be your savior, your AI is going to kill you. I think that there is a middle ground.

Rachel Chalmers: First it'll save you, then it'll kill you.

Shanea Leven: Correct, right? I think there's very different approaches that can still be a different message that still lead to a big business for Empromptu and all of our partners that we're working with.

Rachel Chalmers: So let's give this some real world scaffolding. I mean, imaginary real world scaffolding, but let's imagine for a moment that I'm an administrator within a hospital. I want to create an agent that tracks patients and makes sure that patients get where they need to go and they're in time for procedures and so on and so forth.

And this is literally a matter of life or death. We need to not leave patients anesthetized in the corridor where they might die.

I've built some prototypes in Lovable or Replit. Where did those tools leave off? Where do I need to bring Empromptu in? And what does Empromptu give me?

Shanea Leven: Great question. So one of the things that we do is we can import prototypes.

So you can just go, oh, I've got my prototype. I like it. Excellent. You can just import it into Empromptu.

We do all of the things that you would need, full databases, enterprise grade, full data cleaning. Let's say you wanted to seed that application with some data already. We can actually have a full knowledge base backend. You can just actually do all of the data cleaning. It has the PII, PHI wipers.

It's also, once you're importing that system, it's fully containerized, meaning that it can be deployed within the customer's infrastructure. It does not have to go straight to the cloud.

Rachel Chalmers: That's your Docker DNA coming through?

Shanea Leven: It sure is. Everything is fully containerized. And we did that from the start, right? Because we knew, on-prem by default is what we say, right? Because we know that enterprises need that flexibility to be able to deploy in their own infrastructure, to keep all of their data private, to move all of those things forward.

So you can deploy that container. You can deploy it to AWS. You can deploy it to your own service. You can deploy it wherever. But it also, under the hood, has all of the LLM ops tools that you would need to be able to get that output up to 98% AI accurate output.

So you have the eval system. You have the optimization. And this is not manual optimization.

It's completely agentic. So you set it once, and after about 30 data points, is just running the app a few times, we are able to just completely optimize it on your behalf. You just do it for you.

And then let's say you use the application, you get those patient data, patient number, all of those things. That output that comes out of the app can actually be gathered up, structured, normalized, and then sent to fine-tune your own open-weight model so that you're able to own that data set.

You're able to now say, hey, if I wanted to build an internal product that connected with this, or if I wanted to have this being used by my doctors, or if I wanted to, now it's all self-contained. And that end-to-end system, that end-to-end learning, is being fed back into the model. And very soon we'll essentially have self-training models, meaning that the models will then learn on their own without the applications themselves.

Rachel Chalmers: So dig into that. We've all gotten so used to renting model time and just living with the compromises that come with that. Why does owning your model beat renting one?

Shanea Leven: Oh my gosh. How much more time do we have?

Rachel Chalmers: Claude is painted landlord gray.

Shanea Leven: Yeah. So, okay, I'm old enough to have remembered Amazon and Toys R Us. When we all saw that Amazon promised Toys R Us distribution, for those who are younger. And then Toys R Us put all of their toys and all of their inventory and all of their processes on Amazon.

And then Amazon crawled all that data, collected it, and then launched their own toy line to compete directly with Toys R Us. And everybody back then was all up and down just being like, why would Toys R Us do that? Toys R Us subsequently went bankrupt.

They're back now, which is cycles, right? But they did. Because of that, they lost all of their distribution.

And so that was a big thing before. That was a big thing that Amazon did to make them the company that we see them today. They did that countless times over and over and over again in different industries.

And so that is happening again right now. And I hear companies being like, well, we have the enterprise version of these models where the model providers won't train on my data. We have a legally...

Rachel Chalmers: They pinky swore.

Shanea Leven: I have a pinky promise that that is legally.

Rachel Chalmers: And people are reading it. We know this.

Shanea Leven: People are reading it. We already know this.

So in the future, let's say in one parallel universe that we've got all these pinky promises. Oh, we swear we're not going to do this or go into your industry or learn from the data that you're sending us and go into that industry. We've already seen it. We've already seen it happen.

Rachel Chalmers: No one could have predicted this sudden but inevitable betrayal.

Shanea Leven: Right, exactly. So my stance on this is, whether or not that happens in a parallel universe, what we are seeing today are some of the gripes of not having control over your own model. Prices going up from $1,000 to $30,000 in tokens. Being able to cut capacity as model plans change, right?

Not being able to understand the weights of how things go in, and what are my weights and what are my differentiations if I'm Toyota or I'm Honda and I'm using the same model. Both of those information is going into that system. Even if OpenAI and Anthropic do not do the training, even if they don't do that, you still have your competitive advantage being connected together.

And so if we want to provide society with an alternative that is in our control, yes, we can regulate the model providers. That is an option. Or we cannot participate.

We can provide people with an alternative of, hey, if I have my own model, I have no use for that model. If my model is just as good, if my model is just as easy to use, if my model is actually 30 to 40% more accurate because it's trained only on my data for my customers, for my unique value, then I don't even need this over here, right?

That gives me options. That's literally the point of a capitalist society. It's kind of the point. And so that's what Empromptu is ultimately trying to do. It is for all of these companies to have their own models, to make that as easy as using Claude or ChatGPT, right?

And I think we've provided a false choice. Go with these companies or be disrupted by a company who is agentic. But once you do, possibly be disrupted in the future again. So I think the only way is to opt out and build your own systems that you control.

Rachel Chalmers: That reminds me of buying an all-electric car just before the Strait of Hormuz got disrupted and driving past all of the gas stations going, okay.

You've dropped the number 98% a couple of times. 98% measured accuracy. Measured how?

Shanea Leven: In task success. So our users build applications which are comprised of a bunch of agents. There are multi-agent systems that then kind of create a full application. And they define what this task that the agent is doing, what good looks like.

And we've taken the hard part out of that. So all they need to do is write a single statement that says, this is what good looks like in this case. This is the output that is our golden data set. Single statement. And we will automatically tune the entire system in real time, dynamically, towards that goal.

Rachel Chalmers: So mine is something like, patients get to their destination via an optimal route in the optimal time, 98% of the time.

Shanea Leven: Yes. And so for that last 2%, we flag in the platform, we do something called, which again, only we have so far, edge case detection. We will detect an edge case when it has a bad score and alert the user in a pretty little graph that has colors.

So if you don't know what edge case detection is, we will alert you and say, hey, this is an outlier. You should probably go fix this. And then over time, those corrections get collected up together to be able to help improve all of the systems.

Because you're a very technical investor, which I'm obsessed with.

Rachel Chalmers: It's kind of you to say, but I would love to be more technical.

Shanea Leven: But we're all constantly nudging Claude or nudging ChatGPT or nudging it to do all of those things. And it doesn't actually get better. All the models are doing is they're taking a big data set and doing that model training and that's it. Our system doesn't get better.

Rachel Chalmers: Still fundamentally spicy auto-correct?

Shanea Leven: Correct. And so what our system does is fundamentally different. Those corrections that are happening, if you're an individual doing that for ChatGPT or Claude, imagine what teams and enterprises are doing, how many times they are correcting these systems. All of those millions and billions of times are actually being collected to be able to train your own systems.

Rachel Chalmers: You've called that kind of self-managing context a step towards AGI. And candidly, this is where you and I fight. I am not a believer in AGI. What do you mean by that?

Shanea Leven: So AGI, all of these terms are all made up. Some person...

Rachel Chalmers: Some person in Berkeley, at a very awkward dinner party.

Shanea Leven: Yeah, exactly. Some person in a room made this up, right? As they all do. And so artificial general intelligence is the concept that AI can operate generally.

I actually don't think that self-managing context is a step necessarily towards AGI as opposed to what we like to call self-learning general intelligence, right? So like humans, we are not born with all the knowledge in the world.

So making our AI self-learn to be able to correct itself and be able to also guide the things that actually go into that training so that we can ensure that it comes out with the right safety protocols, the right guardrails, all of those things. That is what I think the world actually needs.

Rachel Chalmers: Yeah, I think there's been context collapse. We're calling large language models AI as if that's all it were, as if that's all the promise that AI held.

You're talking about all of the other algorithms, the neural networks, the inferences, the inverse reinforcement learning, all of the other approaches that we haven't thought of yet, as working in harmony with the language models.

And I think that context collapse even does language models a disservice, because what we've come up with is the most incredible natural language interface to all of this computer power that we've never had before.

I'm literally coding again for the first time in 15 years because I can, and I don't have to remember everything, and I can experiment, and it doesn't break, and I can figure out why it's not working in ways that were really much, much harder to do before ChatGPT dropped.

Shanea Leven: I do too. I think that there are other kinds of models and other kinds of cycles of technology that can be utilized to do the things that we as humanity needs. I think one of the most interesting conversations that me and my co-founder have, when we're thinking about the things that we're creating, our customers are creating, people ask us all the time, how do you stay on top of everything that's going on?

Rachel Chalmers: Oh, I'm going to ask you that next question.

Shanea Leven: Nice. I will be happy to answer. But I think that we typically ask ourselves, if you think about Maslow's hierarchy of needs for humanity, right? What are the things that we're intrinsically trying to do, and how do we utilize technology to meet those larger goals?

And I think that's why the Jev model from TypeSafe is being a big success, because it helps people make fast decisions. It's a fundamental thing that we struggle to do. We have all these emotions and all of these things.

Now, that technology, if I do say so myself, is old. That was invented five, six, seven years ago, but it now became popularized. There are a lot of technologies just like that that are now being rebranded because they are valuable.

And LLMs do not have to be the answer to everything. And if we think about how to move our needs as humanity and a society forward, we can have technology kind of supplement that. And that's kind of what we think about.

Rachel Chalmers: I've got to go a little bit history nerd here. There's an inception moment for me because Abraham Maslow, for whom the hierarchy is named, was actually an anthropologist who worked really closely with the people of the Blackfoot nation.

And that pyramid is actually a direct translation of how Blackfoot people conceptualize value in the world, much as the Haudenosaunee Confederation, who lived and worked very closely with the founding fathers, had a constitution that was an enormous influence on the constitution of the US.

So yes, these ideas are not new. They get appropriated and rebranded. And fundamentally, we're all trying to work towards a better society for everyone, I hope. I hope we're all trying to do that. It would be nice.

Shanea Leven: Honestly, I think the mission of our company is to make AI accurate and accessible. And I mean, that's a little bit of my ex-Googler showing.

If we just take one step further and think, okay, can we make the choice to do this in a way that actually helps people?

Rachel Chalmers: Let's try don't being evil again. I liked don't being evil. That was fun.

Shanea Leven: I did too. I joined when that was a thing. And it did end up working out for Google. It did for a long time. And I think that we can still do that and still create generational companies.

Rachel Chalmers: That's right there in the podcast name.

Shanea Leven: Yeah, exactly.

Rachel Chalmers: What are some of your favorite sources for learning about AI, keeping current, acquiring new skills?

Shanea Leven: Oh my gosh, I'm constantly inundated with all of the things. I have a block on my phone of just a stream of constant information and a feed in my phone. And I'm constantly on social. One, because I have a growing LinkedIn community.

Rachel Chalmers: Are you still on X? We had to get off X.

Shanea Leven: I am back on X.

Rachel Chalmers: Oh, I'm sorry.

Shanea Leven: But we have a company rule that no one's allowed to call it X. Everybody calls it Twitter.

Rachel Chalmers: Fair enough.

Shanea Leven: I have three company rules. You have to call it Twitter, I'm too cute to go to jail, and also...

Rachel Chalmers: I'm pretty sure Elizabeth Holmes also had that rule, not to burst your bubble.

Shanea Leven: Are you sure? Are you sure she did? I don't know about that. But also, be kind and communicate with one another.

Rachel Chalmers: I love that. That's very cool. You've sold me. I'm going to make you Prime Minister of the Solar System. Everything that happens is going to be up to you for the next five years.

What does our future look like?

Shanea Leven: I think that everyone should get a piece of the energy required to run data centers in their communities. I think that that will then lead to universal basic income. I think that our healthcare can be supported by AI tools so that we can become healthier and get personalized medicine. And I think that world peace.

Rachel Chalmers: I'm sold.

Your official vehicle that comes with the prime ministership of the solar system is a generation ship. It's a starship that travels interstellar distances and takes longer than a human life to get to its destination. What are you going to call it?

Shanea Leven: I think I would call it Impact. Not like crashing into one of the solar system, but representative of the impact of humanity, of technology, of new discoveries, of science, of math, and impact being a force of change for good. And I think that without, obviously, it crash landing.

Rachel Chalmers: Shanea, what a joy to have you on the show. I hope you'll come back with more news when more news transpires.

Shanea Leven: Yes.

Rachel Chalmers: So excited to have you in the portfolio.

Shanea Leven: Thank you so much for having me. It's been such a pleasure.

Rachel Chalmers: Thank you for coming on the show.
