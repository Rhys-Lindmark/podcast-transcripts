---
{
  "id": "7211171f21cc7842",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Engineering a Payments Platform at Capital One",
  "date": "2026-12-31",
  "published": "2026-12-31T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/engineering-a-payments-platform-at-capital-one/",
  "audio": "https://media.transistor.fm/04b47c50/f2d0cbd0.mp3",
  "duration": 2404,
  "description": "When you tap your phone or swipe a credit card, you expect the payment to go through instantly, without a thought for what happens underneath. However, behind that simple experience sits an enormous engineering challenge. A payments platform has to move money in both directions, stay available during searches and activity, protect sensitive financial data, and satisfy strict regulations. On top of all of that, a single bad line of code could, in the worst case, affect millions of customers at once. Meeting that bar means building systems where failure stays isolated, contained, and invisible to the person making the payment. Sharmila Ravi leads Core Payments and Partnerships and Discover Integration at Capital One , where she has spent years designing platforms that move money reliably at massive scale. In this episode, she joins Sean Falconer to discuss engineering a payments platform, why the team chose a cell-based architecture to contain faults, how they isolate workloads like ACH and debit while keeping data secure, the trade-offs of sharing a database across cells for compliance, and how real-time expectations are reshaping the future of financial infrastructure. This episode is hosted by Sean Falconer. Check the show notes for more information on Sean’s work and where to find him. Full Disclosure: This episode is sponsored by Capital One Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Engineering a Payments Platform at Capital One appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/12/SED1987-Capital-One.txt",
  "words": 6548,
  "slug": "2026-12-31-engineering-a-payments-platform-at-capital-one",
  "summary": "This episode features Sharmila Ravi of Capital One talking with host Sean Falconer about how Capital One engineers its payments platform. Ravi explains why the team chose a cell-based architecture to contain faults, how it isolates workloads such as ACH and debit, and what trade-offs come from sharing a database across cells for compliance. The conversation also covers real-time payment expectations and architectural choices for future flexibility.",
  "takeaways": [
    "Sharmila Ravi says Capital One's payments platform is a bidirectional money-movement platform serving card payments, auto finance, personal loans, and other lines of business.",
    "Ravi describes a cell as a self-contained neighborhood with dedicated Lambda compute, SQS queues, SNS topics, and an EventBridge router, with tenant-specific configuration for workloads like ACH and debit.",
    "Capital One routes cross-cell communication back through a central cell router instead of direct cell-to-cell links to keep access control and credentials contained, Ravi says.",
    "The team kept a shared DynamoDB across cells, contrary to a pure cell-based design, to support regulatory reconciliation, ETL, risk analysis, and policy analysis, while enforcing logical data partitioning and attribute-based access control by tenant.",
    "Ravi says cell failures can be handled through automated retries, rollback to working code, or auto-creation of another cell to rerun the batch, so customers may never see the failure while logs record what happened.",
    "Capital One uses AWS CDK and standardized tooling to reduce mundane cell deployment and configuration work so developers can focus on payment use cases, according to Ravi.",
    "Ravi recommends architecting payments platforms for the next five to ten years with minimal, flexible, distributed components to avoid later layers that add latency."
  ],
  "topics": [
    "payments",
    "infrastructure",
    "architecture",
    "serverless",
    "compliance"
  ],
  "guests": [
    "Sharmila Ravi"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Engineering a Payments Platform at Capital One

**Software Engineering Daily** · 2026-12-31 · 40 min · [Original episode](https://softwareengineeringdaily.com/podcasts/engineering-a-payments-platform-at-capital-one/)

## Summary

This episode features Sharmila Ravi of Capital One talking with host Sean Falconer about how Capital One engineers its payments platform. Ravi explains why the team chose a cell-based architecture to contain faults, how it isolates workloads such as ACH and debit, and what trade-offs come from sharing a database across cells for compliance. The conversation also covers real-time payment expectations and architectural choices for future flexibility.

## Takeaways

- Sharmila Ravi says Capital One's payments platform is a bidirectional money-movement platform serving card payments, auto finance, personal loans, and other lines of business.
- Ravi describes a cell as a self-contained neighborhood with dedicated Lambda compute, SQS queues, SNS topics, and an EventBridge router, with tenant-specific configuration for workloads like ACH and debit.
- Capital One routes cross-cell communication back through a central cell router instead of direct cell-to-cell links to keep access control and credentials contained, Ravi says.
- The team kept a shared DynamoDB across cells, contrary to a pure cell-based design, to support regulatory reconciliation, ETL, risk analysis, and policy analysis, while enforcing logical data partitioning and attribute-based access control by tenant.
- Ravi says cell failures can be handled through automated retries, rollback to working code, or auto-creation of another cell to rerun the batch, so customers may never see the failure while logs record what happened.
- Capital One uses AWS CDK and standardized tooling to reduce mundane cell deployment and configuration work so developers can focus on payment use cases, according to Ravi.
- Ravi recommends architecting payments platforms for the next five to ten years with minimal, flexible, distributed components to avoid later layers that add latency.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: When you tap your phone or swipe a credit card, you expect the payment to go through instantly, without a thought for what happens underneath. However, behind that simple experience sits an enormous engineering challenge. A payments platform has to move money in both directions, stay available during searches and activity, protect sensitive financial data, and satisfy strict regulations. On top of all of that, a single bad line of code could, in the worst case, affect millions of customers at once. Meeting that bar means building systems where failure stays isolated, contained, and invisible to the person making the payment.

Sharmila Ravi leads Core Payments and Partnerships and Discover Integration at Capital One, where she has spent years designing platforms that move money reliably at massive scale. In this episode, she joins Sean Falconer to discuss engineering a payments platform, why the team chose a cell-based architecture to contain faults, how they isolate workloads like ACH and debit while keeping data secure, the trade-offs of sharing a database across cells for compliance, and how real-time expectations are reshaping the future of financial infrastructure.

This episode is hosted by Sean Falconer. Check the show notes for more information on Sean's work and where to find him.

Sean Falconer: Sharmila, welcome to the show.

Sharmila Ravi: Thank you, Sean. Glad to be here.

Sean Falconer: Yes, fantastic. I'm excited to get into this. All right, so you lead core payments, partnerships, and discover integration for card technology. Can you describe a little bit about what payments platform means in your contacts? I think it's a term that sometimes gets thrown around in different ways. And also, not everybody listening is going to be as deeply steeped in the world of the financial world and the banking world as you might be.

Sharmila Ravi: Totally agree, Sean. Payments platform is probably one of the overused words out there in the platforms, so I can understand the confusion. But in Capital One Card Tech area, we use the payment platform to define it's a money movement platform between us and the customers. So it's a bi-directional. Customers make the payments to us for their credit card bills. And sometimes if they're redeeming a reward for the cash, ACH, or they have a secure deposit with us that we're returning it. We also send the money to them. So we call it like a bi-directional money movement platform from card application perspective.

And when you talk about the payment platform. We don't just support card payments. It's also a money movement platform for Capital One. So we also support auto finance, personal loans, and other lines of business as we engage with it. So that's our definition of the platform.

Sean Falconer: When it comes to a platform like this, where you're handling something that I think as a customer, I would consider quite sensitive. If I'm making a payment, I want to make sure that payment goes through. If I'm getting paid, I want to make sure that I get paid. I guess on the engineering side, how does that shape your worldview? I would think that, for example, you need to be extremely resilient, zero fault tolerance, probably extremely high scale in terms of volumes of transactions. Can you give a little bit of context around how someone should think about the requirements when having to build a platform like this?

Sharmila Ravi: Great question. I love that question. As a past architect, it's one of those things that we look at closely, right? And at Capital One, we look at this type of platforms from the customer experience back strategy. We try to say what is going through the customer's mind? When they hit that make payment, they want that payment to be immediately posted as quickly as available for their credit.

So from their perspective, they're looking for, just like you said, high resiliency, fault tolerant, and works all the time. And the customer expectations in this particular one impact their livelihoods at times. So you really want to make sure that you're building a system that has every single consideration taken care of. So we look at both the functional requirements of this platform and non-functional requirements of the platform. We go through quite a bit of an architecture debates on this one.

And at times, it's not as simple as just picking this architecture pattern or the other architecture pattern. It's about looking at where we're at today in terms of our platform journey and what would be the right addition to this platform to give us what we need. So we spent a lot of time debating these architectures before we landed on a cell-based architecture, as I pointed in my TechCrunch article.

The reason behind that is that we wanted to make sure we're also leveraging all of the benefits of our cloud journey. As you know, we're already on the cloud. We also made quite a bit of a journey into serverless. So we have quite a bit of control on our Lambda and its own data. So we wanted to make sure we continue to build on top of it and ensure that our fault is limited to the customer's experience as minimum as possible. So you can imagine the amount of testing and the architecture debates that could have gone into something like this.

Sharmila Ravi: Yeah, I would think that, especially for anything that's touching core platform like this, it sets an extremely high bar in terms of any consideration of a new feature or something new in technology that you're looking to invest in. Is there a defined process that you have to go through in order to accept that something is not going to impact whatever your specific requirements your customers are when it comes to SLAs on performance and resiliency and so forth?

Sharmila Ravi: Yes. I mean, Capital One has a pretty good architecture review, build ready, load ready kind of process that we go through. And again, everything is looked at from the standpoint of what is the customer impact in this particular scenario? How do we minimize it to a one customer impact or a one-hour delay or a one-second delay rather than a huge millions of customers being impacted?

There's an architecture review board process that we go through internally. And you know the Capital One way of working, we want to listen to everyone's opinion. And almost all tech leaders in the company are very much hands-on tech leaders. So we lean in heavily on something like this and ensure that our processes are taken care of. And you can only imagine the risk reviews on this and tech risk evaluations that we will go through to ensure that we have all of our regulations and everything else taken care of.

And when you support multiple lines of business, their requirements are all not the same. So how do you build an architecture that in some cases doing the clearing first and other cases doing the settlement later? Building something that is configurable and be ready for the future is very, very important to us.

Sean Falconer: Yeah. We didn't even touch on the regulatory aspect as well. So besides the hard engineering requirements, you also have to deal with the fact that you're working in a very highly regulated industry.

One thing I was wondering, you talked a lot about really looking at things from a customer experience lens. What is one thing where customers or the difference between things that customers explicitly ask for when it comes to a payment experience versus things that they kind of just expect? I would think that a lot of times a customer just expects like a payment transaction is always going to go through 100% success rate. They're not necessarily coming and saying that they hope that it goes through. But what are the explicit asks that you hear from customers?

Sharmila Ravi: I mean, I think you captured it. Explicit asks that I mailed a payment on the last day and I want you to give me the credit for the payment before it reached you. And make sure that I didn't get a late fee or anything, even if in postal payment it got delayed and came to us much later, right? So we do take pretty good care of that and make sure that we backdate the transaction that we received it so that the customer is not impacted with the late fees or finance charges. That is almost like an implicit need that the customers have. They won't specifically ask you.

Also, the other thing that the customers expect is when they hit that make payment button, that when you say it's successful, that you mean it, right? Even if you had issues with the networks or some clearinghouse through the checks isn't cleared yet. Those all become the capital one problems rather than a customer problem. And that's how we look at the architecture. How do we do retries with that bank of the customer that they said to take the money from, but wasn't giving us the money in the first try for various different reasons? So doing the retry representment is another thing that we take seriously.

And at the end of the day, it's about making sure that customer is not experiencing any difficulty because of our technology is the biggest focus that we have. They already go through enough financial challenges to make the payments on time and keep their credit score high. We don't want to be in the way of creating any more challenges for them.

Sean Falconer: Yeah, makes sense.

Sharmila Ravi: One of the other things that the customers really don't ask us for but expect from us is that their data is safe with us. We are keeping it all tokenized, whether it's their bank information or their personal information is all staying safe with us. And we are making sure that data is tokenized as we share it with the third-party vendors for their check clearance and other things that they're not at any risk for anything. And that is the most important thing for us. On top of keeping it highly resilient, consistency becomes the key, right?

Many customers on the due date at midnight are the times that they're clicking that make the payment button. And we want to make sure that they see that it works every single time and not be worried about it. So keeping the latency low, keeping it fault isolation to the minimum becomes the most important thing because these experiences honestly are very stressful for our customers.

Sean Falconer: So I previously had roles in privacy data infrastructure. So I completely understand the space, especially around like tokenization, PII protection. I think the key there is always about like if you essentially tokenizes early in the life cycle of data, detokenizes late in the life cycle of data, then you really minimize the risk profile of that data because most internal systems never actually need to see the sensitive information yet. We have a history of sort of passing that information around and hoping that encryption or some other form or perimeter fencing as things like that were protected. But you don't have to look too deep in the news to realize that that's not always successful. So going and really taking care with that kind of sensitive information is key.

Sharmila Ravi: You're so right, Sean. I think those days of thinking that we could do those things are long gone. And making sure not only data is tokenized at the storage and also at the transit and at the destination becomes the most key points in today's world, along with the API contracts and ensuring that even the internal systems that are dipping into the data have the right access and limiting it to the minimum role becomes the most important aspect in today's cyber world.

Sean Falconer: Yeah, absolutely. And this is a huge topic of conversation in AI now, which is probably a whole other episode that we could spend that time on. But I wanted to get into this cell-based architecture that you had sort of teased or mentioned earlier. Before we get into the specifics, just for listeners' context, you had written a blog post called Building Modern Platforms for Great Customer Experiences, which I highly recommend people to check out. We can probably put that in the show notes. But in that article, you kind of lay out how your team thinks about designing a payments platform, the trade-offs involved, which we've touched on a little bit. And we're going to dig into some of this article and the pieces. And I want to walk through it and have you kind of unpack it for the audience.

But I want to start with this core idea around cell-based architecture. So for those that aren't deeply involved in distributed systems, essentially a cell-based architecture means dividing a system in these multiple isolated sort of full stack instances, each running its own complete copy of the services, data stores, control plane, and then serving sort of bounded slice attendance for traffic. Can you elaborate, I guess, on that definition? And then, also, talk about what led you to choosing that particular approach versus other approaches that you might have been able to take?

Sharmila Ravi: Great question, Sean. As I touched on in my article, it's about building a platform that I can minimize the impact, minimize the fault is how we started into the cell-based architecture. My definition, when I think about a cell, it's a self-contained neighborhood, right? So you're thinking about a limited set. And inside it, you have a dedicated Lambda functions to handle all the processing. Think of it as like the compute, while separate SQS queues and SNS topics and an event bridge router to handle all the messaging. So that's what we call a network. So think of it like you have a compute and network together, and this becomes the cell. And then you share the data for the cell across the tenant. So this is what became our architecture.

So we minimize the messages that are going to go into it that needs to be computed and be communicated and be queued into the databases, either for the read or write. So that each one is a cell. And cell can grow automatically in our AWS environment. So we don't need to worry about as additional customers come in, as additional capacity is needed. It is auto-scaling the cells.

And as we go into the separate tenants, like my auto loans business might have a different configuration of clearing versus settlement, which order they do, versus card business wanting to do it in the opposite order, which can all be at the configuration level. So we could just make sure that at configuration level, we tell the work process for this cell and cell will follow it.

What this also does is that it gives each tenant a separate computer network cells so you eliminate the noisy neighbor problems or sudden traffic spikes which happens a lot when you think about like a Black Friday or a Cyber Monday card that will go through quite a bit of a scaling that needs across its platforms along with the payment platform. And similarly, President's Day is a busy day for the auto loans and they will go through it. But it's the same platform that is supporting both of it. There's no noisy neighbor scenario. And then there is an auto scaling, which helps it.

And this sudden traffic spikes, if you don't handle it properly, will end up in issues for each of the cells or crashing the entire platform. In this scenario, just assume we had a bad line of code in the card. It only affects that one particular cell, one particular use case of that cell that says that this particular one is crashing and we need to go correct it rather than impacting multi-million card customers and their payments.

So that is the reason we really went for the cell. Our architecture principles were simple. This just needs to work all the time. And when there is a fault or when there is a failure, it should be minimized. And we need to make sure that we're building on top of our Capital One technology roadmap, which already included serverless, which included the Lambdas and its own data share. So this kind of like built on our roadmap, built on our structure to provide a platform for multi-lines of business.

Sean Falconer: Yeah. That requirement which you stated as very simple work all the time. But in reality of distributed systems, it's easy to write that down. How do you actually go about like guaranteeing that it works all the time or works all the time with graceful fallback and recovery?

Sharmila Ravi: Exactly. That is the main point of the cell-based architecture, right? When anything fails, it's only one cell failing. And you can actually have that cell retry and cell can actually generate its own cell in our workflows. We actually have that. If a cell is failing, we'll just generate another cell and we'll be able to create another one and send the file over to that particular cell.

Remember, most payments are processed through batch files. So we have ability to route the files to multiple cells. Again, this is about when we say failure, impacting the customers, right? Technology and architecture can fail. As long as there's no impact to the customer, we consider that as the success. So if one cell failed, you read out the same exact batch file of the payments into the next cell and cell will be able to move forward. And if it's caused by bad code, we always have a rollback available to us.

Sean Falconer: Right. So it gives you a lot of flexibility, essentially, against customer workloads, potentially protecting against bad code, all these things. Even with the auto-scaling, given that you have potentially spiky traffic, if you didn't have that, then you're either risk, essentially, not provisioning enough resources to handle the spiky traffic, or you have to over-provision and run it, over-provision workload all the time, which then is just expensive to do that.

Sharmila Ravi: Exactly. And remember, when the customer is hitting that make the payment, they're looking for a quickest response possible. So the real-time feedback to the customer and being able to process these funds real-time is also important. And cell, because it's not processing multi-million records at the same time, we'd be able to route smaller amount of traffic to each of the cell. Our response times would be near real-time.

Sean Falconer: Makes sense. And then can you walk through a concrete example, say splitting ACH and debit into separate cells, where I'm assuming that you want some isolation between those two systems? How does that isolation work and why is it particularly important for those types of workloads?

Sharmila Ravi: For us, going back to the cell-based architecture that we implemented, we started with a cell router, right? So you have a cell router that all the calls come into. If it is ACH versus debit, those are separate cells. Let's assume first one is the ACH, other one is the debit. They will be routed. The ACH, is routed to the ACH cell. It goes to the SQS and the calls gets to the event bridge, and then it will go to the Lambda. And Lambda will be able to dip into the DynamoDB and be able to pick up the information it needed or write the information it needed. It's the same DynamoDB that is shared across both debit and ACH, but we have the partitioning of the data.

Again, think of these as like multiple cells sitting there, one for ACH, similar process for the debit. It's no different, but they're all going into the same DynamoDB and be able to pick up the information from there.

The reason we kind of kept the database shared, which is not ideal cell-based architecture, if you think about it, right? Because in true cell-based architecture, your database is also attached to your cell. The reason we went away from that is because for the regulatory reasons and everything else, the most important thing for us is to be able to run the data, recons, ETLs, risk analysis, policy analysis on a shared database. Being able to go into multiple databases and stitch the data together will actually lead to more risks and policy issues for us. So we went away from that. We created our own version of a cell-based architecture and kept the data same.

Sean Falconer: That sounds like kind of a nightmare to try to consolidate the records across presumably what could be many, many cells in this architecture. When it comes to the DynamoDB part of this, how do you make sure that the identity-based enforcement actually works? What stops a cell or maybe a bug in a cell from reaching data that doesn't belong to that particular tenant?

Sharmila Ravi: Great question. Number one is the logical partitioning. Remember, ACH can't dip into the debit side of the things or debit can't turn to the ACH side of the things because there is a logical data partitioning within the DynamoDB. That's one enforcement. Second one is that we create attribute-based access control, ABAC, and that says that this attribute can only be accessed by this particular type of queries and the messages. So that's another way that we would limit access to the data per tenant, per user. That's how we keep the data secure.

Sean Falconer: Is there situations where cells need to communicate with other cells?

Sharmila Ravi: We try to keep that to the minimum. And whenever there is a communication need, which we have seen in a couple of scenarios, we try to go through the call router. So think of it like a vertical calls coming in. Call router sits at the top and your cell for the ACH is on one vertical and for the debit is another one. Instead of connecting horizontally any lines, we said each cell needs to go back up to the call router and needs to come down to the other side of it to be able to communicate. That is the only way we can keep the access control in check, Sean. Otherwise, we're worried that the access will start to leak.

Sean Falconer: That way you can purposely cut down on what specifically a cell can communicate with, and you don't have to carry credentials across cells and things like that. That makes a lot of sense. In terms of the router, how does the routing work? Is there essentially a table that maps cells to request, similar to how you might do partition tables in a database?

Sharmila Ravi: Similar to it. But it is a bit of a proprietary Capital One technology that we have built to ensure not only we can route it properly, but we can also get the data of how communication is working behind it because we need it for all of our communication logs and risk profiles. It's more tailored to our compliance rules and our impact to each of the cell. Sorry, I can't go into any more detail on that one.

Sean Falconer: Sure. So you are using AWS CDK, so Cloud Development Kit. Can you talk a little bit about what is that doing for the cell-based architecture and why did you choose that particular AWS service?

Sharmila Ravi: So all of our applications are on AWS. We use all of the AWS services and SDK is available for us on our infrastructure. It just makes our life lot easier, not having to worry about the infrastructure, but more focus on the cells ourselves.

So one of the things that the tenant for all of us as the technologists at Capital One is to ensure our developers aren't working on the mundane tasks of deploying a cell, making sure cell is configured properly. Those are rehydrating things, that type of stuff. We try to minimize that. We try to have a standardization and tools available for the developers because we really want to use our talented developers' mindset on problem solving the use cases.

Every day we get a new request saying that, "Can we do this type of thing for this payment application?" So we would rather problem solve those than worry about how do I deploy a cell. And this is where actually AI is also helping us quite a bit. We have quite a bit of knowledge base articles available on the payments platform internal to our developers, which is helping our developers to just really get started producing the code as they onboard into the company pretty quickly.

Sean Falconer: How do you think about cost of this approach? Not financial cost, but cost in terms of where it maybe makes things harder or easier for developers. Whenever you make an architectural choice, there's going to be trade-offs. I guess where does the cell-based architecture make things harder rather than easier?

Sharmila Ravi: I wouldn't call it harder. I would say that the cost of this architecture is initializing it, initially building it, getting on board to it, getting all of our tenants onboard to it. But once that happened, adding a new cell or making any configuration changes to the tenant ID are very simple, Sean.

So upfront, you do have to invest and make sure that your developers also understand what it is that you're building and get onboarded. And we had previous architectures that weren't performing at this level. So bringing all of those architectures overboard or tenants over to this, that type of migrations are always a bit costly. But once you're onboarded on a cell-based architecture, we're not seeing any costs from the developer standpoint. In fact, we see our developers be more free to be able to spend their time on creative problem solving.

Sean Falconer: I guess CDK also helps subtract away some of that for them, right?

Sharmila Ravi: Yeah. And when a cell fails, what happens in terms of the blast radius of that? What should I expect, I guess? If I was using a cell-based architecture and it fails, what would that look like?

Sharmila Ravi: Whatever is the ask that you have for that particular cell, if it fully failed or partially failed, you have your logs and monitoring, alerting and all of that going on. There is one way to look at that and say that, "Hey, what do I do next? But in our world, we actually automated that. And we said, "Okay, if it failed for these X, Y and Z reasons, we could actually retry this. Or if it failed for these other reasons, we can auto-create another cell and be able to rerun it if it's due to the scaling issues."

Again, cell-based architecture gives you options. It's not that it doesn't fail to your point earlier. But when it fails, you'll be able to quickly recreate it. And in many cases, customers will never experience it. Because if the cell failed and you retried it, and it passed, you didn't have an issue. Cell failed because of the bad code. You automatically rolled back to the working code, customer will never see an issue. Or a cell failed because of a scaling, you auto-created another cell, customers won't see the issue. What it will tell us in the logs is how often it failed and what other solutions did it auto-create. That is the reason that we were attracted to the cell-based architecture and we are reaping the benefits of it.

Sean Falconer: Yeah, and how does monitoring work for the system?

Sharmila Ravi: Just similar to everything else at Capital One, we have standard monitoring and alerting tools, and we don't use anything different for each platform. It is the same tools. It's the same type of talk and engineers jumping on the bridge. And for many cases, we try to make sure that we utilize all of our platform's knowledge so that engineers don't have to jump on the bridges for mundane things or things that could be automated. And that is important to us. We have high availability automation kind of working groups everywhere within the company that look for all these opportunities and help us get to the next level.

Sean Falconer: Has anything changed in terms of how your teams test and deploy since moving to this architecture?

Sharmila Ravi: Not really. So test and deploy is fully automated for us. There isn't anything new in that part, except we are testing. To your earlier comment, we're testing more for cell failure, cell retries, and any auto creation type of things that have happened. It's more testing for what has happened and how do we ensure that it doesn't happen again type of thing. But as far as new code and code deployment, the process stayed the same.

Sean Falconer: Dipping into your past, you've led engineering organizations at Barclays, Comcast, Panasonic, all before Capital One. What did you learn from those experiences that impact the work that you do at Capital One? And what is new at Capital One in comparison to these past experiences?

Sharmila Ravi: Wow, that's a great question. And you want me to dip into my history. But one of the things I think being a technologist always, Sean, I'm always curious, always wanting to learn something new. The thing that I gotten attracted to early on in my career is the real-time nature. So I spent a lot of time in the video, Wi-Fi, home security type of systems. That real-time nature, like in the moment, providing the customer the experience that they need became very important to me. And that was maybe adrenaline rush or whatever. It's exciting to me looking at that type of challenges. And learned financial systems through Barclays and Capital One. Before that, I don't have much of a financial knowledge.

I say every place taught me a lot, but mostly to be curious and to be a continuous learner. One of the things I love the most about Capital One is that I stay close to technology. I'm not one of those leaders that just has to worry about the budgets and the timelines type of thing, which I do have to do, but I don't enjoy that way too much. And here I spend a lot of time digging into it and having these type of architecture debates. That feels pretty fulfilling. And that's a bit of a Capital One style. Everyone likes to lean in and learn a ton. And that kind of mindset and everyone in my peers and in my organization doing that just makes you feel like you are keeping up with the game, especially, which is very, very hard these days, I admit. But the way the AI is moving every moment, we're trying to understand in our regulatory environment, how do we bring it in and how do we go about it? So just loving being at that cutting edge. That just excites me.

Sean Falconer: Yeah, I don't think anybody charged headlong into technology in order to work on them, budget balancing and so forth. But it's kind of the necessary part of the job as it happens. But how do you kind of keep up with the game? I assume you have a pretty busy day and work schedule. How do you carve out time for learning?

Sharmila Ravi: It is very hard, I will admit. I don't think I'm always up on the game. I'm probably a few days behind almost all the time. I'm an avid reader, listen to a lot of podcasts, including yours and many more while I'm doing other things because that becomes the advantage of podcasts. But all of that external information is awesome, Sean. But at times, I crave internally within our environment, within our technology roadmap, under the regulator's vision, what are the things we can do with this technology? I crave the application side of the things constantly and how do we impact the customers?

For me, I do like a once a week sessions. I call them teach B-tree sessions. And my distinguished engineers or other talented leaders in the organization, engineers spend an hour with me telling me about their ideas and their thought process, how we can bring in something. And it becomes one of those whiteboard debates. I do love whiteboards. We do end up actually enjoying that. And that is equally busy learning session. But at the same time, it also keeps me in touch with the talented engineers in our organization. And that's important as well. And the thought process every single one of them bring to the table. I feel like as much as I learn from outside world, I learn a ton from our own teams.

Sean Falconer: Yeah, that's fantastic. I mean, I think that's an area that people don't always think about. But if you surround yourself by great people and you're open to learning, you're not cut off to learning, then you'll learn all kinds of different things that maybe you wouldn't have sought out on your own because you're essentially just embodied in it.

You talked a little bit about this interest in real time. And I think there's probably - other than maybe gaming and things like this, one of the best examples of real time for many, many decades now has been around banking and payments and so forth. But I think more and more about how that'll change over time because I think the speed with which things need data, especially as we start to talk about AI, is predominantly real-time. The real world moves in real-time. When I'm navigating a room and things like that, I'm taking in information in real-time. We really haven't had data systems outside of specific areas that were able to serve these larger real-time needs. I think it's a very, very fascinating area that's only going to grow.

Looking in terms of payments and even in some of the investments we talked about here around cell-based architecture, how do you think things will evolve over the next few years in your industry?

Sharmila Ravi: I think in our industry, Sean, that in terms of the technology, to your point, the instant need. Right now, the card swipe versus settlement takes a couple of days. Payments take a couple of days. I think those are gone days and people are looking for the real-time updates instantly. I would think that over the next few years, you will start to see that. But Capital One is already on that journey. I mean, real-time is the most important thing for us, along with scalability and reliability of it. We're already dipping into every aspect of AI to make it a real-time intelligent.

We very much continue to adopt generative and agentic AI. And we're using an enterprise platform approach to build capabilities that can be standardized, but leveraged across all areas of business and multiple cases. Just the customer expectations on a financial industry or of like give me reliable outcomes every single time consistently and make it instant, that is the expectation. And we have a deep history with the data and analytics, as you know. So we believe our future is doing the customized models with proprietary data that we have and continue to deliver that better efficiency, latency and the performance results that just the customers expect.

And honestly, our own associates expect that, you know. As they join Capital One, they themselves are craving an instant move for activities, whether it is them coding and deploying next day after they join. Having that ability to be able to show customer experience instant results is at the heart of the mission that Capital One has.

Sean Falconer: For an engineering leader out of there that is looking to design something like a payments platform, what is one decision that you would recommend? They really take their care in terms of getting right early because it could be expensive essentially to change later on.

Sharmila Ravi: That's a good question. It is making sure that your architecture, you are architecting the platform for the future. And that may mean making sure that you have your architecture principles laid out for the next five years if not 10. And understand working back from the destination back strategy and saying that how does this payment platform need to handle something in the future.

We all talk about standard resiliency and fault tolerance and all those things. Those are given at this moment, right? But five years down the road, when a new ask comes in, new type of payments come in, does your architecture hold the ground? And that does mean a distributed system. That does mean a cell-based system. So the smallest component that you can design that is flexible enough is what's going to help you.

Sean Falconer: Yeah, so it sounds like really being careful in terms of building for adaptability. Because like all things, we don't know necessarily what things look like in five years, but you don't want to be put in a place where you've made a one-way door decision that requires you to do an entire platform overhaul in the future.

Sharmila Ravi: That's a great summarization, especially in the world of real time. You can't afford to later on add layers and layers on your architecture, which will impact your latency. So hence the reason for the minimalistic type of designs that are capable of handling changes as needed.

Sean Falconer: Yeah, it's like in regular databases for smaller organizations, not talking about banking. The lifetime journey of success looks like you have one database, and then you reach a certain scale and you have one database with three replicas, and then you reach another scale and you're like, "Okay, well, I had caching to this, just continue to make it fast." And then it's like, "Okay, well, now that's starting to fall over. We'll shard the database or we'll re-architect around that." I think in something certainly like payments, you can't afford those changes every six months.

Sharmila Ravi: Agree, agree.

Sean Falconer: Well, fantastic. As we start to kind of round up, is there anything else you'd like to share?

Sharmila Ravi: I just want to say that having the freedom to architect to your experience needs is a freedom that I love having at the Capital One. And the investment that they're doing into the technology is what is positioning the Capital One into this, which makes a true technologist at heart like myself. The journey and the experience is a memorable one. But thank you for having me on this call.

Sean Falconer: Yeah. Thank you so much. And cheers. Have a good day.

Sharmila Ravi: You too.
