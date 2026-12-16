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
  "duration": 2114,
  "description": "On episode 62 of Generationship, Rachel Chalmers sits down with Shanea Leven, co-founder and CEO of Empromptu, to discuss why most AI pilots never reach production. Shanea explains why she is building for regulated industries like healthcare and finance, how her platform lets users define and measure AI accuracy for themselves, and why she believes companies should own their models instead of renting them. The post appeared first on Heavybit .",
  "transcriptSource": "transcribed from audio (qwen/qwen3.8-omni-flash)",
  "words": 5430,
  "slug": "2026-12-16-ep-62-world-peace-with-shanea-leven",
  "summary": "In this Generationship episode, Rachel Chalmers interviews Shanea Leven, co-founder and CEO of Empromptu, about why AI pilots stall before production and how her platform targets regulated industries like healthcare and finance. Leven describes Empromptu's approach to user-defined accuracy measurement, containerized/on-prem deployment, and turning corrections into training data for customer-owned models.",
  "takeaways": [
    "Most AI pilots fail because the prevailing real-time advice on building agentic systems is often wrong, according to Shanea Leven.",
    "Empromptu lets users import prototypes from tools like Lovable or Replit and adds containerized deployment, data cleaning with PII/PHI wipers, and a knowledge-base backend.",
    "Users define accuracy with a single statement of what good looks like, and Empromptu tunes the multi-agent system toward that goal while reporting task-success accuracy.",
    "Empromptu flags low-scoring outputs through edge-case detection and collects user corrections as training data for a customer-owned open-weight model.",
    "Shanea Leven argues companies should own their models rather than rent them, citing token price increases, capacity cuts, and competitive data exposure as risks.",
    "Empromptu is on-prem by default and fully containerized so customers can deploy in their own infrastructure or on AWS.",
    "Shanea Leven says that after about 30 data points, Empromptu's agentic optimization can tune an app without manual optimization.",
    "Shanea Leven recommends measuring AI accuracy against user-defined goals rather than vendor-created benchmarks."
  ],
  "topics": [
    "ai agents",
    "evals",
    "regulated industries",
    "model ownership",
    "infrastructure"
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

In this Generationship episode, Rachel Chalmers interviews Shanea Leven, co-founder and CEO of Empromptu, about why AI pilots stall before production and how her platform targets regulated industries like healthcare and finance. Leven describes Empromptu's approach to user-defined accuracy measurement, containerized/on-prem deployment, and turning corrections into training data for customer-owned models.

## Takeaways

- Most AI pilots fail because the prevailing real-time advice on building agentic systems is often wrong, according to Shanea Leven.
- Empromptu lets users import prototypes from tools like Lovable or Replit and adds containerized deployment, data cleaning with PII/PHI wipers, and a knowledge-base backend.
- Users define accuracy with a single statement of what good looks like, and Empromptu tunes the multi-agent system toward that goal while reporting task-success accuracy.
- Empromptu flags low-scoring outputs through edge-case detection and collects user corrections as training data for a customer-owned open-weight model.
- Shanea Leven argues companies should own their models rather than rent them, citing token price increases, capacity cuts, and competitive data exposure as risks.
- Empromptu is on-prem by default and fully containerized so customers can deploy in their own infrastructure or on AWS.
- Shanea Leven says that after about 30 data points, Empromptu's agentic optimization can tune an app without manual optimization.
- Shanea Leven recommends measuring AI accuracy against user-defined goals rather than vendor-created benchmarks.

<sub>Transcript: transcribed from audio (qwen/qwen3.8-omni-flash). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

It's just a really fascinating time to be building for anybody who calls themselves a developer. The way that we get our information about how to build agentic systems and agentic tools is all happening in real time. And so the most prevailing messages are the ones that spread the fastest. However, those are not actually correct all the time. Much of it is wrong. It's just wrong.

Rachel Chalmers: Hi, I'm Rachel Chalmers, and this is Generationship, the podcast at the intersection of infrastructure and artificial intelligence. We are the generation that's exploring generative AI. We are a finite group of people with a finite set of resources, and we have to share this infrastructure. We have to find fair and ethical ways to do that. The first Generationship has already set sail. It's the planet Earth, and you and I are the crew.

[ad]

Today I'm absolutely delighted to have a new Generationship founder on the show, Shanea Leven, good friend of the pod and now part of the portfolio. Shanea is co-founder and CEO of Empromptu, which is a platform that takes AI apps from pilot to production in regulated industries like healthcare and financial services. Empromptu adds accuracy checks, cost controls, governance, and monitoring to AI applications and turns every correction into training data for a model that the customer owns. Before Empromptu, Shanea founded CodeSee, a developer tool for visualizing and understanding codebases. And before that, she led developer-focused product teams at Google, eBay, Docker, and Cloudflare. Empromptu raised an oversubscribed pre-seed round led by Precursor Ventures. Shanea, it is so great to have you on the show.

Shanea Leven: I'm so excited to be here. That's a wonderful intro.

Rachel Chalmers: It is no more than you deserve. So you've had this absolutely star-studded career building for devs. Why are you building for regulated enterprises now?

Shanea Leven: So at the heart of it, I'm always building for force multipliers, right? Way back in the day when I learned what developer tools were, because at some point I didn't even know what developer tools were, I think I got really, really excited to be building developer tools because they always enabled some other kind of effort, some other kind of work, some other kind of outcome. And regulated industries are absolutely fascinating from a build perspective because from a generative model, from a governance model, from a constraints model, there's all of these complexities. But if you can unlock things for a regulated industry with all of these extra constraints and still keep the quality of things, you can actually really unlock it for everyone. Because everything is so much easier than this. You tackle the really hard problems and then everything else gets easier.

Rachel Chalmers: So regulated industries are the beachhead, and then you'll have a general product which is up to the standard required by healthcare and insurance and banks.

Shanea Leven: Exactly. And also, you know, it turns out that the regulated industries are actually where, you know, society truly lies, right? Like in finance, it's everybody's money, the economy's money, the world's money. It's our health. It's buildings that we live in, that, you know, it's, you know, our education, right? Regulated industries are regulated for a reason because they're really, really important to get right all the time. And so if you can make an impact there, then you can make an impact globally for things that are really, really important. And that's really the things that are like the most exciting, force multiplying, like all of the hardest problems in the world.

Rachel Chalmers: When you and I first started talking, you were working on CodeSee, which was really cool but nothing like this ambitious. What did it teach you that you're doing differently at Empromptu?

Shanea Leven: I didn't dream big enough. Yeah, yeah, yeah. So I consider myself to be a fairly ambitious person, but I love solving problems that seem to be impossible to solve. And we still have not really solved developers understanding entire codebases.

Rachel Chalmers: No. I think we've taken a few steps back, in fact.

Shanea Leven: Yeah, I do too. That's another story. But I think one of the things it taught me is actually how to build a company and to dispel all of the preconceived notions about building developer tools. I think in the SaaS era, when building developer tools, the prevailing, you know, understanding was you get a bunch of developers and then you charge them 1% and now you have Datadog, right? And that can be true, right, for first movers in the SaaS era. But I think today in agentic and building a sustaining company, that is very different and only very few people can make that happen for a variety of reasons. And I think building a lasting company that grows effectively, that actually does change the world, you need to be building it slightly differently. And it also depends on the problem that you're trying to solve. So I think I learned a ton about company building. I learned a ton about team building. I learned a ton about how to think about go-to-market and revenue and, you know, what developers want. But also the definition of who is a developer has now changed, right? And so thinking about if everybody can be a developer, what does that actually mean? And how do you build for different types of developers with different knowledge, different technical knowledge, et cetera? It's just a really fascinating time to be building for anybody who calls themselves a developer.

Rachel Chalmers: And for a bit of backstory for our listeners, poor Shanea pitched me on CodeSee and I passed. She pitched me on an early iteration of Empromptu and I passed. And then she came back after a year having done more customer discovery than most founders I've ever talked to with this juggernaut of a company. And so I paid up 4x to be part of this round. So don't be like me. Bet on Shanea. Everybody should get in, get in now. And it's because I think that the thing that opened my eyes was this insight that you're actually tapping into, like we've all talked about everyone's a developer now, but you had real use cases, you had like authentic testimonials from industries that are very, very hard to crack with new technologies. Let's come back to that because my next question is most AI pilots never reach production. What is it that kills them? Why are particularly these regulated industries struggling so much?

Shanea Leven: Okay, this is the truth. Everything that we're doing in agentic right now, the way that we get our information about how to build agentic systems and agentic tools is all happening in real time, right? And so the most prevailing messages are the ones that spread the fastest. However, those are not actually correct all the time. And so—

Rachel Chalmers: The memes are not truth?

Shanea Leven: Sometimes the creators, the being like, oh, this is the future, or this is the future, or what OpenAI says is this is the future. When you're building, everyone can claim to be an AI expert, right? And some people are, and some people are not. They're learning in real time. And so what we've learned today is that many people who are learning this information, learning generative, building these tools in real time, are trying to get the information as fast as possible from wherever they get their information from. And ultimately, much of it is wrong. It's just wrong. It's just the wrong information for how to build agentic tools, period. And most of the time, so like, you know, I tried Lovable, like when it was called GPT Engineer. Like all the code would say GPT Engineer this and GPT Engineer that, right? I was in the GPT-2 beta of, you know, ChatGPT, right? Early, early, early. My co-founder is one of the pioneers of recurrent neural nets that actually led to the development of LLMs. And so when we build platforms about how to build these agentic tools, we don't just build platforms for, you know, agentic sake, for just, oh, for the technology's sake. We care very deeply about AI accuracy. I was talking about AI accuracy before AI slop was a term that people used, right? I have the slide decks that say, you know, AI accuracy. And that's, we knew that that was where the world was going because you need to architect systems around generative for them to actually work and give you the output that you're trying to achieve. And so that's what we ended up doing with Empromptu. We have the thing that we sell, which is AI accuracy, trust in AI, and ownership of your own data, ownership of your own model, making sure that, you know, the models that you have and the data that you have actually make your company more valuable. But then, you know, under that, under those tools, are all of the things that make buying and actually delivering and deployments easy in an organization, right? And, you know, there are single-point solutions out there that are great, right? You've got AI governance things out there, you've got LLM ops tools that are out there, you've got, you know, deployment systems that are out there, inference systems that are out there. But to actually make it work, you need all of those things learning, learning from itself. You need all of those pieces actually working in an interconnected loop so that the generative model knows and can collect all of that information and get better, right? And no one is talking about that besides myself, screaming it from the rooftops, being like, you're doing it wrong, you're doing it wrong. That's why you're still getting AI slop. So that's what we built the company on. And that's why it doesn't get to production because the prevailing information is simply, at the end of the day, incorrect.

Rachel Chalmers: I mean, I love your articulation of the fact that, I mean, I'm old enough to remember the early days of cloud, the early days of the web, where you could just become an insta-expert by reading the documentation because everything was so new. You could read the whole world. But the difference with the web and the cloud was that that software was deterministic. Like you could say that you were an expert, but there was a real answer. There was, you know, hardcore metrics that people could point to and measure whether you were telling the truth or lying.

Shanea Leven: Totally.

Rachel Chalmers: What we're talking about is non-deterministic software that we're all trying to figure out in real time.

Shanea Leven: Totally.

Rachel Chalmers: And you can set yourself up as an expert, and it's really hard to gainsay you because nobody really knows what's going on inside these things.

Shanea Leven: Yeah, totally.

Rachel Chalmers: So you're talking about bringing back a deterministic scaffolding around it. You're talking about making the models touch grass, making them understand the regulatory framework in which the enterprise is operating, the real data that it's working with, the rules of the game.

Shanea Leven: Yeah. So we are one of the first ones from basically day zero when we started this company and built our first UI, having a measurement of AI accuracy. We've had a measure of if our system is accurate from the beginning. No one has that at all. And people are like, well, how do you measure accuracy? And I'm like, for the first time, we actually allow the user to define what is accuracy for the thing that they are building, right? And for the picture that they have in their head, and we fine-tune the system towards that goal. And that is what we actually need, right, to make sure that it's not these arbitrary benchmarks that OpenAI or Arena or any of these folks are creating. They're—

Rachel Chalmers: Our model performs amazingly against our benchmarks.

Shanea Leven: It's great. We make up your own benchmarks. Awesome. No problem, right? But I'm just like—

Rachel Chalmers: I give myself an A-plus on this assignment.

Shanea Leven: Correct. I'm the teacher and the student and the grader and everything is great. And so I think, you know, that's really taught us, that's really taught some of the folks that we work with, right, who need, who require these pieces to know that things are working and getting better with the data that they add, with the products that they build, with the models that they build. Because these are really, really important. We are staking our companies, our livelihoods, our societies on these models. That's where this is all going. And so if we don't have a picture in our heads for how these things are measured and graded to understand, you know, what we're trying to achieve, like it's just going to be kind of all over the place. And I think that that's really what we're trying to do. We're trying to spread a different message. You know, there cannot just be two messages about AI, even though, you know, AI is going to be your savior, AI is going to kill you. I think that there is like a middle ground.

Rachel Chalmers: First it'll save you, then it'll kill you.

Shanea Leven: Correct. Right? I think there's like very different approaches that can still be a different message that still lead to a big business for Empromptu and all of our partners that we're working with.

Rachel Chalmers: So let's give this some real-world scaffolding. I mean, imaginary real-world scaffolding. But let's imagine for a moment that I'm an administrator within a hospital. I want to create an agent that tracks patients and makes sure that patients get where they need to go and, you know—

Rachel Chalmers: They're in time for procedures and so on and so forth. And this is literally a matter of life or death. We need to not leave patients anesthetized in the corridor where they might die. I've built some prototypes in Lovable or Replit. Where did those tools leave off? Where do I need to bring Empromptu in and what does Empromptu give me?

Shanea Leven: Great question. So one of the things that we do is we can import prototypes. So you can just go, oh, I've got my prototype, I like it, excellent. You can just import it into Empromptu. We do all of the things that you would need, you know, full databases, enterprise grade, full data cleaning. Let's say you wanted to seed that application with some data already. We can actually have a full knowledge base backend and you can just actually do all of the data cleaning. It has the PII, PHI wipers. It's also, once you're importing that system, it's fully containerized, meaning that it can be deployed within the customer's infrastructure. It does not have to go straight to the cloud.

Rachel Chalmers: That's your Docker DNA coming through.

Shanea Leven: It sure is. Everything is fully containerized. And we did that from the start, right? Because we knew, you know, on-prem by default is what we say, right? Because we know that enterprises need that flexibility to be able to deploy in their own infrastructure, to keep all of their data private, to move all of those things forward. And so you can deploy that container, you can deploy it to AWS, you can deploy it to your own servers, you can deploy it wherever. But it also, under the hood, has all of the LLM ops tools that you would need to be able to get that output up to 98% AI accurate output. So you have the eval system, you have the optimization. And this is not manual optimization. It's completely agentic. So you set it once and after about 30 data points, it's just running the app a few times, we are able to just completely optimize it on your behalf. We just do it for you. And then let's say you use the application, you get those patient data, patient number, all of those things. That output that comes out of the app can actually be gathered up, structured, normalized, and then sent to fine-tune your own open-weight model. So that you're able to own that dataset, you're able to now say, hey, if I wanted to build an internal product that connected with this, or if I wanted to have this being used by my doctors, or if I wanted to... Now it's all self-contained, right? And that end-to-end system, that end-to-end learning is being fed back into the model, right? And very soon we'll essentially have self-training models, meaning that the models will then learn on their own without the applications themselves.

Rachel Chalmers: So dig into that. We've all gotten so used to renting model time and just living with the compromises that come with that. Why does owning your model beat renting one?

Shanea Leven: Oh my gosh. How much more time do we have?

Rachel Chalmers: Claude is painted landlord gray.

Shanea Leven: Yeah. So, okay. I'm old enough to have remembered Amazon and Toys R Us. When, you know, we all saw that Amazon promised Toys R Us distribution, for those who are younger, and then Toys R Us put all of their toys and all of their inventory and all of their processes on Amazon. And then Amazon clawed all of that data, crawled all that data, collected it, and then launched their own toy line to compete directly with Toys R Us. And everybody back then was all up in arms, being like, why would Toys R Us do that? Toys R Us subsequently went bankrupt. They're back now, which is, you know, cycles, right? But they did, because of that, they lost all of their distribution. And so that was a big thing before. That was a big thing that Amazon did to make them the company that we see them today. They did that countless times over and over and over again in different industries. And so that is happening again right now. And I hear, you know, companies being like, well, we have the enterprise version of these models where, you know, the model providers won't train on my data. We have a legally...

Rachel Chalmers: They pinky swore.

Shanea Leven: I have a pinky promise that is legally. But people don't realize that you still have to send your data to that model to get an output, right? And it's still being saved somewhere.

Rachel Chalmers: And people are reading it. We know this.

Shanea Leven: People are reading it. We already know this. So in the future, let's say in one parallel universe that we've got all these pinky promises, oh, we swear we're not going to do this or go into your industry or learn from the data that you're sending us and go into that industry. We've already seen it. We've already seen it happen.

Rachel Chalmers: No one could have predicted this sudden but inevitable betrayal.

Shanea Leven: Right, exactly. So my stance on this is whether or not that happens in a parallel universe, what we are seeing today are some of the gripes of not having control over your own model. You know, prices going up from $1,000 to $30,000 in tokens. Being able to cut capacity as model plans change, right? Not being able to understand the weights of how things go in and what are my weights and what are my differentiations if, you know, I'm Toyota or I'm Honda and I'm using the same model. Both of those information is going into that system. Even if OpenAI and Anthropic do not do the training, right? Even if they don't do that, you still have your competitive advantage being connected together. And so if we want to provide society with an alternative that is in our control, yes, we can regulate the model providers. That is an option. Or we cannot participate. We can provide people with an alternative of, hey, if I have my own model, I have no use for their model. If my model is just as good, if my model is just as easy to use, if my model is actually 30 to 40% more accurate because it's trained only on my data, from my customers, for my unique value, then I don't even need this over here, right? That gives me options. That's literally the point of a capitalist society. It's kind of the point. And so that's what Empromptu is ultimately trying to do. It is for all of these companies to have their own models, to make that as easy as using Claude or ChatGPT, right? That's, you know, even less expensive than using them. Because an individual company doesn't need AGI. They need AI good enough for their customers to stick with them as opposed to going somewhere else. And I think we've provided a false choice. Go with these companies or be disrupted by a company who is agentic. But once you do, possibly be disrupted in the future again. So I think the only way is to opt out and build your own system that you control.

Rachel Chalmers: That reminds me of buying an all-electric car just before the Strait of Hormuz got disrupted and like driving past all of the gas stations going, okay. You've dropped the number 98% a couple of times. 98% measured accuracy. Measured how?

Shanea Leven: In task success. So our users build applications which are comprised of a bunch of agents, right? There are multi-agent systems that then kind of create a full application. And they define, you know, what this task that the agent is doing, what good looks like, right? And we've taken the hard part out of that. So all they need to do is write a single statement that says, this is what good looks like in this case. This is the output that is like our golden dataset. Single statement. And we will automatically tune the entire system in real time, dynamically towards that goal.

Rachel Chalmers: So mine is something like patients get to their destination via an optimal route in the optimal time.

Shanea Leven: Totally.

Rachel Chalmers: 98% of the time.

Shanea Leven: Yes. And so for that last 2%, we flag in the platform, we do something called, which again, only we have so far, edge case detection. We will detect an edge case when it has a bad score and alert the user in a pretty little graph that has colors. So you can, if you don't know what edge case detection is, we will alert you and say, hey, this is an outlier. You should probably go fix this. And then over time, those corrections get collected up together to be able to help improve all of the systems. Because, you know, you're a very technical investor, which I obsess with.

Rachel Chalmers: It's kind of you to say, but I would love to be more technical.

Shanea Leven: But, you know, we're all constantly, you know, nudging Claude or nudging ChatGPT or nudging it to do all of those things. And it doesn't actually get better. All the models are doing is they're taking a big dataset and doing that model training and that's it. It doesn't actually, our system doesn't get better.

Rachel Chalmers: Still fundamentally spicy order correct.

Shanea Leven: Correct. Correct. And so what our system does is fundamentally different. Those corrections that are happening, you know, if you're an individual doing that for ChatGPT or Claude, imagine what teams and enterprises are doing, how many times they are correcting these systems. All of those millions and billions of times are actually being collected to be able to, you know, train your own systems.

Rachel Chalmers: You've called that kind of self-managing context a step towards AGI. And candidly, this is where you and I fight. I am not a believer in AGI. What do you mean by that?

Shanea Leven: So AGI, all of these terms are all made up. Some person...

Rachel Chalmers: Some person in Berkeley at a very awkward dinner party.

Shanea Leven: Yeah, exactly. In a room. Made this up, right? As they all do. And so artificial general intelligence is the concept that AI can operate generally. I actually don't think that self-managing context is a step necessarily towards AGI as opposed to what we like to call self-learning general intelligence, right? So like humans, we are not born with all the knowledge in the world. So making our AI self-learn to be able to correct itself and be able to also guide the things that actually go into that training so that we can ensure that it comes out with the right safety protocols, the right guardrails, the right, all of those things. That is what I think the world actually needs.

Rachel Chalmers: Yeah, I think there's been context collapse. We're calling large language models AI as if that's all it were, as if that's all the promise that AI held. You're talking about all of the other algorithms, the neural networks, the inferences, the inverse reinforcement learning, all of the other approaches that we haven't thought of yet as working in harmony with the language models. And I think that context collapse even does language models a disservice because what we've come up with is the most incredible natural language interface to all of this compute power that we've never had before. I mean, I'm literally coding again for the first time in 15 years because I can and I don't have to remember everything and I can experiment and it doesn't break and I can figure out why it's not working in ways that were really much, much harder to do before ChatGPT dropped.

Shanea Leven: Yeah.

Rachel Chalmers: I think AI both oversells and undersells language models.

Shanea Leven: I do too. I think that there are other kinds of models and other kinds of cycles of technology that can be utilized to do the things that we as humanity need. I think one of the most interesting conversations that me and my co-founder have when we're thinking about the things that we're creating, our customers are creating, people ask us all the time, you know, how do you stay ahead of, you know, everything that's going on?

Rachel Chalmers: Oh, I'm going to ask you that next question.

Shanea Leven: Nice. I will be happy to answer. But I think that, you know, we typically ask ourselves, if you think about like Maslow's hierarchy of needs for humanity, right? What are the things that we're intrinsically trying to do and how do we utilize technology to meet those larger goals? And, you know, I think that's why, you know, the Jev model from Typeform is, you know, being a big success because it helps people make fast decisions. The fundamental thing that we struggle to do. We have all these emotions and all of these things. Like, you know, now that technology, if I do say so myself, is old. That was invented five, six, seven years ago, but it now became popularized. There are a lot of technologies just like that that are now being rebranded because they are valuable and LLMs do not have to be the answer to everything. And if we think about, you know, how to move our needs as humanity and as society forward, we can have technology kind of supplement that. And that's kind of how what we think about.

Rachel Chalmers: I've got to go a little...

Rachel Chalmers: History nerd here. There's an inception moment for me because Abraham Maslow, for whom the hierarchy is named, was actually an anthropologist who worked really closely with the people of the Blackfoot Nation. And that pyramid is actually a direct translation of how Blackfeet people conceptualize value in the world. Much as the Haudenosaunee Confederation, who lived and worked very closely with the founding fathers, had a constitution that was an enormous influence on the constitution of the US. So yes, these ideas are not new. They get appropriated and rebranded and fundamentally we're all trying to work towards a better society for everyone. I hope. I hope we're all trying to do that. It would be nice.

Shanea Leven: Honestly, I think, you know, the mission of our company is to make AI accurate and accessible. Right? And I mean that's a little bit of my, you know, ex-Googler showing, but I genuinely like believe that we can align business and societal needs if we just think about it a little bit harder. If we just take one step further and think, okay, can we make the choice to do this in a way that actually helps people?

Rachel Chalmers: Let's try don't being evil again. I liked don't being evil. That was fun.

Shanea Leven: I did too. I joined when that was a thing. Right? And so, and it did end up working out for Google. It did for a long time. And I think that we can still do that and, you know, still create generational companies.

Rachel Chalmers: That's right there in the podcast name. Yeah, exactly. What are some of your favorite sources for learning about AI, keeping current, acquiring new skills?

Shanea Leven: Oh my gosh. I'm constantly inundated with all of the things. I have a block on my phone of just a stream of constant information and a feed in my phone. And I'm constantly on social. One, because I have a growing LinkedIn community.

Rachel Chalmers: Are you still on X? We had to get off X.

Shanea Leven: I am back on X.

Rachel Chalmers: Oh, I'm sorry.

Shanea Leven: But we have a company rule that no one's allowed to call it X. Everybody calls it Twitter. Otherwise.

Rachel Chalmers: Fair enough. Valid.

Shanea Leven: I have three company rules. You have to call it Twitter. I'm too cute to go to jail. And also...

Rachel Chalmers: Pretty sure Elizabeth Holmes also had that rule. Not to bust your...

Shanea Leven: Are you sure? Are you sure she did? I don't know. I don't know about that. But also, be kind and communicate with one another.

Rachel Chalmers: I love that. That's very cool. You've sold me. I'm going to make you Prime Minister of the Solar System. Everything that happens is going to be up to you for the next five years. What does our future look like?

Shanea Leven: I think that everyone should get a piece of the energy required to run data centers in their communities. I think that that will then lead to universal basic income. I think that our healthcare can be supported by AI tools so that we can become healthier and get personalized medicine. And I think that world peace.

Rachel Chalmers: I'm sold. Your official vehicle that comes with the Prime Ministership of the Solar System is a generation ship. It's a starship that travels interstellar distances and takes longer than a human life to get to its destination. What are you going to call it?

Shanea Leven: I think I would call it Impact. Not like crashing into one of the solar system, but representative of the impact of humanity, of technology, of new discoveries, of science, of math, and impact being a force of change for good. And I think that without obviously it crashing, crash landing.

Rachel Chalmers: Shania, what a joy to have you on the show. I hope you'll come back with more news when more news transpires. So excited to have you in the portfolio.

Shanea Leven: Thank you so much for having me. It's been such a pleasure.

Rachel Chalmers: Thank you for coming on the show. That's all we have time for today. If you're interested in being a guest or if you know someone awesome I should interview, hook up with us online where available, where all fine social medias are sold. This show is brought to you by Heavybit, the leading investor in developer-first startups. To learn more about Heavybit, visit heavybit.com.

[ad]
