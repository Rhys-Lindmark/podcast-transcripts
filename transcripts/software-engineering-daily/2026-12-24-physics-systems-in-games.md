---
{
  "id": "2ba0f5e2775ca123",
  "feed": "software-engineering-daily",
  "show": "Software Engineering Daily",
  "title": "Physics Systems in Games",
  "date": "2026-12-24",
  "published": "2026-12-24T10:00:00.000Z",
  "link": "https://softwareengineeringdaily.com/podcasts/physics-systems-in-games/",
  "audio": "https://media.transistor.fm/6bdea236/75c086a1.mp3",
  "duration": 3157,
  "description": "Creating physics systems in games is one of the oldest challenges in the medium. Games can lean toward hyper-realistic simulation, exaggerated and playful physics, or something in between. However, every approach must strike a balance between physical plausibility and maintaining a fun experience. Mars First Logistics is a physics-driven transport simulation game set on a future version of Mars. Players accept contracts to deliver strange and unwieldy cargo, then design and build custom rovers capable of hauling it across the planet’s rugged terrain. The game stands out for its carefully tuned physics system, where collapses, flips, and spectacular crashes are an expected and often hilarious part of the learning process. Ian MacLarty is the creator of Mars First Logistics at the indie studio Shape Shop in Melbourne, Australia. He joins the show with Joe Nash to talk about the making of Mars First Logistics and the art of designing physics-driven gameplay. Sponsorship inquiries: sponsor@softwareengineeringdaily.com The post Physics Systems in Games appeared first on Software Engineering Daily .",
  "transcriptSource": "publisher (transcript file)",
  "transcriptUrl": "https://softwareengineeringdaily.com/wp-content/uploads/2026/12/SED1907-Ian-MacLarty-1.txt",
  "words": 9554,
  "slug": "2026-12-24-physics-systems-in-games",
  "summary": "Ian MacLarty, creator of Mars First Logistics at Shape Shop, joins host Joe Nash to discuss how the physics-driven transport game was built and tuned. The conversation covers Unity physics workarounds, vehicle-building UX, procedural terrain, multiplayer, and the custom toon-rendering pipeline.",
  "takeaways": [
    "Ian MacLarty used Unity ArticulationBody for rover joint chains because it was more stable than default rigid-body constraints, then mixed it with regular rigid bodies to support loops and builds beyond the joint limit.",
    "When a vehicle exceeded the articulation-body joint cap, MacLarty split it into multiple articulation-body graphs connected by regular rigid bodies and used heuristics to reduce wobble and performance problems.",
    "For clean toon outlines, MacLarty baked surface IDs into meshes by grouping faces that share normals, then edge-detected on those IDs in the shader instead of using raw normals, which avoided dark thin cylinders and other artifacts.",
    "The vehicle editor deliberately avoids a CAD/productivity-software feel: it uses an orthographic Lego-instruction-manual look, snapping, and simple copy behavior that selects descendants of the hovered part.",
    "MacLarty used control channels/control groups so players can operate many rover components with few buttons, which supports controllers and Steam Deck and avoids memorizing many keyboard bindings.",
    "Mars First Logistics generates terrain procedurally, but main contracts are hand-scouted on the generated map, while side jobs are randomized with heuristic difficulty/reward scaling and unlock gating.",
    "Multiplayer is peer-to-peer with the host simulating physics for all players; MacLarty relies on interpolation and decent connections rather than advanced prediction.",
    "Physics is tuned for fun over realism: wheels are heavy to lower center of gravity, many objects are lighter than real life, wheel rotation is animated rather than simulated with rotating colliders, and the reset system samples flat areas with raycasts plus randomness."
  ],
  "topics": [
    "game development",
    "physics simulation",
    "unity",
    "procedural generation",
    "multiplayer"
  ],
  "guests": [
    "Ian MacLarty"
  ],
  "summaryModel": "deepseek/deepseek-v4.1-flash-1017"
}
---

# Physics Systems in Games

