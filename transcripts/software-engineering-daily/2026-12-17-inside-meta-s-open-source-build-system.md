---
{
  "id": "03bca862dfe7f9f6",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Inside Meta’s Open-Source Build System",
  "date": "2026-12-17",
  "published": "2026-12-17T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/inside-metas-open-source-build-system/",
  "audio": "https://media.transistor.fm/28d7c44b/7a20e98e.mp3",
  "duration": 3189,
  "description": "Modern software rarely uses a single programming language. A real project might stitch together Rust, C++, Python, and more, and each language arrives with its own build tool that knows nothing about the others. Once a codebase grows large enough, getting all of those pieces to compile together quickly and reliably becomes a challenge. Buck2 is Meta’s open-source polyglot build system, and it pairs a fast core written in Rust with build rules written in Starlark, which is a deterministic dialect of Python. Its defining idea is a clean separation between that core engine, which handles the dependency graph, caching, and remote execution, and the language-specific rules that sit on top. That split is what lets the core maintain speed while new languages are added and composed together. Neil Mitchell is a programmer at Meta , where he develops Buck2. In this episode, Neil joins Kevin Ball to talk about Buck2’s core architecture of a Rust engine paired with Starlark rules, how it models builds as fine-grained target and action graphs for fast incremental rebuilds, how remote execution and near-total caching make huge parallel builds possible, and the practical question of how users should decide if Buck2 is a good fit for their project. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Inside Meta’s Open-Source Build System appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/11/SED1981-Meta-Buck.txt",
  "words": 9350,
  "slug": "2026-12-17-inside-meta-s-open-source-build-system",
  "summary": "This episode of Software Engineering Daily features Neil Mitchell, a programmer at Meta who works on Buck2, speaking with Kevin Ball about Meta’s open-source polyglot build system. They discuss Buck2’s Rust core and Starlark rule layer, its target and action graphs, remote execution and caching, and when teams outside Meta should consider adopting it.",
  "takeaways": [
    "Buck2 keeps a Rust core for dependency graphs, caching, and remote execution separate from language-specific rules written in Starlark, which Neil Mitchell says lets the core stay fast while new languages compose together.",
    "Buck2 models the target graph and action graph on the same underlying dynamic graph, so changing a target can invalidate only the affected actions instead of rebuilding a separate action graph from scratch.",
    "Buck2 uses early cut-off optimization: when a changed BUILD file is re-evaluated in Starlark and produces the same targets, the rebuild is truncated so downstream actions are not invalidated.",
    "Buck2 tracks reverse dependencies and uses Watchman or inotify to invalidate changed files upward through the graph rather than polling an entire large monorepo.",
    "For remote execution and caching, Buck2 hashes file trees and command lines as Merkle trees, asks the server whether it already has a hash before uploading, keeps hashes as it builds, and defers downloading outputs until final artifacts are actually needed.",
    "Neil Mitchell advises most teams not to start a new project on Buck2 or Bazel; use Cargo, uv, or similar unless polyglot scale and slow builds justify the setup cost, and check language-rule support before adopting.",
    "Adding a basic compile-and-link rule for a new language can take a few hundred lines of Starlark, but full support including third-party dependencies, FFI, and version resolution can take thousands of lines.",
    "Buck2’s BXL lets teams combine queries, builds, and tests in one Starlark unit, which Neil Mitchell says became the standard path for IDE integrations because it avoids uncacheable chains of separate Buck command-line calls."
  ],
  "topics": [
    "build systems",
    "open source",
    "developer tools",
    "infrastructure",
    "remote execution"
  ],
  "guests": [
    "Neil Mitchell"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Inside Meta’s Open-Source Build System

**Software Engineering Daily** · 2026-12-17 · 53 min · [Original episode](https://softwareengineeringdaily.com/podcasts/inside-metas-open-source-build-system/)

## Summary

This episode of Software Engineering Daily features Neil Mitchell, a programmer at Meta who works on Buck2, speaking with Kevin Ball about Meta’s open-source polyglot build system. They discuss Buck2’s Rust core and Starlark rule layer, its target and action graphs, remote execution and caching, and when teams outside Meta should consider adopting it.

## Takeaways

- Buck2 keeps a Rust core for dependency graphs, caching, and remote execution separate from language-specific rules written in Starlark, which Neil Mitchell says lets the core stay fast while new languages compose together.
- Buck2 models the target graph and action graph on the same underlying dynamic graph, so changing a target can invalidate only the affected actions instead of rebuilding a separate action graph from scratch.
- Buck2 uses early cut-off optimization: when a changed BUILD file is re-evaluated in Starlark and produces the same targets, the rebuild is truncated so downstream actions are not invalidated.
- Buck2 tracks reverse dependencies and uses Watchman or inotify to invalidate changed files upward through the graph rather than polling an entire large monorepo.
- For remote execution and caching, Buck2 hashes file trees and command lines as Merkle trees, asks the server whether it already has a hash before uploading, keeps hashes as it builds, and defers downloading outputs until final artifacts are actually needed.
- Neil Mitchell advises most teams not to start a new project on Buck2 or Bazel; use Cargo, uv, or similar unless polyglot scale and slow builds justify the setup cost, and check language-rule support before adopting.
- Adding a basic compile-and-link rule for a new language can take a few hundred lines of Starlark, but full support including third-party dependencies, FFI, and version resolution can take thousands of lines.
- Buck2’s BXL lets teams combine queries, builds, and tests in one Starlark unit, which Neil Mitchell says became the standard path for IDE integrations because it avoids uncacheable chains of separate Buck command-line calls.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: Modern software rarely uses a single programming language. A real project might stitch together Rust, C++, Python, and more, and each language arrives with its own build tool that knows nothing about the others. Once a code base grows large enough, getting all those pieces to compile together quickly and reliably becomes a challenge.

Buck2 is Meta's open-source polyglot build system, and it pairs a fast core written in Rust with build rules written in Starlark, which is a deterministic dialect of Python. Its defining idea is a clean separation between that core engine, which handles the dependency graph, caching, and remote execution, and the language-specific rules that sit on top. That split is what lets the core maintain speed while new languages are added and composed together.

Neil Mitchell is a programmer at Meta, where he develops Buck2. In this episode, Neil joins Kevin Ball to talk about Buck2's core architecture of a Rust engine paired with Starlark rules, how it models builds as fine-grain target and action graphs for fast incremental rebuilds, how remote execution and near-total caching make huge parallel builds possible, and the practical question of how users should decide if Buck2 is a good fit for their project.

Kevin Ball, or KBall, is the Vice President of Engineering at Mento and an independent coach for engineers and engineering leaders. He co-founded and served as CTO for two companies, founded the San Diego JavaScript Meetup, and organizes the AI in Action discussion group through Latent Space. Check out the show notes to follow KBall on Twitter or LinkedIn, or visit his website, kball.llc.

Kevin Ball: Neil, welcome to the show.

Neil Mitchell: Thanks for having me.

Kevin Ball: Yeah, I'm excited to get to talk about something that's not AI for once. Let's dive in. First, let's start with you. So can you give a little bit about your background and how you came to work on Buck2?

Neil Mitchell: Thanks, yeah. I did a PhD in Functional Programming Haskell, where I kind of started to walk the academic route. Then when I went into industry, I joined a bank. And one of our problems was builds. So I ended up writing a build system and then publishing a paper on it. And then this led to publishing a few more papers on builds. And then eventually Facebook, now Meta, was looking to redo their builds and try and - they had Buck1 and they were looking towards a new generation of it. And since I was publishing papers on builds, they were interested to see what I could do to help them.

Kevin Ball: Builds are kind of this interesting niche that a lot of us take for granted. I remember actually in my first job, we had a dedicated build engineer for what we were doing. And then since then, it's been mostly, "Oh, I use an open source system, or I'm using a scripting language. I don't need a build system at all," or what have you. Let's talk a little bit about Buck2 as a build system. What is it? What makes it unique? What led to needing to do yet another build system?

Neil Mitchell: The thing that makes Buck2 unique or puts it in a class alongside things like Bazel and Pants is it's a poly language build system. So if you're building Rust, you can turn to Cargo. If you're building Python, you can turn to pip or uv. If you're trying to have your Rust binary called your C++, which depends on some Python, which has some Lua in there, which was generated from a shell script from JSON, there's not really one system that can put all these together until you go to the build systems like Buck2, Bazel, that kind of thing, where it tends to be you can have rules for various languages and then compose them together so you can kind of do these crazy complicated things often without even being aware because each piece composes together. So you don't have to care about it.

Kevin Ball: That makes sense. And what was the instigation for building Buck2 rather than using something like Bazel?

Neil Mitchell: We initially had Buck1, unsurprisingly. And so Buck1 was created when Facebook was just transitioning to Android apps. So it was very heavily optimized for Java. And then as time went on, it worked very well, created by a guy called Michael Bolin and open-sourced. It started to get a little bit of traction, added support for other languages, C++, Python, pretty much every language under the sun by the end of it.

And as time went by, the ability to kind of evolve Buck1 to be better than it was kind of gradually diminished. And a large part of that was in Buck1, if you think of a build system, there's the core of the build system. So dependency graph, downloading from caches, uploading to caches, invalidation, those kind of properties. And then there's the pieces that talk about the language specific thing. For C++, this is what compiling is. This is what linking is. This is how you put the things together.

In Buck 1, there was some split, but not a very clean split. Which meant that whenever you wanted to improve the core, say to try a new cash policy, to upload more things, to download things later on, the rules tend to have baked in a lot of that information in ways that was very hard to change. Plus, the rules tended to have done a lot of things that were bad ideas. Because often to write the rules, you needed a strong knowledge of the Buck core and a strong knowledge of the programming language you were implementing for. And it tends to be that you have experts in, say, Haskell or Buck core, but very few experts in both.

For example, the Haskell rules ended up with exponential time in the depth of the dependency. So it was really, once you kind of put yourself in this octopus where everything touches everything, it was very hard to evolve Buck1. And therefore, the only thing is to kind of give up, take the lessons and build Buck2, solving the problems in a kind of more durable way.

Kevin Ball: Yeah, that makes sense. Because of that evolutionary path, everything got coupled together in kind of a messy way.

Neil Mitchell: Indeed. Yes. I mean, I think by the end, the C++ build rules were 300,000 lines of Java, and no one really understood what they were doing anymore.

Kevin Ball: Goodness. Okay, so let's talk about Buck2. Can you lay out for me the core architecture and what are those pieces that you've set up that are decoupled from each other?

Neil Mitchell: I mean, I guess the first thing is we have the program language for the rules is Starlark, which is a dialect of Python that is deterministic and pure. And then you have the core of it, which is in Rust. So the idea is the core does things like a dependency graph, cache upload, cache download, command line interfaces, various properties. And the rules then have a very, very thin API of what they can do with the idea that everything a rule can express ends up having correct dependency tracking, correct invariance. The rule is limited to only doing things that would be sensible for a rule to do while at the same time being powerful enough to do everything that the fairly large family of languages want to do.

Within the core, we're kind of always putting new things into the core. And sometimes these are new innovations like deferred materialization, where we kind of push downloading from the cache until much later in the process or skip it entirely. And then there are innovations where we will add new APIs. For example, transitive sets. So special data structures to capture the idea of if I need the transitive closure of my dependencies, we'll push them into the core and then expose them to the rules. So the rules can then make use of these new features.

Kevin Ball: So let's dive into some of those concepts in the core a little bit. One of the things that stood out to me when I was researching getting ready for this was how many different types of graphs you are utilizing in different ways. So can we kind of like dive into what is that? For someone who's never designed build system, what are all the things that you're mapping? The obvious one is dependencies, but there's a bunch of other stuff going on here.

Neil Mitchell: The two most interesting types of graph are the target graph and the action graph. So if you think about a - you're describing a C++ binary, it might depend on two C++ libraries, each of which have two files in it. So you can imagine - and in something like Buck, you would describe those pretty much in that way. I have a C++ library, it has these two files on it. I have a C++ binary, it depends on these two libraries. The way you would map that into the target graph is very direct. Binary, two dependencies on libraries, dependency on the files.

But actually, when you come to compile it in C++, you can essentially compile all the files in parallel and then link it. So the action graph is related to the target graph, but it can express new forms of parallelism or incrementality. For example, you don't need to wait for everything in a library to compile before you start compiling the other library. You could do them all in parallel. If one of the actions changes, you don't have to rebuild the library. You can just rebuild that one action and then directly relink it. And that's where you can have an action graph that is more fine-grained, more incremental, more parallel, and also kind of omits dependencies that weren't needed from the target graph.

If you look at something like Buck1, it also had action and target graphs, but they were completely different graphs. So Buck1 would go through, build a graph, and then from that static graph, it would build another static graph and then follow the execution paths on that graph. If anything in the first graph changed, what it would do is essentially just throw away the entire second graph and rebuild it from scratch and then re-execute the second graph.

With Buck2, we actually - the idea of an action graph and a target graph, and they're very clearly there in the source code, you can see them, they are all backed by the same underlying dynamic graph, which is powerful enough to express both of them and the dependencies between them. When you now change your single graph in your target node, the right graphs in the action node can be updated because they just depend on the target node. So you've got much more fine-grained invalidation.

Kevin Ball: Interesting. So conceptually, you have these two different types of graphs expressed in one. And the dependencies, you're not just doing the code dependencies, you're saying, okay, this is the build dependency from target to action. These targets change, therefore these actions need to change.

Neil Mitchell: Yes. And in fact, you can go one step further. So in the Starlark, there will be a Buck file that has a bunch of Python, which might define many targets in it. And in fact, all those targets depend on that file. So literally when the file changes, we can then invalidate the targets, which can then invalidate the actions. And it all just kind of flows through automatically.

Kevin Ball: It reminds me of - I spent a bunch of time in the front end world, and there's been this gradual trend towards how do you get fine grained signals essentially? So you only update the things necessary for each data piece. Other than the kind of this graphical data structure, what's needed to make all that happen? Do you have some sort of watcher going on? What does that look like?

Neil Mitchell: Build systems are a very nice cool data structure in the heart of it and then a few million lines of engineering around the edge of it. Yeah, so when something changes, we have - you can either do polling where it basically scans your file list. But when you're going to say a large monorepo like Facebook has with a huge number of files, that's just infeasibly slow. We have a thing called Watchman, which can basically hook into the kernel and tell you which files have changed.

Given the graph structure I mentioned, we store the reverse dependencies. So if you think of a graph, usually you imagine it with each node says what it depends on. You can also imagine the links going the other way. So each node -

Kevin Ball: Right, the inversion of that, right.

Neil Mitchell: Yeah, the reverse dependencies. And those are really useful because now when the files change, you know what the reverse dependencies of those files are. So you invalidate those nodes. And then you just work up the graph, making the nodes that you care about clean.

One of the important points to do is to not invalidate something that doesn't change. So for example, if I've got my file listing out my targets, and I add a comment on the first line, you don't want to invalidate all the commands and rerun all the linkers and everything. So you go, "Ah, my target, my file has changed, so I better re-evaluate it with Starlark," which I do. And I produce a set of targets. Ah, but this set of targets is equal to what it was before. So I can do what's called early cut-off optimization and essentially truncate the graph rebuild so I don't have to rebuild anything else.

Kevin Ball: A lot of this reminds me of like compilers and that sort of concept, which makes sense. They're both involved with building something. Is there an intermediate representation going on or is it all just the graph? What is it that that file of targets just got compiled to?

Neil Mitchell: We have a library called DICE. And the idea of DICE is it is essentially Rust functions which depend on Rust data. And for some of them, there is also a representation so that we can do some more caching. So for certain things like gap files, which is for C++, you can say, what are the headers you use? For some of those, we have an on-disk representation as well to do better truncation when kind of doing a cold rebuild. But for most, it just sits there in memory and it gets kind of just raw Rust data structures in memory.

Kevin Ball: Got it. Okay. So then now you have this graph, you've identified, here's the things that need to happen. What is the process for getting those artifacts actually built and linked in all those different pieces? Do you have an orchestrator as a part of this as well?

Neil Mitchell: To a very first approximation, you just find the node you want at the end and say, "Give it to me." And to evaluate a node, you follow whatever instructions it has. Typically, it'll say, "Give me my dependencies," give me the compiled object files, and then do something. And then do something, which will typically be a command line like link. So typically, you just pull on the first node, which causes it to pull on all the next nodes. And actually, because of the way DICE is set up, the read the file from disk with like the targets in, evaluate that, read the source files, compile them, all of these are just nodes that you pull out. And it just kind of magically happens.

There are a bunch of orchestrators along the way. For example, one of the key things we have in Buck2, which we've really struggled to add to Buck1, is remote execution. So if you have a command line and a series of inputs, you could essentially send all your inputs to a remote server and the command line, run it, and get back the output. That's really key, because firstly, you can now compile 10,000 C++ files in parallel, and we kind of regularly would. That's not uncommon. But also, it's hermetic.

If you happen to send the same command line and inputs, and your colleague has already compiled it, you'll just get that back, their copy of it. But because it was run on remote execution, you know they didn't do any shenanigans. You know it's really a hermetic version of it. And you can all share. We would typically see cache rates in excess of 99%. If you see 95%, something's probably gone wrong. We're very heavily reliant on caching.

Kevin Ball: This is fascinating. So a couple of questions that I want to dive into on this. So first off, you've mentioned the parallelization. So when you're pulling those threads of the nodes, conceptually, you're ending up doing kind of a lazy evaluation of some sort, right? You're accumulating the set of work that needs to be done and then distributing it?

Neil Mitchell: Yes. Within the DICE framework, there's a way to say do it in parallel. And typically, that's where the branching happens. Because usually, the command line for a linker will have like four object files on it and those object files are essentially dependencies. So we'll go say, "Go get me those four dependencies." And I've got one command line, I might as well get them in parallel. That tends to be where you get the fan out. And yeah, you wander down the graph. But yeah, it's a very weird kind of conceptual model because you've got this kind of node at the top, which is like a thump, like a lazy evaluation. And then you end up kind of forcing it down to do the kind of give me the dependencies. And then as it kind of bubbles up on the way out, it spits out the results that you want.

Kevin Ball: So I'm imagining it's this tree or a graph coming down and you're kind of going by layer, and each layer is then fanning out as a set of things. How balanced do your trees tend to end up? Does it cause any problems if they're imbalanced? And this one finishes quickly and that one's got 10,000 files to go or whatever?

Neil Mitchell: We tend to explore all branches in parallel. And then there's an executor framework where essentially it tries to do the right thing first. If you're going to remote execution, it basically sends everything in parallel at once. If you're going to local execution, typically it will try and encourage the most likely things to go first in the queue to try and balance the tree a little bit more. But that's very much hit and miss.

Often, there will be a piece that is much longer. And in build systems, we'd usually call that the critical path. And typically for a build system, because you've got a lot of parallelism, if you want to optimize your build speed, you optimize that critical path. What is the longest path? Can I kind of reparent some of these nodes? And we also look into the rules. Can we rewrite the rules to essentially hoist things up to a higher level so that they can be depended on later in the process, and thus we can get higher incrementality and a shorter critical path.

Kevin Ball: I'm going to just kind of wander down that because it interests me. So when you're doing that, is that entirely composed with or something that you can do entirely within the build system itself? Or are you ending up having to refactor the code to split out these different pieces in order to shrink that critical path?

Neil Mitchell: Depends. For example, for C++, you could do - I build my C++ files, and then I link them into a library like a .so. And then for the dependencies, I link those into SOs and all the way up. And then the critical path tends to be the depth of your dependency tree. Or you can say, well, I'll compile everything and then link it at the end. And now, no matter how deep your C++ dependency tree is, you only have two steps, compile and link.

For things like, say, Rust, Haskell, other languages, that's not feasible. You have to follow the create package dependency structure that it provides. For those kinds of languages, you probably can do things by refactoring. It's like we do as much as we can with the rules, sometimes being creative. But ultimately, there's often a human in the loop. I mean, for example, C++, if you've got a really big C++ file that takes five minutes to compile and all the others are two seconds, you're probably going to get some advantage by splitting that C++ file into two.

Kevin Ball: So that then leads me to this question around what analytics do you expose, right? So you're doing all of this work. You've got these things. And as you highlight, being able to optimize that critical path is going to be key to your performance here. How do you expose that to the human in the loop needing to do something?

Neil Mitchell: So at the moment, we mostly use offline analytics on the basis that there are typically - as you said, there's often the build engineer. So they're very interested. But to most engineers, if you tell them the slow bit of the build, there's probably not much they can do about it.

We've experimented with things where when you introduce a dependency that kind of adds significantly to the critical path, we try and highlight it in a diff. This used to take three - have this depth critical path. Now it has this much depth critical path. And we've also got kind of aggregate data collection. What is the critical path of most of the builds? What are the files that often come up? What are the rules that often come up? And then the build experts will go along and see what could we do to try and make this better?

Honestly, piling through the data has been pretty hard because there tend to be trade-offs. So if you want to split up this C++ file, it's rarely as simple, I'll draw a line in the middle. You really want to draw a semantically meaningful line and follow best practices for the thing. And again, it's like you've got build experts and system experts, and they tend not to be the same person. So trying to figure out how we can provide the right information to the system experts has been pretty challenging. But we've had some success.

Kevin Ball: I'm going to come back to a different area. So we've talked a little bit about how you have a set of core functionality. It's all written in Rust. That's where your core analysis and things like that are happening. And then you have this Starlark rule layer that looks like a variant - Starlark is a variant of Python. But for those of us who have not lived in build land forever, or in my case, for years, what is that rule layer Starlark end up looking like? What is the DSL you end up exposing for these builds? Is it like essentially a make file or like what does that look like?

Neil Mitchell: There's the Starlark you write as a user, which will say things like C++ library, I'm going to call it hello, and it's going to have these three files in it. And then there's the person who writes the rule of what C++ library means. For that person, generally you define the attributes that C++ library has. So it'll have a list of dependencies that are of type dependency. It will have, say, a list of extra flags that are a list of strings. It will have a link style, which might be shared or static. So the properties you need. And then you write a big function called C++ library that takes all those attributes. And it's responsible for producing providers.

So this is an idea we used from Bazel where it was particularly effective. So the idea is C++ library produces providers. There are some providers that are known by the system, such as build info that says, this is a thing that if the user types Buck build this target, they would like to exist on their system. So this is kind of like the terminal node for the build.

There is test info, which is if the user types buck test this target, they would like these tests to be run. And then there can be other providers like there's a C++ library info, which is essentially if I'm a C++ library, this is the information that someone who knows how to consume a C++ library would want.

For example, in C++ library, it'll say these are the object files. And these are the flags that should go with them. And typically, the job of the C++ library function is to go from the attributes to the providers. And the biggest hammer you have in the toolbox to do that is command, which is run a command line. And a lot of the things that you'll get in are artifacts or providers. And the providers often include artifacts. An artifact, you can think of it like a file that doesn't yet exist. So you can put your artifact in your command line and that's saying, when you run this command line, make sure the artifact exists before you run the command line and put its file name just here.

So often it's like data mangling and a little bit of command line construction, and then data construction to fire it on up the tree. And the nice thing is if you have link info, that's essentially something that can be combined, used by the system linker. So think object files. So if you have Rust files, OCaml files and C++ files, and they all have rules that produce a link info, then something like a C++ library can just slam them all together and link them together. So you don't have to do anything special.

For example, when we introduced OCaml rules, it was pretty much automatic that we didn't have to change the Rust or the C++ rules, but the OCaml just flowed into the whole pipeline and we could do crazy dependencies in both directions, and it all just worked magically.

Kevin Ball: So just so that I understand a little bit more, you have these definitions, they're producing these provider objects. And it sounds like the object has some combination of like, here's a CLI command that has been munged. Here's the set of data or things that need to feed into that command. You need to do it. Maybe actually, can we come back to what is that provider data structure? What are the pieces of that? What parts are structured versus what looks like text to the system?

Neil Mitchell: For a command line, you put in the artifacts, but you will also use an output artifact to say, "I would like it to go here." For example, if you're doing a C++ link, you would create an output artifact, which was .so, and you would also put that on the command line. So now, that command line really just ties all the artifacts together. So the output provider would typically just have the artifact that was the output of that command line.

There is some text and some lists of strings for flags that need to go up to the link, I am shared, I am x86, whatever. Some properties, but a lot of it is artifacts flowing up. That's the actual structure of that. The providers can be defined by the rules themselves. So we've got a Haskell library provider, an OCaml library provider, and then the link info provider is kind of because the system linker does a lot of things to a lot of things.

How those are structured? Often, they get a lot more complicated than you would like. For example, one of the problems with large binaries is the linker takes a very long time. The alternative is to put them into like a thousand .so files, and then the runtime linker takes a very long time. So you get those two trade-offs.

So one of the things we often use is link groups where we'll say, "Okay, we've got 10,000 object files. Let's split them into 100 SO files, each of which contains 100 object files." So what we'll often do is propagate that information up and then make that decision at the binary, which of these object files should go together, which means you tend to need a lot more information than just a fairly simple mechanical shove this in a command line. But you need enough structure to know which ones can be combined, can't be combined, must be combined in every one for something like jmalloc. It gets complicated, but the whole point is that's outside the core, so we can innovate there.

And one of the things we found is when we moved to - Buck1 had very complicated C++ rules that were somewhat powerful, but not phenomenal. When we moved to Buck2, we were thinking, yay, we're going to really simplify the C++ rules. And it took about a month before people realized we can now do phenomenal optimizations that we just were too complicated for humans to understand previously. C++ referrals quickly got to the same level of complexity, but now doing a whole lot more power than they were before.

Kevin Ball: Yeah, yeah. We have sort of this complexity threshold that our brains can handle. And as we get more powerful tools, we do more powerful things to keep us - it always feels complex.

Neil Mitchell: Yep, yep. That was very much our experience.

Kevin Ball: One other question around this. So I'm thinking of Starlink is how you are defining what it means to build and compile a new language, if I want to add a new language. But you've mentioned it's often referencing external tools, system linker, cargo in the case of Rust, things like that. Is that sort of dependency on tools that need to be installed for this to work a part of the Buck2 system? Or is that external? Or how do you manage - if I'm adding a new language and it has a new set of installable dependencies that need to be there in order to build this, what does that look like?

Neil Mitchell: Excellent question. So there are many ways to do it. And Buck2 doesn't really mandate. Using the primitives in Starlark, you're able to build whatever experience you want. We've got a few default packaged with Buck2. So some people will use like a shared drive that just has all of their compilers and everything on it. And then you can define a buck file that essentially says, "I am the C++ tool chain. This is where you would find my linker. This is where you would find my archiver. This is where you would find the assembler."

So there is a standard C++ tool chain we ship, which is just defined in Starlark and works with our C++. So you could fill that out off the GVFS or some other shared drive. You could fill it out off a Docker image if you wanted. That's fairly popular. You can also use things like a hermetic build image. We have rules which will download the C++ compiler that ships with Zig is actually hermetic on the internet and can just be downloaded and used directly. So we have a C++ toolchain rule that will go off to the Zig website, download the compiler, and then use that so you don't have to have anything pre-installed and it's all managed by your dependencies. Lots of ways. I wouldn't say any is better than the other. Actually, a Docker image is probably the simplest and what most people opt for.

Kevin Ball: Got it. You're mentioning the shared drive kind of leads me down another direction. So you talked earlier about how to manage performance you have a bunch of tricks, and some of those tricks include parallelization, some of them include reusing caching, things that your co-worker has built, things like that. How do you manage that sort of distributed system? Is this all a file cache on a shared drive or is there some sort of database or data structure? How are you thinking about hashing? What does that all look like?

Neil Mitchell: We just copied what Bazel did, because Bazel defined an API called remote execution. And there are several companies, BuildBuddy, Buildbarn, that have various versions of this implemented that you can go and reuse. So we followed their API as closely as possible to get that reuse.

It's pretty simple. Given a - you hash all the files, then you hash all the directories as a Merkle tree. So you hash the hashes of the files in a data structure. And then you give essentially that whole file tree which can be represented as one hash, plus the command line, which can also be represented as one hash. And you get back one hash, which is the output directory represented as a Merkle tree over the directories. You have that, given these two hashes, I get this hash. Plus, here is a blob store. So given a hash, how can I get the bytes that back it? Some of which will be a directory descriptor, some of which will be a file descriptor. Recursively, you just send up those files, get them down.

We do a lot of work to make sure that's sympathetic with the build system. For example, actually hashing the files would be very expensive given the number of files we have. So we have a file system integrated into our source control that can give us the hash of any file without us actually reading the bytes behind the file. And it's a lazy file system, so it might not have even materialized the bytes for the file on the disk for this machine.

And then in the build system, because we knew we were writing it for exactly this remote execution protocol, as we are building dependencies and building these artifacts and these directories, we will keep their hashes as we're going. So that when we actually need to send something, we can check very quickly.

Also, we do various things like before we send up a hash and its payload, we will ask the server, "Do you have the hash?" Because usually with a 99 % cache hit rate, the answer is basically always yes. And then we can avoid sending the bytes or even knowing what the bytes are. And usually, we'll get a cache hit on the output and then we funnel those output bytes through the system without downloading them on the basis we might never actually need them. Those output bytes might be the input bytes for another command line, probably will be. So we never need to actually put those output bytes on our system at all.

So we can walk through the whole world just with these magic hashes. It's only really at the end we go, "Okay, well, you built the XE. You probably really would like the XE and it's runtime dependencies like SOs or whatever." We'll download those at the very end for you.

Kevin Ball: Taking this in a little bit of a different direction, you've just described a whole bunch of things that you've built that are infrastructure. This is clearly optimized for a large company like Meta that's doing these huge builds. What does the outside of Meta story look like? Buck2 is open source. I was able to do a bunch of stuff. Are folks using it? What's working? What doesn't? When does this all make sense for folks outside of Meta?

Neil Mitchell: The first thing I'll say is a large scale build system like Buck2, like Bazel doesn't make sense for most people. If you can get away with using Cargo, uv, whatever it is, and you're in a fairly single language or limited, just a bit of JavaScript or whatever, do so. These things cause headaches that you don't want most of the time. If you get to like a really large scale Rust build, you might benefit from the caching enough to kind of offset the cost of setting this all up. But if you're starting a new project on day one, you think, let me use a large-scale build system, you've probably missed the mark.

For those outside Meta, Buck2 is open source. We support it. We have a Discord channel, a website, a GitHub. One of the things I like is that the version of Buck2 we ship open source is the same version we use internally. So if I make a change internally, I land it, five minutes later, it'll be on our GitHub for everyone to see. So you're getting pretty much the same things. The only things we cut out are dependencies that are of no use outside the world.

That said, not for the faint of heart. Before you use it, I would check that the language rules that you need are supported. So I would say Buck2 has the most common language support and crazy things like I think we've got Lua, and OCaml, and Haskell. But if you want something with slightly larger support, Bazel is in the same vein, but with more community support. But Buck2 has some other compelling advantages, like more forms of dependencies, maybe a slightly less rigid model.

I guess I would say anyone who's thinking of using Buck2, also consider Bazel, make an informed choice. But yeah, I think the kind of place where Buck2 really thrives is the 100-person startup. Because if you tend to go in a more corporate role, it tends to be more mandated, something like Maven. If you're a hundred-person startup, you're moving quickly in a lot of directions with a lot of languages and you tend to end up accumulating a lot of pieces that kind of fit together, not as easily as they once did. And you're starting to cross the threshold where builds are slow and this is now a pain point. But yeah, if you're interested in trying Buck2, give it a whirl and we'd be excited to try and help you.

Kevin Ball: I want to dig in a little bit here. Let's get explicit about the different types of tooling that Buck2 hooks into, that maybe there's a meta version, but there's probably an open source version that you're using out in the world.

Neil Mitchell: For remote execution, we do have an internal version of remote execution that works slightly differently, does a few weird things like peer-to-peer caching, which is great if you're on an internal monorepo inside a company monoculture, but it's probably a bad idea for most people in the open source. So for the open source, we use the remote execution.

For the data logging, we have an internal data warehouse system that we pump all our data into. For the open source, we have a way to pipe that just to files. And some places where it stubs, like, here is the data, do with it what you will. So we haven't open sourced that. I mean, it's shared infrastructure not built by this team. So I wouldn't expect that we would.

But there are alternatives like the build protocol that I think a few people have started experimenting to take our data and put it into the build protocol so it can be consumed by other things. Then there's the integration with our source control. So within Meta, we use something called Mononoke, which is like a variant of Mercurial. And there's Eden, which is a virtual file system. Both of these are open source, but relatively hard setup.

So we do expose all the pieces to use them with them, but I'm unaware of anyone actually in practice doing it. So most people in the open source world would use a fairly normal file system, which actually materializes bytes, and they would use something like inotify as the equivalent to Watchman.

Kevin Ball: Well, that makes sense. I've never worked into something the scale of meta. Having to have a file system that doesn't materialize your bytes because your monorepo is so large, that's a fun scale to get to.

Neil Mitchell: Yes. Once you get to this scale, I think it's kind of inevitable. It also means you need a build system that is sympathetic to that. For example, the Pants build system on startup will just scan all your file lists. If you do something like that on a large monorepo, your computer will just fall over in a heap. It is not really supported.

We've had to be sympathetic with the build system to ensure we don't do redundant IO ops where they're not needed. That, of course, leads to a more performant build system but probably not by a huge amount of the scale most people work. It's kind of one of those things where it's like only a problem when you get to a certain problem, but it's not a terrible problem to have.

Kevin Ball: Yeah, for sure. So for folks considering adopting this, how much build system expertise do you need to move to a system like Buck2 or Bazel, as you highlight as another option? Do you need a dedicated engineer focused on this? Is this something that standard ops team could support? What does that look like?

Neil Mitchell: I think you need an ops team of some form. They don't necessarily have to have the great expertise on things like graphs and dependencies, because the build systems by and large will abstract that for you. But having someone who knows why your particular system linker does something very crazy. Linkers tend to be the one where everyone's got slightly different linker settings and different linker requirements and different linker properties. So having a linker expert around is always helpful, but also having language experts for the languages you particularly dive into.

It's very easy to describe the kind of simplistic version of how to build, say, Java. But once you start to actually get involved, you realize you need things like Java demons, because otherwise the Java compiler spends all the time JITing itself. So it's like all these experts. And some of these things are captured in the rules and some of them won't be. So it's more systems experts than build systems experts. The actual build system bit is pretty simple.

Kevin Ball: That makes sense. And then if someone is coming from something like Bazel or Buck1 or something like that, what does migration look like?

Neil Mitchell: It's not trivial. I guess if you're trying to replicate exactly what you had before, it's probably quite hard. They all have different notions of what a C++ library is, but they're all not that far apart. That said, if you're willing to expect some divergence, a C++ library in Bazel and a C++ library in Buck2 don't look horrifically difficult.

I would say it's probably harder going from Buck2 to something like Bazel, because there are a lot of features in Buck2 that we have, like link groups and other forms of dependency that just don't exist in Bazel. It's usually easier to go from Bazel to Buck2 than it is the reverse. Where you have equivalent language support and where Bazel has more language support, then you'd have to be on the hook for essentially reintroducing that into Buck2.

Kevin Ball: That makes sense. Let's actually talk about that language support. How big of a lift is it to add a new language using Starlark?

Neil Mitchell: It really depends. So simplistically, not very hard. If you just want to compile a link, probably a few hundred lines, not very difficult. Where it starts to get interesting is when you want third-party support, FFI to other languages, and the things that this language does special. And in my experience, every language does something special.

For third parties, depends on the model. We have some tooling that will let you download a Rust dependency and put it in your repo, so essentially vendor it in. You can also link to ones that are pre-installed on a Docker image if you want. For something like C++, you can link to pre-existing binaries. All these are options. But generally, every language does it slightly differently. Different languages have different version resolution policies. So those tend to be difficult to do.

For the bits that make the language special, I mean, for the FFI, it's a case of what is the FFI path? Pretty much every language will communicate with C in some form, but some will require you to produce intermediate files or process a file in two different ways or ensure the C++ library is there at link time or runtime. It tends to be very varied, so that requires a little bit of work.

And then the things that a library does special, that's very varied. For example, the Python dependency mechanism for depending on C++, that tends to want to create a lot of shared objects that if you're not careful will be produced at every test binary. So you need to do things to tame that. The Rust has various properties around hashing that you need to get right. But every language is different here. Basically, 100 lines. Really, for actual full implementation, thousands of lines probably.

Kevin Ball: And how often do you end up having to make a change in core because of something weird that a new language has?

Neil Mitchell: It's been a while. I mean, there are a handful of features that we've added to core to explicitly support certain languages and certain patterns in languages. I can think of two that kind of weren't obvious where we knew we'd need to solve a problem, but we didn't know what the solution when we started, and those dynamic dependencies and anonymous targets. And those are quite interesting because these are features that are in Buck2 but aren't in any other build systems or not in the same form.

For dynamic dependencies, the idea is if you have C++ and you're doing linking, there's a thing called link time optimization, where using LLVM, instead of generating object files and then just basically catting them together in a list, you can generate the bytecode. And then the linking step, optimize them all together, which is awesome.

But if you have 10,000 object files, this gets very slow. So then there's something called Distributed ThinLTO, where essentially LLVM can tell you, "Well, if you put these ones together, then I could do a really good job optimizing them. And if you put these together, I could do a really good job optimizing them." So essentially at the link time, you can feed summaries into LLVM and it will say, "Well, this is the graph I'd like." That graph is coming right at the very end when you've compiled all the object files. And you could just say, "Well, I like that graph, but I'll do it all in a single node with no parallelism, no incrementality," which is a shame. But with Buck2, you can say, "Generate that graph as a JSON file, read that JSON file, and now explode that JSON file into a graph shape that fits kind of between the inputs and the outputs, so that I can get parallelism, incrementality, invalidation."

And this form of dynamic dependencies gives us a lot more power. You can implement it in other languages, in other build systems, but it looks a bit hacky, whereas in buck two, it looks very nice. So that was incremental dynamic dependencies. The other one was anonymous targets. So this is the idea where, okay, imagine I've got two pieces of the graph, two Python binaries, and they depend on the same set of C++ libraries.

Python, I'm going to have to put these into a shared object and then do a runtime FFI to it, because that's the way Python access is C++. Both of these want exactly the same shared object, but there's nowhere on the target graph where these two things are linked. So if I'd taken these C++ things and said, "Build me an SO," these will both share it. That would work great. But if I want to do this without these two Python targets talking to each other, there's just nowhere on the graph to put the sharing I want.

What we have is anonymous targets, where essentially you say these attributes form a key, and I can put providers, and in fact, a whole rule. So it's kind of a target with no name, an anonymous target, hence the name. And I can say, give it a full rule and say create it from just these attributes. And anyone who happens to share the same set of attributes, namely the same dependencies, will end up pointing at the same node on the graph, even though the two things don't know of each other. Both of these, they're just refinements of the action graph. You could express exactly the same thing with lower performance, more invalidation, but they let you express something that otherwise you couldn't express.

Kevin Ball: One last sort of direction to ask questions around. What's coming down the pipe? Are we pretty mature at this point? Are there active areas of development? What does the future look like for Buck2?

Neil Mitchell: We're pretty mature. There's always work on optimizations, always work on language features, always work on new languages. Perhaps the biggest thing is data analysis, trying to understand big patterns in the data where optimizations can be targeted. But those are the big features. And there are always refinements, especially in things like select statements. So this is the idea that you have a graph and mostly it's architecture independent, but maybe this is the part that you need on Android, and this is the part you need on iOS, and this is the part you need on x86.

So how you conveniently express those and how they get propagated around the graph so that you can get the right outputs, and how you can do - we have a bunch of stuff for doing multi-arch and a bunch of stuff so you can, with cross-compilation, compile your arm binary on an x86 machine or vice versa and then create a table of the arm and the x86 if that's the kind of thing you need. But it tends to be - we're always trying to make that ergonomically easier to do because we're aware it's kind of a pain point. And as soon as you go multi-arch, things get hard.

Kevin Ball: Well, we're getting close to the end of our time. Is there anything we haven't talked about that you think would be important to discuss?

Neil Mitchell: One of the cool things that we added to Buck2 is BXL, the Buck Execution Language. So if you think of a build system, typically you've got build me a thing, test me a thing. And in a build system like Buck, we also have a fairly rich querying system. So you could say give me all the dependencies of this or give me all the C++ dependencies of this that have foo as the starting name or are statically compiled.

And what we observed is that often people were trying to combine these with command line piping and other stuff. So they would do a bit of querying, then do a bit of building, then do a bit more querying, then do a bit more building, especially in the IDE, because often languages - compiling a language is relatively straightforward, but getting all the stuff to provide rich autocomplete and all the rest of it and debugging in an IDE tends to be quite involved, because you don't want a full build. You want symbols for some things, not for others. Gets pretty hairy.

And we found people were kind of shoving together multiple command line calls to buck, which obviously we can't cache, optimize, or parallelize between. And so we created BXL, which is the buck execution language. So it's a Starlark thing where you have a build object and you can define new rules, so put new things on the dependency graph, and you can execute queries, builds, tests, read the providers, all that kind of thing as a single unit. And that tends to be just a much more ergonomic and optimized way of doing something like an IDE.

I will confess, the first time I had this pitch by one of our team members, I thought it was a terrible idea because I didn't see the use for it. I was 100% wrong because now I think there are hundreds of BXL files floating around. Pretty much every IDE decided that the best way to provide the information needed to an IDE was by BXL. So it's a fairly standard path to putting these things together.

Neil Mitchell: Yeah, it's really interesting because it is kind of like continuing to push down this similarity of like you have a language server, you have a build system, you have a compiler. They're all happy to understand very deep and rich information about the structure of the code. What is actually going on here? And to your point about complexity earlier, right? As we expose more powerful tools, historically, these things have been separate, but there may be value in bringing them together and having that coupling.

Neil Mitchell: Indeed, indeed. Perhaps the other interesting one to touch on is how we use this in CI. So if you think of the build graph, if you have a huge monorepo and a huge build graph, when you change something in CI, it's infeasible to run all the tests. So you really want to use the build system to tell you what might have been impacted by a change. And so to do that, we essentially will ask questions of the graph, like from this file that changed, what could you reach?

But actually, we found that that in itself puts a lot of restrictions on the build system, good restrictions. Essentially, it means that a build target shouldn't be able to reach to anything it didn't declare in the target graph, which means that the action graph then must be somehow more restricted than the target graph or your CI properties break down. And that was a very nice "ah". And that's guided us. So, for example, when we added dynamic dependencies, anonymous targets, these are kind of rules, "Ah, we can't let the build system escape its view of the world at the action layer, because otherwise we would break CI for us." So nice properties to reflect on.

Kevin Ball: Well, thank you so much. This has been super fun. And yeah, let's call it a wrap.

Neil Mitchell: Cool. Thanks for talking to me.
