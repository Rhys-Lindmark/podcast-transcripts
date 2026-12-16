---
{
  "id": "ee8c04eae1c30ad8",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Python 3.15 and the Future of the Language",
  "date": "2026-12-15",
  "published": "2026-12-15T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/python-3-15-and-the-future-of-the-language/",
  "audio": "https://media.transistor.fm/aa7e8945/bff0c668.mp3",
  "duration": 3109,
  "description": "Python is the most popular programming language in the world, which means each new release touches millions of developers and codebases. The latest release is version 3.15, and it brings big improvements across usability, performance, and modernization. Headlining the release are lazy imports, which defer loading a module until it’s first used to cut startup time. Two long-requested conveniences also graduate into the language itself: a built-in frozendict immutable dictionary and a proper sentinel type. Under the hood, 3.15 pushes further on performance and profiling, extends free-threading support, and even reverses course by rolling back the incremental garbage collector introduced in 3.14 after it caused problems in production. Łukasz Langa is a core developer of the Python interpreter and standard library, and he’s a software engineer on the Python Language team at Meta. He returns to the show with Sean Falconer to discuss what changed between 3.14 and 3.15, why the incremental garbage collector was rolled back, the uncertain future of the JIT, where free threading adoption stands, and how the rise of AI-generated code is reshaping both how Python is written and how the open source project itself is maintained. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Python 3.15 and the Future of the Language appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/11/SED1986-Python-315.txt",
  "words": 7874,
  "slug": "2026-12-15-python-3-15-and-the-future-of-the-language",
  "summary": "This episode of Software Engineering Daily covers the Python 3.15 release and the state of the language, with host Sean Falconer talking to Łukasz Langa, a CPython core developer now on Meta's Python Language team. They walk through lazy imports, the new frozendict and sentinel type, the rollback of 3.14's incremental garbage collector, free-threading and stable ABI progress, the uncertain future of the JIT, and how AI-generated code is affecting both how Python is written and how the open-source project is maintained.",
  "takeaways": [
    "Python 3.15's headline feature is lazy imports, which defer loading a module until first use to cut startup time.",
    "The incremental garbage collector shipped in 3.14 was reverted in 3.14.5 and does not appear in 3.15 after it caused regressions in production workloads; Langa credits release manager Hugo van Kemenade with the decision to revert and revisit.",
    "The stable ABI now covers free-threaded builds, so C extensions built against it should keep working in 3.16 and 3.17 without recompiling or re-releasing wheels.",
    "C extensions that used the GIL as a convenient free lock for their own data structures must add explicit synchronization now that free-threaded builds remove it, per Langa.",
    "The JIT delivered roughly 8-13% gains in 3.15, which Langa says is below what would justify its maintenance cost; the steering council asked the JIT team to pause until a PEP specifies exactly what is being built and how it rolls out.",
    "Langa warns that LLMs are unreliable on concurrency code, erring either toward unnecessary locks or toward missing basic race conditions, so review free-threading changes by hand.",
    "AI-generated contributions have made the project's maintenance net-negative so far: a surge of PRs and security reports, many from people who did not understand the model output they submitted, and Langa floats closing pull requests to non-contributors if it gets worse.",
    "Langa argues against adding new Python syntax quickly right now, since models trained on older Python versions will never use new features and over-eager models may overuse edge-case syntax."
  ],
  "topics": [
    "open source",
    "python",
    "language design",
    "ai agents",
    "performance"
  ],
  "guests": [
    "Łukasz Langa"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Python 3.15 and the Future of the Language

**Software Engineering Daily** · 2026-12-15 · 52 min · [Original episode](https://softwareengineeringdaily.com/podcasts/python-3-15-and-the-future-of-the-language/)

## Summary

This episode of Software Engineering Daily covers the Python 3.15 release and the state of the language, with host Sean Falconer talking to Łukasz Langa, a CPython core developer now on Meta's Python Language team. They walk through lazy imports, the new frozendict and sentinel type, the rollback of 3.14's incremental garbage collector, free-threading and stable ABI progress, the uncertain future of the JIT, and how AI-generated code is affecting both how Python is written and how the open-source project is maintained.

## Takeaways

- Python 3.15's headline feature is lazy imports, which defer loading a module until first use to cut startup time.
- The incremental garbage collector shipped in 3.14 was reverted in 3.14.5 and does not appear in 3.15 after it caused regressions in production workloads; Langa credits release manager Hugo van Kemenade with the decision to revert and revisit.
- The stable ABI now covers free-threaded builds, so C extensions built against it should keep working in 3.16 and 3.17 without recompiling or re-releasing wheels.
- C extensions that used the GIL as a convenient free lock for their own data structures must add explicit synchronization now that free-threaded builds remove it, per Langa.
- The JIT delivered roughly 8-13% gains in 3.15, which Langa says is below what would justify its maintenance cost; the steering council asked the JIT team to pause until a PEP specifies exactly what is being built and how it rolls out.
- Langa warns that LLMs are unreliable on concurrency code, erring either toward unnecessary locks or toward missing basic race conditions, so review free-threading changes by hand.
- AI-generated contributions have made the project's maintenance net-negative so far: a surge of PRs and security reports, many from people who did not understand the model output they submitted, and Langa floats closing pull requests to non-contributors if it gets worse.
- Langa argues against adding new Python syntax quickly right now, since models trained on older Python versions will never use new features and over-eager models may overuse edge-case syntax.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: Python is the most popular programming language in the world, which means each new release touches millions of developers and code bases. The latest release is version 3.15, and it brings big improvements across usability, performance, and modernization. Headlining the release are lazy imports, which defer loading a module until its first use to cut startup time. Two long requested conveniences also graduate into the language itself. A built-in frozendict, immutable dictionary, and a proper sentinel type. Under the hood, 3.15 pushes further on performance and profiling, extends free-threading support, and even reverses course by rolling back the incremental garbage collector introduced in 3.14 after it caused problems in production.

?ukasz Langa is a Core Developer of the Python Interpreter and Standard Library, and he's a Software Engineer on the Python Language Team at Meta. He returns to the show with Sean Falconer to discuss what changed between 3.14 and 3.15, why the incremental garbage collector was rolled back, the uncertain future of the JIT, where free-threading adoption stands, and how the rise of AI-generated code is reshaping both how Python is written and how the open-source project itself is maintained.

This episode is hosted by Sean Falconer. Check the show notes for more information on Sean's work and where to find him.

Sean Falconer: ?ukasz, welcome back to the show. I think it's for a third time.

?L: Oh, yes. Happy to be back.

Sean Falconer: Yeah, you're going to be in the SNL five-timers club here in a couple more years.

?L: Do I get a special club, like that I joined like on SNL? Is it going to be a skit with the other five-timers?

Sean Falconer: Yeah, I think we should probably make that a thing for sure. Yeah, it's verified air, so great to have you back.

?L: I'm glad to be here.

Sean Falconer: Yeah, so last time we talked, we talked about Python 3.14. It just made things, like free-threaded, I know GIL Python official. Now we're fast forward, some releases ahead. We're talking about Python 3.15. I guess, reflecting between those two states of Python, what's the biggest thing that's happened during that time that has maybe changed the nature of the work and what you're trying to do with these different versions?

?L: Yeah, cool. Well, there's a lot of change, some global, some organizational, some personal. I've been working at the PSF for nearly five years as the Python developer in residence, so actually one of the few people paid full-time to work on Python, and that recently changed. I actually moved to Vancouver, Canada. Now I work for Meta. Still on Python only internally, so that job is no longer mine to work for the foundation on the open-source team to triage and solve issues and do backboards and so on and so on. That's one change. There's going to be a person that's going to replace me, but I don't know how soon that's going to be.

Another large change that we had was that between 3.14, we talked about some of the newer features in the previous episode that I was on. One of those changes was the incremental garbage collector that we introduced, and we since reverted it, so not only in 3.15, but also in 3.14 and 3.14.5, we did reverse course, and it was something that was supposed to make Python faster, but it turned out due to its slowdown of garbage collection, it caused regressions for some important production workload, so that got reverted.

The largest changes that we're going through right now are free threading. That's still ongoing. We could talk about that later. And the just-in-time compiler, which as an experimental feature is of Python, you can enable it in 3.14 when you build, especially, and you then enable it again at runtime. Same with 3.15. So, the change is organizational. Now, the steering council of Python, those are five people that we elect every year to oversee the design and implementation of the next version of Python. They asked for the JIT team to stop development, until they specify not only what exactly they're implementing, but also how the rollout is supposed to look like in the future.

Since it's a relatively large change for Python, so we want to make sure that this change is not disruptive, and more importantly, it's just worth the maintenance cost that's going to be involved if we keep it. That is still in the air. I'm not sure. I'm not part of those conversations, whether this is going to survive until 3.16 and so on. Hopefully, yes, because there is a pep right now that the authors of the JIT prepared, and it's in discussion right now. Hopefully, it was good, and we're going to have a decently fast JIT for version 3.16. But it's in the air. I guess, even in a language as mature as Python, there's still controversy, there's still drama, there's still possibility of things being reverted and so on and so on. Very lively.

Sean Falconer: Yeah. Going back to what you mentioned with the incremental garbage collector, what went wrong with that? Why did it end up getting rolled back? How did those problems surfaced?

?L: Yeah. Python is way different from compiled programming language, like Rust, where you use a compiler to produce a bundle of essentially, machine code in some binary format for Linux, or Mac OS, or Windows, and then you run it. People very often write programs and then they execute them on an interpreter that might be newer than the program originally expected. There's a certain backwards compatibility that we need to ensure. Sometimes it goes to ridiculous levels, where it's like Hyrum's Law, that every observable behavior of software now becomes the feature that is being relied on. When it comes to compiled languages like Rust, obviously there's going to be behavioral changes and some break existing programs, which is why those compilers allow you to choose whether you're using a given addition of Rust.

Maybe you're going to use the latest one, but you can also just choose via an option during completion time that you're interested in an older edition and is going to compile differently. Same with C++, same with any other compiled language. We don't have this luxury in Python. It's an interpreter that sits there somewhere on your system and then it runs programs. We need to be pretty careful about backwards compatibility. In the case of the garbage collector in particular, it turns out that it wasn't the best garbage compiler that we could potentially put in Python. However, its behavior was very closely utilized as a feature of Python.

Now the incremental nature of it, the new one that got recently reverted, the design behind it was that we don't want to slow down programs during the collection, block the world, make them wait for a long time before all the garbage is collected. What we're going to do instead is we're going to only collect a chunk of all the garbage that we know exist. Only, we're going to do it more often, but only in chunks. It turns out that change, it sounds reasonable and was very thoroughly tested, right? We are reasonable people.

Since it got released, it got over five bug fix releases of Python 3.14, until some class of use case was identified where it actually regressed quite a lot due to the change in the algorithm of garbage collection. In the end, the decision was like, well, since a new version of Python is adopted relatively slowly by our users, we only learn about some of the issues that people go through six months, maybe later, maybe almost a year after it gets released. In this case, Hugo van Kemenade, who is the Release Manager of Python 3.14 and 3.15, decided that the wisest course of action is to revert and revisit. It turns out, he was right, since this garbage collector did not return for 3.15. It's still in the air what algorithm exactly will be acceptable for our generic interpreter. That's the problem, we have one interpreter and it's used by such a wide class of users that sometimes it's impossible to predict how the interpreter is going to behave exactly given a particular program.

Sean Falconer: Is something this, where you roll out a change, you've tested it thoroughly, like you said, you're reasonable people. You're just vibe coding and pushing it out to the next version of Python.

?L: Well, we weren't a year ago. No, no, I'm kidding. I'm kidding. We are responsible.

Sean Falconer: Yeah. Is this unheard of in the history of Python? Or is this something that has happened before, where something gets released and then there is some unforeseen bug that props up that you have to roll back?

?L: There were changes that I know of that were pretty big in point releases. The largest one that I remember were in times where I was barely a user of Python. I was some tween years ago, where I remember there was Python 2.0, then 2.1, and 2.1.1, or something, was a radical change in how something related to the method resolution order and the newly introduced new classes happened. That was a different moment in time. The amount of Python users was orders of magnitude smaller, and so on.

Then, we had similar breaking changes in point releases related to async IO and typing. Those were modules in the standard library that were explicitly marked as provisional, so essentially, experimental. So-called experiments on main, as you will read about the, I don't know, controversial nature of those on our discussion forum. This was a experiment on its own and we don't really find it was very successful in the sense that it caused a lot of disruption and still it made the development of typing in async IO slower than it would be if we developed those things on the package index on the Internet and not tied to a Python release.

We stopped doing that. There are no longer provisional modules. There's no longer experiments on main. Well, except for the JIT, which is the entire reason why there's the controversy right now, saying like, "Hey, can you specify exactly what you're working on and what the deliverable is and how soon you're going to get there, so that we know where the development is headed?" Yeah, so those are the things that I remember.

In particular, Python, I think 353 was for async IO users, super disruptive, where there were some method renames that made all the programs that were created before invalid suddenly. It was super annoying. That was, yeah, 35.

Sean Falconer: Yeah. In 3.15, now the stable ABI works with no-GIL builds.

?L: Yes.

Sean Falconer: Can you talk a little bit about, what does that help people who are writing C extensions do?

?L: Yeah. The stable ABI for free threading essentially allows us to make C extensions that are not tied to a particular Python version. The stable ABI in general, whether it's free threaded or not, stable ABI in general, what it means is you are building a C extension to work for say, 3.14. Now that 3.15 gets released some time this month, you have to rebuild everything and push a new release to the Python Package Index to 5BI, the existing version, the existing ones just work. They are loaded by 3.15 just fine and they behave correctly. You don't have to re-release binary builds, binary wheels of your package every time a new version of Python gets created.

That existed for the old version of Python, the classic version, the one that has the global interpreter lock. For the version that's free-threaded that did not exist yet, because the C-level APIs that require locking here and there in critical sections and different arguments when there's no global interpreter lock, such that the program can be free-threaded and behave correctly when there's more interpreter in the process and so on, so on. All of those things were in the air, right? Like the version of Python that introduced free threading was 3.13. Then in 3.14, that was the first one when we said, this is no longer an experiment. We will support this version. So, you can now start building real software on it. We're not going to remove it as a failure next release. We are on track to making it the default at a future point in time. Start building.

Now in 3.15, we're saying, okay, we established an ABI, so a binary interface that is stable enough that you can now start building on that ABI and expect that in 3.16 and in 3.17, your C extensions will work without rebuilding, without any changes needed on your end.

Sean Falconer: In the free-threaded environment, what ties, I guess, the C binary to the particular version of Python?

?L: When Python was first created, it was created to be like a wrapper on top of serious software. It was supposed to be 500, 1,000-line long scripts that orchestrate software that was already written in Fortran, or C and so on. It was always easy from Python to call C API, so existing C programs. It was very natural to extend this ability to also work the other way around. When you're in C, you can also instantiate Python objects. You can do Python things, such that when you're writing Python programs, you can, for example, receive a dictionary back from some C call.

This ties to some extent your application, your Python application to this native interface that some library used to make this dictionary creation possible. If that dictionary API changes in a future Python version, then this will just crash, right? You're going to deal open C extension and it's going to try to do something using the Python C API that is invalid. Those things do happen and that's why a lot of the extensions need to be recompile every new Python release. That if internals change, then we will adapt to those changes. The stable ABI decouples it a little bit in the sense that there is fewer possible APIs and the results of them are less, I don't know, exposing the internals of Python, such that that can be stable.

When it comes to writing C code that interacts with Python, to a large extent, programmers that used to do that started expecting the global interpreter lock to just be there as a very handy lock that you can use for any use. Not just Python use, but you can just assume that, okay, because Python locked me here and I know that only one thread is going to now hold this lock, I can use that same lock, for example, to serialize accesses to my C structs that are in memory. They're unrelated to Python. They're just some C code that has some memory and we're writing to it. I don't have to synchronize it in any way.

Well, guess what? When we made Python free-threaded and the global interpreter lock is no longer there, that C code needs to now find a different way to synchronize its own accesses to its own memory. That's where the challenge lies in the community to shift the usage that was dependent on Python's global lock to its own locks when it needs them. Yeah, I hope that answers your question.

Sean Falconer: No, no. It's great. With the free threading, that came out in Python 3.13, right?

?L: Yes.

Sean Falconer: Then, I guess, with the relatively slow adoption cycle of versions of Python, are you seeing adoption and use of free threading yet in Python?

?L: Yeah. All I can say is that there's two things, I'm seeing. First of all, internally at a large company like Meta, we are seeing unexpected wins sometimes with free threading, which is, of course, the original creation of free threading was because the scientific community was telling us like, "Hey, we need this so that you can make things happen in parallel that are now just blocked on Python. C can only parallelize on a single interpreter on a single thread. But what if you actually want to use any bigger orchestration? In Python, that is now blocking us and we're wasting a lot of time. We have all those GPUs that train models that do other stuff. Now we have the GIL. Please, remove it."

It was a feature that the scientific community actually pushed for a lot. Those were the first adopters externally. We saw a lot of enthusiasm from maintainers of scientific libraries. They got support for free threading really quickly, which was very encouraging. That was great.

Internally, though, we find at Meta that there are use cases for free threading that we didn't anticipate, where stuff that doesn't really look like the best-case scenario for free threading just decreases wall clock time observably for serving a request, or just doing some batch job, where it's not easy to see why. Of course, you can then instrument and monitor and discover what was suddenly unblocked. What I'm saying is even if you didn't necessarily plan for it and it doesn't look like the perfect use case, the wins are there. That does mean that all the dependencies that you have have to be adapted. I'm seeing this challenge, both externally and internally.

Since if you fall outside of this golden path of dependencies that are ready for you, well, you're on your own. Fortunately, in the current world where you can ask a model to help you with a thing, they will. I would warn you that those models are still not amazing when it comes to thinking about multiple threads and how they will behave and whether some solution is actually optimal. Since they seem to err on both sides of either too cautious, where they're going to put locks where locks are not actually necessary, or they're going to be too optimistic missing pretty basic race conditions, and so on.

The adoption there, I don't expect to be extremely rapid. However, we see it. We see the progress there. It's unsurprising that in such a large established programming language like Python, it's not going to be a matter of a year or two for everybody to just embrace free threading right now. Yeah, it's hard to predict, especially the future, huh? I don't know, whether it's going to be 2028, or 2032 where it becomes the default in Python, but we see steady progress. Only the use case breadth is so big in Python that it's impossible to predict how long it'll take.

Sean Falconer: The growing use of AI to actually write code, has that changed, or influenced the investments that you're making in terms of the actual Python language?

?L: Oh, yes. Well, so it is still unclear where we're going to go in the next two, three years. Currently, the way it influences us is on the day-to-day basis, just observing how GitHub contributors interact with the larger project, right? There is a big increase in the amount of pull requests. There is a big increase in issues, especially security issues being filed. Many of them phony, or just presented by people who don't understand the output that they got from a model. They just put their name on it and submit it. Now you have to decipher whether it's valid or not.

So far for the development of Python, the net result is negative on the development process for us. Sure, it is positive when you are using a model yourself when it can accelerate you in many ways. It can allow you to just be broader in terms of how you're testing. It can allow you to test multiple approaches before you choose a particular one. It can do stuff, like make sure you don't have silly typos in your submissions and so on and so on. Vibe coding, I think is out of the question for a runtime Python, since the failure mode for just letting something through that actually is not working. It's just, I don't know, too severe.

Even if the original code was at first created by a model, there's going to be stringent review by the original author, hopefully, but also by somebody else looking at it later on before it gets merged. However, we do this for other core developers, since we trust them. For the general public that suddenly randomly submit solutions to newly open issues within 20 seconds of a new issue being opened, that's clearly automated to the extent where no human looked at the PR at all, that we are very skeptical of. Sometimes it gets pretty discouraging, because it takes an increasing amount of effort to police this misbehavior.

Not sure where that's going to go a year or two. My particular doomer approach to this is at some point if it gets too bad, we might actually have to close pull requests for non-contributors. It's still going to be GitHub. We're still going to be using it, but if your general public Python user is going to be now harder for you to contribute, because a small minority of people essentially destroyed it for everybody else. Yeah, that's the reality we live in right now.

Sean Falconer: I mean, that's where even before LLMs, certain open-source projects are like that, where the people can contribute, or have the authority to contribute go through some gating process.

?L: Yeah. We always prided ourselves in being more open than that, because we not only wanted to have external input, but also to train new contributors. This project was always very open to people who actually come and want to do the work. We would spend time with them. We would actually be pretty explicit on pull requests and issues about what exactly it is that we want and what we don't want, and so on. Now it feels like arguing with a model, where the person on the other end is not really interested, it's just pointless. It's not mentoring. It's not going to end up with a contributor who learned something, who both got better at it and gained trust from our end.

Now it seems like the latter from a bystander to a contributor is being removed by those automated systems that I don't know, are just working to get somebody's GitHub profile to look better. I don't know what the end result of that is and what the goal there is, but it is pretty disruptive.

Sean Falconer: Yeah. In terms of LLM influence, I was thinking less about contributions to Python, but thinking more of, if I'm using an LLM to write code and I'm going to generate Python code, is there any thought process, for example, if the LLM consistently produces incorrect Python code, is there any thought process of like, does that influence, essentially, the way you think about designing the language? Is there any thought around that, or that doesn't factor in at all?

?L: Right. It is pretty early to factor anything in, because every three weeks, you have another frontier model that is changing everything supposedly. The behaviors of the project and the almost me medic sayings of Claude, or ChatGPT change over time. The failure modes of those models also change over time, and now you don't even know, as a member of the general public, what the actual capabilities of the frontier models are, because by the time they start doing anything interesting, some flag is going to be raised that like, "Oh, you're touching cybersecurity. I'm going to now revert to another model."

It's hard for us externally as C Python core developers to know what exactly we should be shaping the language towards. Because first of all, there is a few of us who do work for companies like OpenAI, Anthropic, Google and Meta. Meta is also now in the game of releasing an agent for coding and so on.

However, all of this is changing very rapidly. So, designing a language for that use case and with this use case in mind seems premature. What I do think we could be doing, but it's going to be a very unpopular opinion with the rest of the team, I'm pretty sure, is to just stop doing too much. What I'm saying is like, a lot of syntactic changes to the language right now are now creating features that have two dangers. First of all, a lot of work for nothing, because now models trained on an older version of Python will never use this capability, especially if trained that the code should be compatible with old Python versions as well, so a new syntactic feature just cannot be used.

Or worse yet, an over eager model might actually start over using a feature that was supposed to only be useful for some edge case, but now it's all over the place and everybody hates the output. Yes, we do have this new class of user, which is the agent. We don't know it yet, which is why personally, not as a core developer, I'm not speaking for anybody else, but personally, I think care in how we change the language right now would be a smart thing. Like, not doing too much too soon, until we actually stabilize the frontier AI models and we learn how they actually allow us to create code that we can still review, we can still read and interact with, since that's, I think, what's our responsibility is going to be in the next five, 10 years. Reading what they produce and being able to trace through it and being able to like, I don't know, judge whether it is actually what you wanted. Because even if they try to be 100% aligned and helpful, what they actually produce might not be what you thought in your head that you wanted, because you didn't express it too well, or the language that you use which is English was too ambiguous for the request to be clear enough.

We can talk about that particular worms for hours on end. Yeah, all I'm saying is so far, I'm not sure there is any design being put in Python, because agents are writing Python. In fact, I would advise that we don't now change the language too quickly and observe how actual users of Python which are still humans in the end want to see Python being written.

Sean Falconer: Yeah. No, fair enough. Thanks for sharing your thoughts on that. Actually, returning to the topic at hand of Python 3.15, one of the other things I saw was the JIT compiler picked up something, like 8 to 13 percentage performance gains in this release.

?L: Yes.

Sean Falconer: What was behind that? What did you have to do technically to get those gains?

?L: Well, the entire design of a just-in-time compiler allows us to create optimized code that understands how to not create generic Python objects in memory, but optimize the versions of them. With optimized versions of them, you can also create code that is specialized to those optimized versions that skips a lot of things, like air checking, whether something is none, or maybe an integer gets too big and needs to be promoted to some different container size, and so on and so on.

A lot of JIT designs are based exactly on those two components. The first component is make sure your data is smaller, so it's not this generic pointer to any Python object that can be either a dictionary, or an integer, or whatever else, but actual machine code data that are representing, I don't know, an array of integers, like in 32s, right? Exactly machine specific types. Then having those to optimize code to no longer go through the interpreter eval loop, so to see that, oh, there is a particular opcode to create dictionary key, and then attach a value to that key and so on and so on. You skip all of that interpreting with a code that is executing the most optimized thing that you could do to have the same observable end behavior, since what you want in the end is there's going to be some function call and that function call is going to return a result.

You want to have the same result, but if in the meantime you didn't build a ton of objects that you are only going to throw away, then you just save yourself a lot of trouble. The best way to optimize is just not to do the work. The main thing that the JIT interpreter is now trying to do is to save on all those round trips to create objects that we will no longer need. This is trickier than it sounds, because in Python, everything is observable and everything is mutable. You can import a module and later monkey patch a function to be something else. You can from a function call look up a few frames to see who called you and access the locals of that function that called you and change them. You can do pretty advanced things, and sometimes it's valid use. It's not abuse. It's use that you want.

For example, if you're having a logging library and you want to know which function you're logging from, and so on. There's many valid use cases for this. You want to keep debuggers working. You want to keep any instrumentation working, and so on. This is pretty tricky work to make those performance improvements work.

I'm not in that space in particular. I'm not the best person to tell you exactly about every particular optimization and which one gave us the most percentage gains. All I can tell you is that those things are extremely workload specific. Something that's going to be appearing tremendous on a particular benchmark might be entirely noise and not really measurable in a production workload. Also, the opposite is true. Some small change that you didn't foresee having a big, I don't know, outcome, will actually unlock performance in a particular use case that you're having.

Yeah. So, now currently, the PEP that is being worked on by the JIT team, one of the questions that it needs to answer is, what is the level of performance gain that will prove the JIT feasible for it to become stable in the default and to be now maintained by the core team? All I can tell you is this 8% to 13% right now, that's that below what the expectation would be. Because obviously, with Ruby 3, it was like, "We're going to make Ruby three times faster for Ruby 3.0." We don't expect to be three times faster. But 13%, probably not worth it.

It's a pretty tricky problem, because as we talked about before, a lot of Python code is actually not running Python. It's spent talking to see. If you made the C Python interpreter 100 times faster, like unreasonable ask, but let's say we made it 100 times faster, but your workload is only spending 10% of its time in Python, then guess what? You didn't even get twice as fast, right? This is incredible, but that's what it is. That depending on how you're interacting with C libraries, which a lot of scientific workloads are already highly optimized and they use native code already, they're not going to observe massive changes. You would have to undo a lot of our collective experience moving things from C, from C++, from Rust now with Py03, back to Python so that your JIT could show its biggest wins on real workloads the best. That's the challenge. That's the challenge there.

Sean Falconer: Yeah. From a benchmarking perspective, they must be benchmarking specifically against just 100% Python code.

?L: It's funny, because, no. Yes, you're correct that what we are doing is as much Python code as possible, but ironically, even Python itself in its own standard libraries for many things that we recognize are going to be performance sensitive, we already create modules in C. There's an async IO module that is in C. That's the default and that's what everybody's actually getting. There is a pure Python version that for example, PyPI uses, because again, they are JITting everything and they're actually faster just running the Python version than running our accelerated C module that is also C Python specific. But C Python doesn't do that.

With C Python, you're going to have plenty of modules that implement math in C that implement JSON parsing in C, other stuff in C. Now, not only are those things not observing JITs, I don't know, gains, but also, they are now boundary where your speed up needs to end, which is very frustrating for the JIT team, because when you are doing all of that, what they said, like this unboxing to types that are specific to the machine, and then you can build machine specific code to just utilize those machine types, at some point when you're calling a C function, that function expects PyObject star as an argument, and you have to stop all this optimized code, repack your data back into an abstract PyObject, pass it to the C function, wait until it's done. When it's done, it's going to return you another PyObject star and you need to unpack it again and do your optimized work. That's a big limitation on what the JIT can do, but it is realistic to benchmark against what we have right now.

The JIT team doesn't pretend that the C extensions for the standard library don't exist. Those are still used, and that it does influence the benchmark. They're incredibly smart people. They might find a way to circumvent that issue. It will be incredible. But yeah, it's there. And that's the reason why everybody expected that by now with all this investment, we should be running 10 times faster, shouldn't we, right? Now, it's an extremely tricky, complex problem, and then now, also with the connection of free threading that we just got, we are in unprecedented territory.

It turns out, there is no other language on Earth with all the constraints that we have that is attempting a just-in-time compiler. We are in a pretty unique position. We are literally writing the papers right now on whether that's going to work out or not.

Sean Falconer: Very fascinating stuff, though, and a hard problem to solve.

?L: Agreed.

Sean Falconer: 3.15 also adds frozendict and proper sentinel type. I feel like those are probably patterns that people have probably hand rolled forever. I guess, why bring them into the languages of these official things?

?L: Yeah. Well, Python is so big that you can now find groups of people developing Python successfully with feature sets that almost don't overlap. You're going to have people that are fully into async IO. I'm one of those. That's my strong preference, even though every now and again, you just cannot do that, or you're interacting with legacy code that just cannot be converted to async IO, well, then you're in the blocking land. You're going to have people who just lost threads always, because even with the global triple lock, if you had C extensions, they could release the lock if they did something native. You have a lot of code that is using tens or hundreds of threads successfully. There's plenty of that on Meta.

You have people essentially using Python as an orchestrator for other C code, where they don't really do much there. Have scientists that use NumPy, which is this, essentially, vector library, where you read code and it's not behaving exactly like the rest of Python. You're not writing your typical loops and see stuff happen element by element. You're writing your operators and actions in a vector way. You need to learn that what you're reading is different from what you would be expecting if you were just a simple Python programmer after finishing the first Python tutorial.

There's so many groups that develop in Python and they have features that they like, features that they don't like. One of those groups identified that an excellent way to make Python's correct is to keep as much as possible immutable. Immutability has a price in performance, so if you don't do it smartly like it's going to hurt you, to the extent where sometimes it's just unusable. But if you do it in a smart way, you're still going to be plenty performant, but correctness is much easier with immutability.

There were multiple attempts, like two half, like a frozen dictionary module, or built-in in Python, because we already have equivalents for, I guess, list, which is tuple, a little bit annoying, because that tuple was supposed to just be a record, like heterogeneous record of data, like a structure. But people do use it as the immutable list if they need it, and you have frozen sets as well. You could wrap a dictionary over a mapping proxy type, so that it will be immutable. But that was annoying you had to import it from types, and had so much cases that just made it not a real type.

There were approaches to how we can solve this. Victor Stinner who is a PEP, now actually got accepted and implemented, had an idea to do this some 15 years ago, if I'm remembering correctly. That was rejected at the time. Then, Yury Selivanov also had an idea to create an immutable map object which would be a mapping, moving your dictionary exactly, it would utilize what we already have for context variables, so that would allow making very cheap modifications to immutable mappings.

What you need to understand is immutable, these structures, they are immutable, means you cannot change the dictionary. But, of course, that doesn't mean that your data is going to be forever frozen. Sometimes you do need to change it somehow. So, how do you do it? Well, you create a new object and throw the other one away. With naive approach, that always needs rewriting everything. So, creating an entirely new dictionary and rewriting all the keys and putting values in a new object and then disposing of the old one. This is pretty wasteful.

Yury Selivanov's idea was to use HAEMT, which is an optimized version that essentially, long story short, I'm oversimplifying, but creates only a diff of this is the previous version of the mapping and now it has this one changed key with this new value. The changes can be extremely fast and smaller in memory, but that was a big departure of what people expect from a dictionary. That wasn't ever rejected, but wasn't also accepted. That lingered for a long while. But people wished for a frozen dictionary to be there in the language.

Finally, we do have one, which I'm happy about, because not only is it now a standard type that answers the question, oh, if you put a mapping type in your typing annotations, what do you mean? What exactly is that? Frozendict is now a perfect example of this, and it can be used in a lot of cases where you would want to use a dictionary before, but you couldn't, which is a hashable place for a dictionary key, or somewhere else in some cache and so and so. Great that we have this.

The sentinel object is similar in the sense that it was essentially inspired by Python typing. It's one of those things where you could use any type for a sentinel object, but it would always be hacky and module specific. People reimplemented those sentinels their entire lives and it's easy to get the edge cases wrong there. Now having a specification of a built-in, fantastic, both for typing and for just usability perspective when somebody now has this issue, there's an obvious solution for it, which the Zen of Python always argued we should have.

Sean Falconer: Yeah. When I was at Google, I worked on this project, where we had to port some code from Java library to C++, and no one on the team had any C++ experience but me, so I had raised my hand to do this to work. But I hadn't programmed C++ in a decade. Then, when I did it, I got it working, everything like that. But when I submitted it for review, we had to go inside the team to review it to an actual C++ expert, and then I got essentially crucified on the PR, because I was writing C++, the language was a decade ago compared to where what it was in a more modern sense.

I'm wondering in Python, where you are right now with 3.15, if someone was last seriously coding in Python in 3.9 or something, what is the thing that would be most jarring to them between those versions?

?L: Interesting. Well, so if we're talking a decade ago, that would be what? Like 2016. That would be around 3.5 time, maybe still 3.4. 3.4, 3.5. That was a long time ago. 3.5 was when async await were introduced to the language. I believe, if somebody was writing Python at the time, they were not immediately writing async await on the day of release. They would be surprised by that that this now exists. Depending on whether they landed on a team that is async IOfers or not, they could have an easy or hard time with that.

Obviously, the adoption of type annotations was also not immediate. Compared to even 3.9, but especially 3.5, well, this is still an issue that some people treat pretty personally that, well, they wanted to write Python just to not annotate all of their arguments with types that are so obvious to them. I disagree personally, but it's very subjective in that sense. That would be a thing that they would notice.

Everything else, honestly, since Python R3.2, let's say, has been relatively stable. There are changes. You could find numerous changes and for example even now in 3.15, that UTF8 mode, now the default. You would find details of it different, but the language in general would be largely recognizable. There would be relatively little things, where you would write code and people would tell you, "Oh, no. That's not how we do things anymore. You're doing it entirely invalid." It was the story of like, oh, if C++ exceptions, for example, the first fascination then, oh, this is dangerous, actually. Let's not use them at all, and so on and so on.

I don't think of any of those. If you encountered now match case statements, or even just tiny things like assignment expressions, you might raise an eyebrow if you saw exception groups being used somewhere, except star. You would be like, "Why is a star there?" But not fundamentally different programming, not unrecognizable patterns. The introduction of, oh, you have all the pointers, shirt pointer, all of that, we didn't introduce much in terms of fundamentals that changed how people program, I don't think.

If you were very fluent in 3.5, probably the largest thing that took over the world that you would know this is pretty benign, actually. That would be probably the F-string, where you would still remember formatting strings with dot format method, or the percentage operator. Now you would see like, oh, F-string. What is that? Especially T-string, that would be a mystery to you. But probably if you saw that, it was like, "Oh, that's amazing. I love this." Largely uncontroversial, I believe. Yeah, I might be wrong. Tell me if I'm missing some particular, I don't know, pet peeve of yours, but yeah. It seems to me like we didn't actually have any 180 turn since the python 3 transition.

Sean Falconer: What about looking ahead 3.16? Is there anything there that's on your radar?

?L: There is a little bit of change related to free threading. With this newly found power of now threads actually do the threading and can utilize multiple cores and be truly parallel, with this newfound power, you have a little bit more responsibility on how you are actually exercising those threads. Yeah, that's going to bite some people. I guess, most people are pretty thread skeptical in the python world, so it's not going to break the world, since they were already taking care of not doing too much in parallel anyway with one interpreter, but if you do want that, that's a new thing that you need to think about that you mostly didn't have to before.

It wasn't that your programs were correct. They were still as buggy as they will be now, only Python wasn't really exercising the incorrectness to the extent that it will be exercising it right now, if ever free threading flips to be the default.

Sean Falconer: Well, fantastic. I think this is another, certainly a great conversation for me. We'll have to have you back for a fourth time at some point. But, I guess, as we wrap up, is there anything else you'd like to share?

?L: Yeah. We talked about the incremental GC reversal. We talked about the debate and about how the JIT process needs to be, now formalizing whatever. I just wanted to point out that this open nature in which this programming language is developed and this democratic nature of it where there's no single corporation owning the development of the language, as it is the case essentially everywhere else, because even with JavaScript and with C++, there's a consortium of the largest players and they're essentially deciding for you. Python is different. It is extremely open, which is a double-edged sword, because at the same time, you don't have big tech backing that will ensure that you're going to have enough resources to develop for the future ahead of us.

The future ahead of us is a little scary, because models can now find security vulnerabilities at unprecedented rate. The amount of contributions that we're getting is higher than ever and so on and so on. The final message I wanted to put on your podcast is if you, the listener, or your organization can support the development of Python in any way, including sponsoring the Python Software Foundation, please do so. It means a lot. It's really used to make the world a better place, which is hard to say unambiguously about almost anything right now. So, just think about it as a possibility for you to have positive influence on the world.

Sean Falconer: Awesome. Well, I think that's a great message to leave it on. Thanks again for being here and cheers.

?L: Yeah, cheers.