**Software Engineering Daily** · 2026-12-24 · 53 min · [Original episode](https://softwareengineeringdaily.com/podcasts/physics-systems-in-games/)

## Summary

Ian MacLarty, creator of Mars First Logistics at Shape Shop, joins host Joe Nash to discuss how the physics-driven transport game was built and tuned. The conversation covers Unity physics workarounds, vehicle-building UX, procedural terrain, multiplayer, and the custom toon-rendering pipeline.

## Takeaways

- Ian MacLarty used Unity ArticulationBody for rover joint chains because it was more stable than default rigid-body constraints, then mixed it with regular rigid bodies to support loops and builds beyond the joint limit.
- When a vehicle exceeded the articulation-body joint cap, MacLarty split it into multiple articulation-body graphs connected by regular rigid bodies and used heuristics to reduce wobble and performance problems.
- For clean toon outlines, MacLarty baked surface IDs into meshes by grouping faces that share normals, then edge-detected on those IDs in the shader instead of using raw normals, which avoided dark thin cylinders and other artifacts.
- The vehicle editor deliberately avoids a CAD/productivity-software feel: it uses an orthographic Lego-instruction-manual look, snapping, and simple copy behavior that selects descendants of the hovered part.
- MacLarty used control channels/control groups so players can operate many rover components with few buttons, which supports controllers and Steam Deck and avoids memorizing many keyboard bindings.
- Mars First Logistics generates terrain procedurally, but main contracts are hand-scouted on the generated map, while side jobs are randomized with heuristic difficulty/reward scaling and unlock gating.
- Multiplayer is peer-to-peer with the host simulating physics for all players; MacLarty relies on interpolation and decent connections rather than advanced prediction.
- Physics is tuned for fun over realism: wheels are heavy to lower center of gravity, many objects are lighter than real life, wheel rotation is animated rather than simulated with rotating colliders, and the reset system samples flat areas with raycasts plus randomness.

<sub>Transcript: publisher (transcript file). Summary and takeaways written by deepseek/deepseek-v4.1-flash-1017. Machine-made, so check quotes against the episode.</sub>

## Transcript

Announcer: Creating physics systems in games is one of the oldest challenges in the medium. Games can lead toward hyper-realistic simulation, exaggerated and playful physics, or something in between. However, every approach must strike a balance between physical plausibility and maintaining a fun experience. Mars First Logistics is a physics-driven transport simulation game set on a future version of Mars. Players accept contracts to deliver strange and unwieldy cargo. Then design and build custom rovers capable of hauling it across the planet's rugged terrain. The game stands out for its carefully-tuned physics system, where collapses, flips and spectacular crashes are an expected and often hilarious part of the learning process.

Ian MacLarty is the creator of Mars First Logistics at the indie studio Shape Shop in Melbourne, Australia. He joins the show with Joe Nash to talk about the making of Mars First Logistics and the art of designing physics-driven gameplay.

Joe Nash is a developer, educator and award-winning community builder who has worked at companies including GitHub, Twilio, Unity and PayPal. Joe got a start in software development by creating mods and running servers for Gary's Mod. End-game development remains his favorite way to experience and explore new technologies and concepts.

Joe Nash: Ian, welcome to the show.

Ian MacLarty: Hello. Thanks for having me.

Joe Nash: I want to start off with a question that I suspect could go a little bit long, looking at your over, but we're here to talk about Mars First Logistics. But what was your game development journey? How did you get to this point?

Ian MacLarty: Yeah, okay. I'll try and keep it brief, because I'm not telling my whole life story. But I grew up enjoying video games, and then I fell out of them when I went to university and studied computer science. One of my jobs after university, I was working in a small software company and one of my co-workers was one of the contributors to the Allegro Library, which is a game utility library, very similar to SDL. I'm not sure if it's still going, but it was quite a popular library, but he was one of the main contributors. I just tried it out to see what it was about and realized that making games combines a lot of things that I'm interested in into all into the same craft, basically.

I've always been interested in art as well, and I've been dabbled in making music and stuff like that, and I've always been a creative, as well as enjoying the engineering side of it. Just all these like, I could do all these things in one job, so I thought that was pretty cool. Then around about the same time, the app store was taking off. So, there was this democratization of being able to just publish games yourself. Yeah, that's where it started, and I published a few mobile games. Yeah, just went from there.

Joe Nash: That's awesome. If I understand correctly, for quite a few of your earlier games, you used your own game engine, the Amulet. Is that correct?

Ian MacLarty: Yeah. The first few games I made were just in plain C++. It was like OpenGL. Then I made a Lua engine for both on X, which wasn't Amulet. It was called Low Tech at the time. Yeah. I didn't really like programming game logic in C++, because it's just - you want to just do stuff quickly and get feedback and change things. You don't have to think about managing memory and stuff, so I just wanted something I could easily integrate, and that had a garbage collector, so Lua worked really well for that. Then Amulet was that engine, but then with adding shaders and taking all the lessons I learned from that can make it a bit better. I used that for a lot of games.

Although for Mars, I ended up using Unity, mainly because there's just a lot of stuff. It was a big 3D game with shadow maps and skeletal animation. Also, I was working with a few other people, and in particular the 3D artist, and she was familiar with Unity. I think that was the just for practicality, that was what I went with for Mars.

Joe Nash: Cool. Well, before we keep following those threads and talking about Mars, I guess, we should introduce the game. How do you describe Mars First Logistics to folks who are looking to play it?

Ian MacLarty: It's a physics simulation, open world game, where you're building these little robots/rovers out of almost Lego technique-like pieces, and then the game asks you to deliver various objects from A to B. Often, the objects are fairly awkward and funny-like. Then you might have to deliver umbrella, and then all of a sudden, the umbrella opens, and things like that. It's a very whimsical game set on Mars, where you're delivering stuff, basically. Then as you play, you get more funds and unlock more parts, and so it becomes an engineering game. There's a lot of using your ingenuity and engineering brain to solve puzzles.

Joe Nash: Awesome. Yeah, as someone who grew up on Gary's Mod, this game pretty much immediately one-shot me. It is very, very addictive trying to get the machine just right to pick up a piece. Also, and I guess, you probably designed the part acquisition of this in mind, very early on trying to be like, "Well, I can make a universal picker upper, and then find it."

Ian MacLarty: Yeah, a lot of people do that. Yeah. It's very open-ended as well. Just something that appealed to me, because it's not really each puzzle has a specific solution in mind. It's open-ended in. One thing I really enjoy about seeing people play is that as people often think that - they end up completing the mission, and I think, well, I didn't know why I wasn't supposed to do, but everyone seems to think that, and everyone does it a different way. I think that's cool.

Joe Nash: Yeah, absolutely. That's actually, we've spoken to a couple of puzzle game devs before, and we've had that exact same thought come up. I think at one point, it might be with Zach Barth, but I think we said like, that's the sign that your puzzle is well designed, when someone solves it and thinks they've broken it by solving it. Actually, they haven't. That's the mark of a puzzle that's perfectly designed.

I guess, speaking about, before I get into, I want to ask you so many questions about the physics and the rendering, but I guess on the game design bit, I just mentioned that the progression and you spoke about how the objects get different, like they get all different ways. In a game that is this open-ended thing, and you've got a bit of a quest structure, and you can wander around and choose it, and obviously you unlock different parts that will help you do things at different points, how did you design the progression in both terms of like, the player's progression, but also the progression in terms of the difficulty of the objects? What was your guiding principles there?

Ian MacLarty: I try to not design that much, actually. There is a main campaign, where I see hand-designed missions, and they meant to introduce the central parts that have a core mechanic, like for example, rockets or the grappling hook, things like that. There'll be some puzzles designed around those that utilize those parts just to really introduce them. I mean, the actual parts that you unlock in the main campaign is actually only a small portion of all the parts that are available. There's a lot of weird things that you just unlock with the random side quests, like there's a gravity suppressor, which will make things have zero gravities. There's a thing that just dispenses balls. There's also weird things like that. Those side jobs, as they're called in the game, are just completely - well, not completely, but they're mostly random. It will give you a random reward for a random quest.

I like that, because you often get quite surprising activities and things that happen. I mean, you might have to deliver something, an ice cream that's floating in a reservoir to the top of a building, or something like that. There is some scaling in there, so I have a rough way to - some rough heuristics to estimate the difficulty. Then I scale the reward based in that. It won't unlock things that the game thinks are too difficult, until you've played a bit more. Other than that, it's pretty random. I think for some people, especially if they don't know that their enemy can get a bit frustrating, because I noticed a lot of people like to do all the side quests. It's meant to be like, you just choose ones that you want to do. Then it's a bit like truck simulator, kind of thing.

Joe Nash: Yeah.

Ian MacLarty: I do like that even I can be surprised by the things that come up. I really enjoy that sense of randomness. I mean, I wish I'd try and tame it a bit, but not too much. So, that there's always some surprises there that are on the edge of being a bit, that seems impossible.

Joe Nash: Yeah, I've definitely had those reactions. I think the earliest one, yeah, rocking up to getting a - well, I mean, this wasn't a random thing, but I mean, in terms of fitting on the edge of impossible, rocking up and finding the item I need on top of a shelf and just being like, "How do I get that down?" Just little moments, you're constantly surprised. Or the first time you see an object open, it also just feels like, yeah.

I guess, onto the core of the game. One of the things I found really interesting about this game, and this is again, coming from growing up with lots of certain genre physics games. I grew up with the idea that one of the hard problems in video game physics is objects carrying objects, or an object being on top of a fast moving object. For me, that was always something that caused a game to freak out. That was when I first saw this game tease, I was like, "Oh, my God. This is the physics engine problem as a whole game." I guess, to a certain extent, I expect that my knowledge, or this ingrained belief I have is a little bit out of date. I guess, I wanted to talk at a high level about what were the physics challenges of making this game actually work? How did you go about putting, I guess, the whole physics concept together?

Ian MacLarty: That's a great question. I mean, it's something that I was working on throughout the whole process of the game, and I'm still thinking about now. Just constantly tweaking. It wasn't like, one, okay, I'm going to do it this way and then it just worked and that was it. I've elected required constant tweaking, and each time I had a new part or something, or that be some little tweak to make. I think from the start, I was using Unity's built-in physics engine, which is PhysX. The reason this game was just a - it was actually supposed to be just a small commission, actually by the - I live in the state of Victoria in Australia, by the Victorian state government. It was during the pandemic and I had some - they were giving out some money for some game developers and I got invited to make a small commission. I thought I would give this idea go, because I had a little bit of money to play with.

I had this idea about creating a specific game. I just implemented the basic Unity physics. It was a bit wonky, but I was actually surprised at how well it worked that I could actually close the jaws and actually pick something up and move it around. It just worked. As you build bigger things, you obviously get performance issues, which I have to solve. Also, as you build bigger things, they would get very wobbly, which is funny, but also annoying as well. Then I discovered a feature in physics called articulation body. It's a different algorithm for solving the physics constraints. It's actually designed more for robotic simulation.

The way that Unity actually pitches it on their website now is it's actually for simulation. Not really for games and such. It's more pitched at engineers for doing robotic simulation. That's a thing. I thought, actually, this looks really good. I'm going to try and use that in the game. Yeah, that was a lot more stable. It had some other constraints that made it difficult to work with. One thing is you couldn't - The way things were connected together, had to form a tree. It couldn't form a graph, so there couldn't be any loops. I thought, well, that's a call. I'll just have as a constraint in the game.

Then, of course, during early access, everyone wanted to create loops. I had to think of a way around that. I had to basically mix the two systems together to be able to create loops. Then also some limitations about you can only have - I think initially, it was quite small. It was 64, or something joints in one system, which was quite small, particularly, because I often then would have to make fake joints to cause things to collide in a certain way.

There were a lot of weird workarounds for that thing, so I had to use the articulation bodies, as long as they were less than 64 joints. Then if there were more than 64 joints, then I would break it up into multiple articulation bodies. Then I would connect those together with the normal physics rigid bodies, which they were slightly more believe it, because there was not that many of them. It was okay. Yeah, so I'm getting back to work was quite a challenge. Then they did actually, I think they did increase the number of joints to 256 in an update. Yeah, it's still fairly easy to go over that if you're a power player.

I still have the system that combines the two parts of the physics engine together. There's a lot of interesting problems there about you have this vehicle, which is basically this graph of joints of connections between all these components. If there is over 256 joints in that, what's the best way to divide that up? How do you divide that graph up, so that you get the least amount of wobbling, so you don't want this big heavy thing hanging off the side just connected by one wobbly joint. There was a bunch of heuristics that I tried to get that to work. Then also, just performance stuff as well. I found that certain ways of dividing up the graph were much more performed than others through experimentation. Yeah, a lot of stuff like that.

Joe Nash: Yeah, that's awesome. Yeah, and hearing there's this robotics game simulation inside Unity, and that's what used makes a lot of sense for the machines that people could build. I've realized while you're describing that, that just might be a good point to talk actually about the builder and about, you mentioned it looks like Lego techniques. Was that a direct inspiration, or just an incidental?

Ian MacLarty: Lego was definitely a source of inspiration for sure. I mean, the editor is a little bit reminiscent of old instruction manuals, Lego instruction manuals, and it was a blue back on the yellow boxes, which was deliberate. Even the asymmetric view. It's not a perspective view. It's a orthographic view. Is deliberate to give the playful technical drawing vibe that the instruction manuals had, which I really liked, which is as this technical, but playful art to it. Even though, I still get complaints from players who tell, because there's no perspective, sometimes players will think that the wheels in the back are bigger than the ones in the front, but it's just an optical illusion. Yeah, I get emails like, "Why are the back wheels bigger than the front wheels?" It's just an illusion.

Joe Nash: That's really interesting. Yeah. I guess, also, I wanted to talk about how you approach the design. Because I mean, it is fantastic. Again, I've played quite a few games of vehicle editors and this - I guess, it must be a mode shift for a game designer going from like, "Hey, I'm designing a fun physics game, too, I'm designing a piece of CAD software," right?

Ian MacLarty: Yeah. I definitely didn't want to feel happy with CAD software, I think. I wanted it to feel as accessible as possible, given that you're building these fairly complex vehicles. Just snapping blocks together. Basically, you can rotate them. To feel as easy to get into as possible, I think I've succeeded. I think there are these power users that have maybe played other games with the editor's a bit more complex and it feels a bit more like a piece of productivity software. They'll notice that and they'll ask for features like, they were like a mirror mode, which is something that I might be thinking about and I think it would be nice to put in, but there's a lot of design challenges around that, keeping it all simple and everything and things like that.

I didn't want it to feel like a piece of productivity software, because a productivity software is something that you have to sit down and you have to learn. It's not something you can just open and start building. You really have to know how the software works. You have to watch tutorials on the Internet and figure it out. Like learning Blender, or something is hard. I wanted it to be accessible. I think I've succeeded. I could probably make some more sessions to power users, but not at the sacrifice of that accessibility. Yeah, that was the main thing in my head. I think I've succeeded, because a lot of people say the editor is quite easy to get into.

It's weird. I think about it in the context of Minecraft. Maybe people do complain about Minecraft that you don't have a copy paste, or you can't box select stuff and just copy this whole thing and paste here. Or maybe it's because there's external tools that you do that. Building in Minecraft is super basic. You can place a block at a time, or you can delete a block at a time and see it. Yeah, I thought. If Minecraft could do something so basic, then why can't I?

Joe Nash: Yeah. Yeah. I mean, I think on that in terms of, I guess, making what could easily become a power user feature quite accessible, the way your copying works, I think is really clever. The fact that it will select everything downstream of the down graph and bit that you hover. That was a thing where I was like, "Oh, that's really neat. That's been done really well." I get copy without any of the faff and selecting parts and whatever. It just knows.

Ian MacLarty: It's funny, [inaudible 0:17:55]. It's funny, because I mentioned before that the original design - I mean, in fact, the early access release, it was restricted to only being trees.

Joe Nash: Right.

Ian MacLarty: The connections in your over could only be a - basically, a tree. There's one central CPU part and then everyone, I mean, branched out from that. The idea of like, if you hover over a part, then it could just select everything that's descendants of that node in the tree, basically. But then, when I added loops, that through a big spanner and that can, it still works the same if it is a tree. But then, if there's a loop, then it has to detect that and do something different. Now, there's a thing where if there's a loop, it'll just select the node that you're hovering over, but then you can hold control to select more nodes if you want to expand it. It works, but it's I think for most casual users, it's fine.

Joe Nash: Yeah. Yeah, yeah, yeah. I imagine the power users, if they cause the editor to have some strange behavior in their building, they're probably secretly happy with that. That's probably their goal.

Ian MacLarty: Yeah. Also, another thing I wanted to say is -

Joe Nash: Yeah. Please.

Ian MacLarty: - with the keeping the edit accessible, I think it is quite nice, even if you don't have all the tools available to do everything. For example, there's no mirror mode. If you build one side, you have to build the other side as well. You can copy paste some bits, but that's about it. It's like, I think there's something nice and just relaxing and chill about just placing some things. It's like, yeah, you have to do a bit of extra work, but that's the part of the enjoyment of the game. It's a little bit of downtime. I think it's important to have a little bit of downtime in the game as well.

Joe Nash: That's really interesting. Yeah, I definitely think that's true. Part of the reason why I think that's true for my experience of the game is I've often found myself not saving designs, that in retrospect, what obvious to save. Obvious, I'd need to rebuild. I'd need to reuse them. But just editing the existing design and then using it, changing design later on. Then coming back and be like, "Oh, I need that design again." Just happily going and recreating it and still not thinking to save it, like an extended crane to get stuff off the top of the shelves, for example. I've definitely rebuilt that multiple times. Because it just feels, it's just nice to just mess around and -

Ian MacLarty: Yeah. It's like Minecraft, right? Just placing blocks is just it doesn't matter if it takes up an hour to build.

Joe Nash: Yeah. It's a really cool editor. I guess, a similar theme, the control scheme. Again, so much of this is informed by me trying to do what this game has done in Gary's Mod as a teenager. Being able to cycle through the parts selection and like, okay, I've got these, like the control groups, I've got these parts selected. That's what I'm going to expand, contract. How did you land on the control scheme?

Ian MacLarty: A couple of different roads got me there. I think, one was I knew I wanted to support controllers, because I mean, I like to play a lot of games on the couch with a controller. It's relaxing. There's a Steam Deck as well. Then if I ever did a console port, obviously, you've been asked to control support. You don't have that many buttons on the controller. I needed a way for you to be able to control lots of different components with a small set of buttons, so being able to put those components on a channel and then switch between the channels and then just use a couple of buttons to control those was an idea that I had.

I think it actually works really well with the keyboard as well, because I don't know about you, but other games that I've played where you're controlling all things, but even this game before I had the channels, I'd be assigning half my keyboard to the controls, controlling various and I just forget, what does this do? What does that do? Whereas, if you just cycle between the channels and it'll highlight the parts that you selected, you just keep your fingers on WASD, Q and E. You don't have to hunt for keys and try to remember. Of course, you can rebind things to whatever keys you want, if you really want to. Yeah, I think it's just easier, more relaxed for the player. Yeah.

Joe Nash: Yeah. Yeah, that makes sense. Staying on, I guess, a tangent between the builder and the physics. Well, I guess this is a very silly question, I feel, but I'll go with it anyway, because it's the best way, I think of phrasing it. Is there much intentional design in terms of things like the interaction between the machine and the world? By which, I mean, I think I found initially the feeling of weight surprising. I expected carrying a large object thrown me off a lot more than it did, or I was initially surprised like, oh, I can basically drive vertical. Then in reflection, I was like, "Oh, wait. I'm on Mars. This tracks." I guess, how did you come towards the physical feelings and what settings were you playing with? Does that make sense?

Ian MacLarty: Yeah, yes. I think the main thing I was after was it just feeling fun. I wanted you to be able to slide around in the dirt and the dust is all part of that. Also, the physics, the way the wheels work. The wheels are their own whole physics domain as well. In the game, they rotate and turn. The physics behind it, there's no object rotating with the wheels. You just fixed shapes, and it's all just forces. Actual rotation and turning of the wheels is just animation. That was all done to make it feel nice, so you could do that and slide and that sort of stuff.

Then in terms of the power of the motors and also the weight of the objects and the vehicle, I wanted to be like, if you weren't carrying anything, then you could go anywhere pretty much. Exploring around is fairly easy. You have a decent vehicle, you can probably drive most places. I mean, sometimes the train can get pretty tough. Then maybe you have to go around a bit. I wanted it to feel good and not feel underpowered. I think once you carrying something, it becomes a completely different story, because then you've got to have a firm grasp on it. If the object's a bit heavier, then all of a sudden, you can't really go up a really steep incline. I wanted that contrast of when you're carrying something, it's a bit more now you're a bit more constrained. Whereas, when you're just exploring you have unconstrained movement.

Then, yeah, in terms of the weights, the wheels are much more heavy than the other parts on the vehicle. That's just keep the center of gravity down to improve the stability. I mean, obviously, the stability depends on the design your vehicle as well. A lot of the objects are lighter than they would be in real life. There's a big steel beam, but I think it only weighs 12 kilograms, or something like that in the game's units. Things like that, where it's done more for what I thought would be the most fun for the player, not really aiming for realism.

Joe Nash: Yeah, that makes sense. You mentioned the terrain there. I'd love to talk about the train, I guess, the design of the train, because I was I was talking to a friend who's recently played this game and he described the terrain as the main enemy. I saw also mentioned in another interview that you had been thinking about death stranding in the lead up, as you were developing this game. Yeah, what was your thoughts around the train and design of the map?

Ian MacLarty: Yeah. Actually, the train is all - and you probably know, but it's all procedurally generated. That tech came from another game that I made before, called Red Desert Render, which was just a experimental game. We're walking around this infinite desert. It's got some trees and stuff and me oceans and things as well. But you're exploring this and you find some weird things, but it's much more of a just experimental game. But I really like that. I felt that the terrains had quite a bit of personality. I don't know. There's something quite emotive about a landscape. I don't know. You got on a road trip and you drive to the mountains, it makes you feel something, right? I was chasing that like, I want to make some landscapes that make me feel something, like have a bit of drama to them.

I made this terrain generation library. Then I was thinking like, I wanted to make a commercial game around this idea where like, not necessarily a commercial game, but a game that's got some more gameplay that's about doing something with this terrain, make it more part of the gameplay. The idea of delivering things across it was a natural thing that fell out of that, because then you've got to think about the terrain, that you've got to think about how do you get over it, how do you transport this item from A to B? It makes the terrain more an antagonist in the game. Obviously, it went through a lot more iterations for my supposed logistics in terms of the complexity of the terrain generation. Yeah, it's all still generated.

It's an interesting consequence of that is all the side jobs are procedure generated, but then all the main contracts are all handmade. The process of making a new main contract, which is what I call main quest. It's a bit like scouting for a film location. You've got to explore this map with procedure generator to find a good place to like, okay, I want something that's near a ravine, or whatever. You've got to find a good location and is it an interesting route from this point to this other point? It's much less about designing that space for what you have mined, as opposed to just exploring the map, trying to find a good location. Because once you've done a few of them, then it's locked in. The scene is locked in. I can't change the scene anymore, because if I do, everything is going to be thrown out.

I thought it was quite a nice way to design stuff. You just have to work with what you've got in a sense. I know some little things I can play with around the stations, the outposts in the game. I have some control about how smooth it gets there, how smooth things near the outpost, where you're going to deliver things. I can raise and lower the ground there if I need to make a hole, or something like that. I have a bit of control.

Joe Nash: Yeah, that must be a really lovely part of the design. As you basically get, you're playing a game to build the game. That's really lovely. It also makes a lot of sense. There's definitely, there's an early mission where I feel like, it's very intentionally teaching you that hills are a thing, where you go running towards it. I think it's the first time you go to the big donut thing to pick up something. I remember just hurting towards it. There's a giant cliff and I'm flying off the cliff. It's like, and I need to carry a toolbox that opens up a really steel hill. I can definitely see that scouting element coming in.

Yeah. I guess, this is driving me towards another system that I think is - gets towards that part where you can see, obviously, someone who enjoys building tools, which is the map, because you have this fantastic route planner and these really cool quest-wise. I think I'd seen you mentioned as well somewhere that the route planner in combination with the terrain was another death stranding influence, because you wanted people to be able to think like, "Oh, I know there's this awful terrain here and I need to work out a way around it." Was that the case?

Ian MacLarty: Yeah, yeah. The idea of planning your routes as part of the gameplay loop. Take on the contract. Then you then have to zoom in on the map and have a little bit of a think about which way you're going to go. Then you head off on your route and then it all falls apart and you have to have taking up, going a different way, because you didn't realize there was some rocks there, or something. Yeah. Yeah, I like that gameplay loop. Yeah.

Joe Nash: Yeah. Just like, to having to plan and anticipate things as possible.

Ian MacLarty: Yeah. Yeah, yeah, yeah. Maps are just fun, right? It's just fun to look at a map and zoom in. Now with the structures in the game, which is something that I added in early access, so you can build things like roads and railways and water pipes and things like that, and you see those on the map. It's really quite satisfying as you're building this infrastructure network. You can see it customizing the map, personalizing it as well. I think it's quite satisfying seeing what stuff on a map, and you can zoom out and see it all.

Joe Nash: Yeah. I guess, on a lower level one, a related detail I really liked is as you are delivering things, you see the structure that you're delivering it to progress along its construction. I thought that was a really nice just design touch just to add some, you are actually influenced the world, which is really cool. I guess, this is going a little bit about towards physics, but again, this is a game where I was immediately surprised it had multiplayer. I mean, surprised the multiplayer worked as well as it did. Did you have many challenges with making a very physics-driven game multiplayer like this? I'm thinking about to early experiences with physics-based games, where you and your fellow realize like, "Oh, I'm kicking around this watermelon, but that's completely client side and you can't see me doing that thing." Well, obviously, that's not the case in Mars. How did you go about with the multiplayer?

Ian MacLarty: I think it's fairly - There's nothing too innovative about it, but it was quite challenging. It's something that just affects everything. It's always like, I add a new feature and it's, oh, yeah, there's multiple. I've got to make this work in multiplayer as well. It's like, I always forget about it. Then I'm like, oh, yeah. I have to make that work. Yeah, it has an extra 30% work to everything you do pretty much. There's no service rarely. It's just peer-to-peer. One of the players, the host player will simulate the physics of everyone. There isn't anything too fancy in terms of prediction, or anything like that. I think if you're on a decent connection and you're not too far from the person you're playing with, it's fine. You don't notice it at all. I think if you're probably playing with someone on the other world, there's a bit of lag.

Also, I try to keep the physics as smooth as possible. There's a lot of interpolation going on and that sort of thing. You don't really get that jumping off things. Yeah, it's just a lot of groundwork, really, just to keep that working. I have a reliable system now. I want to add this thing, I just need to add this bit over here. Most of the time, it's not too much thinking. It's just plugging it in, now that I have the basic system working.

Joe Nash: I guess, lacking that, it being a fairly casual game, being prioritized and further not having a competitive element, you miss out a lot on difficulty, which actually has reminded me of another system I wanted to ask you about, which is the resetting your position system. I have two questions. Well, I mean, first of all, I abuse - I definitely abuse that system.

Ian MacLarty: Yeah, yeah, yeah.

Joe Nash: I'm like, cool, I'm climbing up a mountain.

Ian MacLarty: It's very generous.

Joe Nash: Yeah. It's very generous, which is as you were saying, I guess, or expressing about the tool design earlier, the emphasis is on fun. If someone wants to reset the position to cheat the web uphill, fine.

Ian MacLarty: Well, the object you're carrying is not going to go uphill with you.

Joe Nash: Yes, for sure. The scouting, also the design of that scout vehicle is diabolical. I feel like you made it so narrow, it will flip over all the time on purpose. I'm interested in the position algorithm behind it. Because I feel it's - this might just be my bias, but I feel if you reset multiple times in a row, it's adapting to that and realizing like, "Oh, the reset is not working." Is that the case? Or is it just some randomness that I'm interpreting as patterns?

Ian MacLarty: There is some randomness. No, I don't think I've got anything where it's like, oh, you've reset three times in a row. I'm going to increase the radius thing.

Joe Nash: Right. I've just gotten lucky.

Ian MacLarty: You might have just got lucky. Is that, oh you're trying to do to reach yourself up a hill or something?

Joe Nash: Yeah. For example, you're trying to get up a - you're up a mountain, it's quite a jaggedy range and you get those, like V pockets. Sometimes I'll end up upside down on those.

Ian MacLarty: Can't get out of that. Yeah.

Joe Nash: Yeah. The first time it will reset me the right way up, but still in the pocket. Then the second time, it will find a flat and put me on that, a little bit further away.

Ian MacLarty: Yeah. The way it works is find a flat. It's fairly expensive to try to - because it's doing a bunch of ray cars and using a bunch of heuristics to say, okay, is this area? What's the flatness of this area? The way it works is that there was a whole lot of tests more closer to the vehicle, but then it actually does do quite a few further away, circle around the vehicle, spreading out. Then it decides, okay, what's the best line out of all those? Basically, which is the flattest one? There's a few other heuristics, but then it picks one. But then, there's a bit of randomness in the sampling, basically. Sometimes it might find a better one than other times.

Joe Nash: Cool. Awesome. Speaking of ray cars, let's get on to, I guess, the rendering. Obviously, the game is notably so shaded. It is a beautiful aesthetic. I know that Unity has so shade, it's got the Toon Shader and stuff in it. I guess, I wanted to ask, to what extent is the rendering and the so shading using stuff that's in Unity into what extent are you having to -

Ian MacLarty: It's completely custom.

Joe Nash: Perfect. Take us there.

Ian MacLarty: Yeah. With that, I started off with a fairly - when I first made the game. I knew I wanted that to outline look, because I wanted it to look like Lego instruction manual. It has a technical vibe to it, but also quite playful. I was able to do something similar. There was a lot of stuff that had been written about how to do that line rendering. This is based on edge detection babies, basically. It's not edge detection babies. Edge detection, basically. But you basically render everything to the screen and then you are looking for edges, which is basically where the - some value is changing abruptly, right? You say, okay, well, that's an edge, and then you draw a line wherever the edges are.

The value that's changing abruptly can trick what values are you looking at that are changing abruptly. You can just color, but then you obviously lose the actual edges of things that are a white thing that's the same color. You're not going to get an edge there. A common one that was done, which is what I did initially was to use the surface normals, which is basically, the direction that the surface is facing. That's one of the values, right? You can say, well, if the surface normal changes abruptly, then that must be the edge of something. I'll draw a line there. I'll use that as one of the edge detection values. That works. That works mostly fine, but I wasn't quite satisfied with it because there's a lot of places where, so say you have a thin cylinder, right? It's a small round cylindrical surface, right? The normals on that surface are changing constantly around that surface, right?

At a certain distance, from one pixel to the next, the normals has actually changed quite a bit. Then the renderer thinks, okay, that whole surface is just one big edge. It's like, every pixel is on an edge. It makes the whole thing dark, right? It makes the whole thing black. It looks a bit weird. There were some other artifacts that I was like, I thought it could be better. I had this idea of what if instead of using the normals, when you're modeling something in 3D, you can have two faces that are connected together. They can either share normals, right? In which case, they'll look smooth.

What happens when two faces share normals is that the normals will be average between the two surfaces at the place where they connect at the vertex. That's what makes things like a ball, or something looks smooth, even though it's actually made of these flat faces. Because the normals are gradually change over the whole surface. It makes it look smooth.

Then the other option is what you can do is where two faces connect, they can each have their own normal. That's what typically would happen with a sharp edge. If you have a cube, for example, the two faces with the two edges of a cube connect, those two surfaces will build each other inside of normal. Along one face, the normals will all be one value, and then they'll abruptly change a different value at a different face. I thought, what if you analyze the model and you work out which faces are all connected, or share their normals, right? You treat that as one surface and you give it an ID. I called it a surface ID.

Then if you have two surfaces that don't share any normals, then they're two separate surfaces. You want a line between those, because where those connectors going to be a sharp edge. Yeah, that's what I did. I basically wrote algorithm to just analyze the model and work out those surfaces and assign them a unique ID. Then I baked that ID into the mesh. Then the shader has access to that ID, and then it could use that as one of the values to work out at the shading edge then. That was so much more cleaner. It was like a revelation, because it was just like, everything was perfect. I could just have edges exactly where I wanted them to be. That was a big breakthrough.

Joe Nash: Yeah, that's really cool. I like that using the system to bake some metadata into the mesh approach. Well, I don't know if this quite describes the situation, but I find whatever I do in a game development is very tempting to get too caught up in the like, no, it should be a pure algorithmic, or physics driven system. Actually, sometimes it shops a metadata, or anything. That makes it work.

Ian MacLarty: Yeah. I mean, it was all automated, right? It was all automated. It's just a pre-processing step. That made it that it was automated. Although at the same time, when we were - now that we knew that this feature was there, we could sort of like, it was very easy to start and go, I want a line here. I'm just going to make this edge sharp. Then that will cradle on me. Kalonica, the 3D artist, she knew how that worked and she would use that to make edges where she wanted edges.

Joe Nash: Yeah, that's awesome. Yeah. I hadn't really thought about the fact, until you mentioned Sable. When I was thinking about so shade in the game, one of the first things that came to mind was Borderlands, but then, yeah, you've mentioned Sable. There is really something about -

Ian MacLarty: Borderlands works a different way. I think Borderlands works by an outline around behind objects. I think the way that typically works is you basically render everything twice. You render it once as just black say, but you make it slightly larger. Then you're into the other thing on top of that, so that then you get a black border. But it's a silhouette, right? You don't get all the edges and things. Then Borderlands uses basically, bake seem like lines into the textures as well. It's a very different way. Sable does use edge detection, but I think they're using normals. I'm not quite sure. I think I read they're using the normals. Yeah.

Joe Nash: Yeah. Whereas, where am I trying to fault what's going was? Yeah, something about desert games, games built in deserty terrain that like, to so shading. It seems to be the go-to style. The part of the reason why I was about rendering is that I guess, I mentioned before, of course, I'd seen your great thread about the rendering setup. I think that was 2022. The game was in early access for a fair while, you 1.0 as of the time recording, about three months ago, late last year, right?

Ian MacLarty: Yeah. It was just over two years it was in early access.

Joe Nash: Nice. You've developed heaps of games. You went for your projects page.

Ian MacLarty: Yeah. I mean, this is by far the largest. Yeah.

Joe Nash: I guess, how was that development process from making all these really small conceptual games to a commercial venture? How was that transition for you as a developer?

Ian MacLarty: Well, I've made commercial games before, but they normally take me about a year. Nothing I was ever - this was basically five years total time. I mean, I'm pretty glad it's out of early access now. Then I took a long break, and I'm just getting back into things now. I'm working on a new game, but I'm also working on an update for Mars. The thing with early access, and I mean, I think I had a really nice community, a really supportive community. But even, then there's still this pressure you have on yourself that you want to feel like you're constantly pushing out updates. It was hard to just take time off and just step away from it. I think during access was quite relentless in a way. Not because people were demanding updates, because I think more self-imposed really.

I think it was a bit finer. I had to work out, continually reminding myself that having fun making this and finding the things to do that I enjoy doing and to make the games, keep making the game in a way that I was having fun making it. That was something that I had to work at. Just working on it six to eight hours a day, not overworking myself.

Joe Nash: Sure.

Ian MacLarty: It was definitely a challenge. At the same time, it's a game where you could just keep working on it forever, because it's adding more and more toys to this big toy box. It's just a really a vessel for ideas. Because it's this open-ended sandbox game, there's so many ways you could add things to it. I never really got bored working on it, definitely. There's a lot of technical challenges, which I revel in as well.

Joe Nash: Yeah. Yeah, it definitely sounds like it. Yeah, speaking of that, I guess, sorry, early access development process and juggling, what people are asking for and what you want to build. I saw you had experimented with live streaming development a little bit. Particularly, I think you've got a vod up of live streaming, building people's feature requests, or trying to build features, feature requests. How did you find that experience?

Ian MacLarty: Yeah, I didn't actually do any live stream dev stuff. I did do some live streams, but they were more like, okay, so I was just playing the game, basically.

Joe Nash: Got it.

Ian MacLarty: Talking about things I wanted to add, or building - people would send in requests for things to me to build and I would try and build it in the game.

Joe Nash: Oh, that kind of building. I had completely misinterpreted the title. Okay. Yeah, yeah.  Cool. That's funny. That's even better.

Ian MacLarty: I've seen other people do live streams like, well, I've already did, what's it called? The game with a little car, with a squishy car.

Joe Nash: Squishy car.

Ian MacLarty: I've got a mental blank. He did parking garage.

Joe Nash: Oh, the parking garage charter game?

Ian MacLarty: No, it's a parking garage rally simulator game.

Joe Nash: Okay. Yes, I've also seen this one. Yeah. Yeah.

Ian MacLarty: Yeah, yeah. He's working on a cool new game now, just like a physics-based. It's called 4x4 in a Furniture Store. Just give credit. He does a lot of live streams and stuff. It's a great way to build a community. I do like to keep people updated in what I'm doing in the Discord and stuff.

Joe Nash: You mentioned working on a new game and possibly some updates to Mars First Logistics. Not to ask a horrible or good question on air, is there anything you want to share about that to potential listeners?

Ian MacLarty: I'm just working on a small update for Mars, which is mainly quality of life stuff and a few little additions and tweaks. Then, I do have an idea for a bigger update, which I might do later in the year, but no promises. I think this would be a cool thing to add, which might extend the longevity of the game. It did better than I expected. It did quite well. I was pretty happy about that. I feel like, I want to keep working on it for a little bit, but also at the same time, I do want to work on new projects. I've started working on something new, which is not in Unity. It's going to be in my own engine again, but it's a new engine, playing around on the foundations of that, which is a bit of a rabbit hole. I want to work a bit on that, but then if I have my time between that, working on a Mars update. Just taking it, not stressing too much.

Joe Nash: Yeah. Absolutely.

Ian MacLarty: I can take a bit of a breath now, and just like, yeah.

Joe Nash: That's awesome. I'm glad you have that space. Yeah. It's well deserved. It is a wonderful game. Well, I think that leads me to the end of my questions. I guess, is there anything about Mars that we've not covered that you'd love people to know about?

Ian MacLarty: No, I think we covered all the basics.

Joe Nash: Cool.

Ian MacLarty: I think, so with the new game, I'm like - it's quite borrowing a lot ideas from Unity, but then also from my experience from Amulet, things that I want from "engine." Which is really just a toolkit. There's so many great libraries, physics engines, like SDL3, which I'm using. SDL3 just came out last year, I think.

Joe Nash: Oh, nice.

Ian MacLarty: It's just really cool GPU layer, which they have now. It provides an abstraction on GPUs, which I never had before. I'm using that. It's really great. I'm using Rust quite a lot.

Joe Nash: Oh, that's exciting.

Ian MacLarty: Yeah. I have a backbone in programming languages. My last was -

Joe Nash: That surprised me.

Ian MacLarty: - doing research on a programming language at [inaudible 0:46:32] called Mercury.

Joe Nash: Amazing.

Ian MacLarty: It's a bit more esoteric. Has a lot in common with Rust, the safety emphasis and discriminant unions, which in Rust they call the inus, but that style of type system I'm very familiar with. Yes, the language that has discriminant unions that has a lot of traction as well is just amazing. Yeah, just the uniqueness systems and things like that. Rust is doing a lot of cool stuff. It's not perfect. It is quite refreshing. It's quite surprising to me that a language with some very different features is taken off so much. It's quite hard to me, I think, that is becoming mainstream now.

Joe Nash: I was a big Haskell nerd. Much like you, also did the bit of language research around Haskell. I look at Rust every day and I'm like, we've made it. We're out of obscurity, right? Yeah.

Ian MacLarty: Just give me a good garbage collector, please. I don't hate garbage collectors. It's just what came to be.

Joe Nash: But they are controversial for game devs, especially.

Ian MacLarty: I know. I know. I think it's slightly misinformed. Anyway, I could talk for a long time about that.

Joe Nash: Well, I'll spin off a language design, a new podcast coming to a podcast place near you. Just briefly on the Rust for me. Have you tried the - I forgot what it's called. That's terrible. The Rust game engine.

Ian MacLarty: Oh, Bevy.

Joe Nash: Yes. Bevy. That's the one. Have you played a bit of?

Ian MacLarty: I did download it and tried the examples. It is sort of like not - using a bit of a static flux, it's not like meltdown. It is quite a big engine, and has a way that it's all very ECS oriented. Whereas, I want something that's a little bit more - I just want to, again, loop and just draw some stuff.

Joe Nash: You want the minimum amount of wrapper you need for the games you want to make, right?

Ian MacLarty: Yeah. Exactly. Yeah, yeah, yeah. Also, there's definitely something to be said for tools that you've made yourself, even though it's a bit of investment making them. Once they work the way you want, it's like, it's so liberating, because you know exactly how they work. You can immediately fix anything you need to fix. I think I'm optimistic that maybe this can be a foundation of future games. The Lua stuff was really, really good for what I was doing. Obviously, Lua has - it's an interpreted language, so there's some simulation stuff I want to do in this new game that I just wouldn't be able to. I'd want to write it in a language Rust, or, C, or something like that.

Joe Nash: Yeah. That's really cool. If we could do a bizarre amount of game devs to write their own engines, actually, but the one that came to mind because you're talking about SDL is this electronics folks, like they to this day are still using their SDL2 game engine, because they make games of a similar paradigm in it. They've got tools that they want.

Ian MacLarty: Yeah. Once you have something works, it's just like, you know, and you have a way of, yeah, a process. It would be really nice to have something that's mine, that I'm not relying on some big company that could get bought out of.

Joe Nash: Have a big public snafu about a year ago also.

Ian MacLarty: Exactly. Yeah, exactly. It makes me nervous. I'm just like, yeah, it'd be so nice to have something. It's quite expensive as well. Yeah. I think -

Joe Nash: That makes sense.

Ian MacLarty: - that's what I'm kind of - and I have a bit of a luxury. I have some time now to do that. I think I'm trying to lay the foundations for something. Obviously, I'll still be working Unity for Mars and all that. Yeah.

Joe Nash: Yeah. But, I mean, with your computer science background as well, it's satisfying to build level tools, right? Like structures, the hardcore programming interest.

Ian MacLarty: Yeah. I think I have enough experience that I can - I know when I'm over-engineering, or getting lost in the weeds. At the end of the day, I want to make a game. That's what I'm doing. I'm not making an engine. I'm making a game. I could just make the bits that I need for the game, but then hopefully, I can build on that data.

Joe Nash: Awesome. Well, and I think that leaves us to a good place. Thank you so much for your time today and for telling us about your game and your work. It's wonderful.

Ian MacLarty: Thank you for having me. It's great telling.
