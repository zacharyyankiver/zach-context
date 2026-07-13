---
title: "DSI - Upgrade Alignment (Raw Transcript)"
date: 2026-07-13
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Christian Bieneck, Zachary Yankiver, Mitch Goudy, Konstantin Shtondenko, Michael Pineiro]
customers: []
topics: [design-system-import, exo-upgrade, migration, coded-components, composite-components, product-scoping]
status: raw
confidence: high
---

# DSI - Upgrade Alignment (Raw Transcript) — 2026-07-13

Source file: `Meeting Notes Context/Operations/DSI - Upgrade Alignement 7-13.txt`

See summary: [`../summaries/meetings/2026-07-13-dsi-upgrade-alignment.md`](../summaries/meetings/2026-07-13-dsi-upgrade-alignment.md)

---

09:00:38 --> 09:00:40
Christian Bieneck: Alright, I guess?

09:00:41 --> 09:00:44
Zachary Yankiver: Monday.

09:00:44 --> 09:01:01
Christian Bieneck: Monday… Monday is typically interesting, but I think, yeah, it's… it's fine. I'm… things are progressing, and I think, you know, it's sometimes… there are these weeks where you're like, our lives, what are we doing, what's the goal, I don't know, and then there's these weeks where on Monday it's obviously, oh, that's…

09:01:01 --> 09:01:07
Christian Bieneck: That's a plan. That doesn't sound too bad. And then it's like, oh, we can go in that direction as well. And it's like.

09:01:04 --> 09:01:06
Zachary Yankiver: Yeah.

09:01:07 --> 09:01:12
Christian Bieneck: Up and down, and up and down, especially with this old XO world, it's…

09:01:12 --> 09:01:15
Christian Bieneck: It's it's a ride.

09:01:14 --> 09:01:29
Zachary Yankiver: Yeah. It's been quite stressful on my end with the getting ready for Prod Dev Summit and BRDs and all that. It's just been that piled on with everything else.

09:01:28 --> 09:01:32
Christian Bieneck: Ah, yeah, on August, yeah. Are you in Berlin as well, actually?

09:01:32 --> 09:01:34
Zachary Yankiver: I'm sorry?

09:01:33 --> 09:01:37
Christian Bieneck: Are you then coming to Berlin as well?

09:01:36 --> 09:01:46
Zachary Yankiver: Yeah, and I'm taking a week off before, and doing some travel with my family, and then bringing them with me to Berlin, so it's, like, extra stress.

09:01:44 --> 09:01:46
Christian Bieneck: Oh, nice.

09:01:47 --> 09:01:52
Christian Bieneck: When is it? Is it the first week of August, right? Yeah.

09:01:48 --> 09:01:49
Zachary Yankiver: It'll be nice.

09:01:50 --> 09:01:52
Zachary Yankiver: Yeah.

09:01:52 --> 09:01:58
Christian Bieneck: Got it, save the date, I see that already. Alright, August 3 to 7.

09:01:58 --> 09:02:00
Christian Bieneck: It is.

09:02:01 --> 09:02:02
Christian Bieneck: Cool.

09:02:02 --> 09:02:04
Zachary Yankiver: Yeah.

09:02:03 --> 09:02:06
Christian Bieneck: Looking forward for sure. How's it going, Mitch?

09:02:05 --> 09:02:08
Mitch Goudy: Hey! Good, how are you two?

09:02:07 --> 09:02:09
Christian Bieneck: Good morning, probably.

09:02:08 --> 09:02:12
Mitch Goudy: Yeah, probably. Yeah.

09:02:10 --> 09:02:13
Christian Bieneck: How late is it on your end?

09:02:11 --> 09:02:13
Zachary Yankiver: Yeah, okay.

09:02:12 --> 09:02:16
Mitch Goudy: Uh, it's 9 o'clock, so… medium.

09:02:13 --> 09:02:14
Zachary Yankiver: Let's see.

09:02:13 --> 09:02:14
Christian Bieneck: Or early.

09:02:14 --> 09:02:24
Christian Bieneck: Ah, it's fine. 9 is fine. It's not too bad. You know, it's not 7 or something like that. So, sorry, sorry for, for, um…

09:02:16 --> 09:02:17
Mitch Goudy: Yeah.

09:02:17 --> 09:02:19
Mitch Goudy: Yeah.

09:02:17 --> 09:02:19
Zachary Yankiver: Awesome.

09:02:19 --> 09:02:20
Mitch Goudy: No.

09:02:20 --> 09:02:23
Mitch Goudy: Yeah, 7, I complained.

09:02:24 --> 09:02:40
Christian Bieneck: that we are kind of the first meeting that you have, probably, so apologies to that, and maybe so short notice from your end, but, you know, it's time zone. Hi, Konstantin. But I think we wanted to still quickly align.

09:02:35 --> 09:02:36
Konstantin Shtondenko: Okay.

09:02:40 --> 09:02:52
Christian Bieneck: on maybe a couple of discussions that we had from our end, and eventually how, you know, things have been developing regarding the whole dependency of DSI and migration eventually.

09:02:52 --> 09:03:07
Christian Bieneck: And, uh, I think we came to a current understanding. I just wanted to hear your perspective on how we can interact kind of further, especially looking forward to a potential, um…

09:03:07 --> 09:03:23
Christian Bieneck: uh, was it a joint sprint review? No. Was it a guest sprint? Uh, sorry, I missed the word. Uh, for one, uh, one of, uh, your engineers or more, um, to kind of align a little bit closer. So, uh, why are we here? Because I think.

09:03:23 --> 09:03:42
Christian Bieneck: you know, as part of migration, we at some point started to understand more and more that, hey, you know, it's actually quite important to understand the customer's codebase in order to actually successfully suggest them an upgrade. And we always started from the content type model, saying, okay, let's look at the current setup and try to understand how we can migrate.

09:03:42 --> 09:04:00
Christian Bieneck: And then you folks came alongside with DSI, and we tried to integrate that, but at least as part of that learning, I think we had that discussion, it was… it's not working as expected, because it's maybe too low level, it's not really reflecting the actual codebase of the customer, it's not really showing how.

09:04:00 --> 09:04:05
Christian Bieneck: The current legacy content type model is actually connected to the front-end code.

09:04:06 --> 09:04:19
Christian Bieneck: Um, so… which is kind of… we had a little bit of a discussion on, hmm, maybe we need to understand more deeply how customers… how the actual, you know, front-end code is eventually implemented, and we thought maybe we can align.

09:04:19 --> 09:04:37
Christian Bieneck: I think as part of discussions that we had, uh, one of our engineers do some lightweight, uh, POC, uh, end of last week to understand, kind of, how far we can come. Um, I think we are currently at the position where we most likely, from a product perspective, don't think it makes sense to couple us too hard to each other.

09:04:37 --> 09:04:52
Christian Bieneck: eventually, because I think we think that the problem space that we're tackling right now, at least that's our assumption, are quite different, because if you think about DSI, it might be more suited for creating.

09:04:52 --> 09:05:10
Christian Bieneck: XO projects from scratch, because then you can really build it up all around your design system components, and build up the XO, and really make, you know, maybe use the full power of flexibility of XO, whereas we are coming from existing, so not net new, more or less existing projects, and we need to understand, okay, how is.

09:05:10 --> 09:05:25
Christian Bieneck: almost data being used in order to suggest, okay, what is a good transition? So it's kind of almost like a different problem subset, which, uh, helps, kind of, from our side, eventually we need to not only understand almost, like, how.

09:05:25 --> 09:05:36
Christian Bieneck: how components are structured, but as well as how data is used, and how the rendering eventually of a webpage eventually is happening to suggest a certain.

09:05:36 --> 09:05:41
Christian Bieneck: Yeah, Migration, that potentially suits the, uh, kind of customer.

09:05:38 --> 09:05:40
Konstantin Shtondenko: Yeah, uh…

09:05:40 --> 09:05:50
Konstantin Shtondenko: Maybe even, like, what you're rewriting in your codebase, like, maybe you need to change some things before you bring in, like, an escorted component.

09:05:44 --> 09:05:45
Christian Bieneck: Yeah.

09:05:50 --> 09:06:05
Christian Bieneck: Exactly. So which, which kind of, I think the big probably, I would not say pivot, but I think, yeah, it's maybe is, or like understanding that we have right now, we actually don't need to start at the content type model. We always need to start at code.

09:05:50 --> 09:05:52
Mitch Goudy: Mm-hmm.

09:06:06 --> 09:06:21
Christian Bieneck: Because that's… that's where kind of where the truth lies in the sense of what components do you have, how data is used, which kind of gives us the… the better information on how we can create an XO experience around that, and where to eventually link the relevant content data from.

09:06:21 --> 09:06:29
Christian Bieneck: Um, which means it becomes, as well, for us, a very core pillar. Um, hence…

09:06:29 --> 09:06:42
Christian Bieneck: our current assumption is we probably shouldn't tie us too much together, like, I… like, the different use case in the sense of net new project versus migrating might be a good product distinction, but we still believe there might be some potential on…

09:06:42 --> 09:06:59
Christian Bieneck: a shared solutioning, because we have similar, like, engineering problems, more or less, right? Again, access to code, analyzing that, blah blah blah, with a different goal, but kind of, I guess, the techniques might still be the same, and that's, I think, our current understanding where we might benefit from a.

09:06:59 --> 09:07:18
Christian Bieneck: uh, you know, a guest script or something like that to understand, okay, what are the learnings, what can we learn from each other in order to succeed in both of the separate goals. So that's, I think, our current understanding, and I think we wanted to have that short swing to align. Does that match? Does that make sense? And if so, can we go ahead? Like, how would a good.

09:07:18 --> 09:07:22
Christian Bieneck: Uh, you know, joint effort could look like.

09:07:20 --> 09:07:33
Konstantin Shtondenko: Uh, Chris, I'll just add, uh, one point from me is, like, from… from our perspective, what we learn in pilot upgrades is the DSI tool as is.

09:07:33 --> 09:07:49
Konstantin Shtondenko: Probably works for a project where you're using off the shelf design system, something that's never been tightly coupled to Contentful. It's really like buttons, containers, flex boxes and things you could use in any web project.

09:07:49 --> 09:08:05
Konstantin Shtondenko: that works totally fine. You can review it, like I said, the same amount of components to review. You roughly know, even by just looking at the name, what this thing is, right? And what we've seen is, like, when you're trying to import a new…

09:08:05 --> 09:08:21
Konstantin Shtondenko: give it as a code base, a front-end project, like contentful.com, then DSI tool is just not cutting it, because, like, how… how can I review 400 components that are, like, really… with really long, confusing names?

09:08:21 --> 09:08:22
Konstantin Shtondenko: And, like…

09:08:22 --> 09:08:29
Konstantin Shtondenko: So basically, our point is, it seems like DSI tool started with design system.

09:08:29 --> 09:08:45
Konstantin Shtondenko: import, and you shouldn't just try to absorb any code base, because, like, yeah, uh, like, it's not where the project is right now, and, and, like, you're gonna be doing basically the same thing we're doing right now.

09:08:45 --> 09:08:49
Konstantin Shtondenko: So, maybe it makes sense to just, um…

09:08:49 --> 09:09:01
Konstantin Shtondenko: split the toolbox. Like, if you have an existing project with just a simple design system, or if you bring in a new design system and building on top of it with XO, use a DSI tool.

09:09:01 --> 09:09:16
Konstantin Shtondenko: if it's a code base, uh, like Contentful.com, I would even argue, maybe, as a first step of your tool, if you see someone has 400 components that look like, oh, it's a, like.

09:09:16 --> 09:09:31
Konstantin Shtondenko: something fishy here, it doesn't look like a usual, like, same design system. Maybe you should say, hey, it looks like you're trying to work with an existing project, and there's a better tool for that, is the…

09:09:31 --> 09:09:40
Konstantin Shtondenko: upgrade tool. So maybe this is, like, intentionally you're not trying to do this because you know it's not, like, it's not a tool for the job.

09:09:40 --> 09:09:41
Mitch Goudy: Hmm.

09:09:42 --> 09:09:43
Zachary Yankiver: Okay.

09:09:43 --> 09:09:54
Zachary Yankiver: Um, you said that you had one of your engineers, like, going through it and, like, doing some sort of gap analysis. Was there any documentation related to that, so we can just, like, see?

09:09:53 --> 09:09:59
Christian Bieneck: Uh, not yet. So, what do you mean, gap unless from the DSI, or from… what do you mean?

09:09:55 --> 09:09:57
Zachary Yankiver: Okay.

09:09:58 --> 09:10:08
Zachary Yankiver: Uh, you said that, like, towards the end of last week, one of your engineers was, like, trying to leverage the design system import to meet your use case.

09:10:05 --> 09:10:18
Christian Bieneck: No, no, like, we eventually went from scratch and said, okay, how would that look like if we would analyze an existing codebase towards the dimension and needs that we need in order to determine a good…

09:10:18 --> 09:10:26
Christian Bieneck: eventually a good migration and a good upgrade. And there are kind of different questions that we need to ask, right? Because there's, as well.

09:10:26 --> 09:10:36
Christian Bieneck: Now, you can imagine, um, you start by analyzing DSI components and try to understand to bring them in. We have, as well, problems of.

09:10:36 --> 09:10:52
Christian Bieneck: Um, how, how do we model it best to use existing and upcoming XO features, dynamic collections, dynamic layouts, uh, in general, like dynamic experiences, other stuff, right? So, and, and we need to understand just looking at code-based patterns.

09:10:52 --> 09:11:07
Christian Bieneck: okay, what are the… what… how is a good XO model set up, actually? How does it look like to replicate what you're actually doing in code? Which is not necessarily… like, which is, to me, a different task when bringing design system components and build, kind of, your system around that.

09:11:07 --> 09:11:14
Christian Bieneck: Um, so there's… there's almost, like, a different… a little bit of a different aspect around it, which is, um…

09:11:14 --> 09:11:20
Christian Bieneck: Um, yeah, what I mean is, like, we have more and more the feeling that.

09:11:20 --> 09:11:31
Christian Bieneck: putting both of the topics in one basket might, kind of, be too much from a product perspective and dilute a little bit, kind of, the focus areas. You know what I mean?

09:11:30 --> 09:11:43
Zachary Yankiver: Yeah, it seems like we're going to miss the mark on one side or the other if we just leverage the design system import for the upgrade.

09:11:40 --> 09:11:43
Christian Bieneck: I mean, yeah.

09:11:43 --> 09:11:45
Christian Bieneck: So, I think…

09:11:45 --> 09:11:55
Christian Bieneck: Yeah, that's why I think, like, we probably need to think about what type of use cases do we have from customers, which situations are they in, and they either start from scratch.

09:11:55 --> 09:12:07
Christian Bieneck: plain new, or they're gonna upgrade. An existing legacy codebase, current implementation, yada yada. And both of them, in my mind now, require different.

09:12:07 --> 09:12:23
Christian Bieneck: a different… a different tool, almost, because you're actually analyzing different data. If you… if you start from scratch, you want to have your… your whatever front-end setup somehow represented, but you're not using any data yet. You're not… you don't have a legacy content type integration, whatnot. You're just saying.

09:12:23 --> 09:12:38
Christian Bieneck: those are the components, I want to have them represented, now I want to build my page, you build your custom rendering engine around it to eventually get a kind of a rendered experience, and then render all the components based on the title, so you kind of build it from scratch, whereas.

09:12:38 --> 09:12:58
Christian Bieneck: from our end it already exists everything exists you have the the hard coupling between the old content content type Legacy model where you get I need to resolve a lot of data you then try to build it whatever code base you have and it might not be design system at all like it might not even exist after all or or maybe just in that code base to a degree.

09:12:58 --> 09:13:20
Christian Bieneck: And and then we need to understand eventually, how is that data used like? Does that here now mean it's a static usage? Is that a dynamic page based on for block article? Are these kind of collection entities like? There's a lot of Xos, very Xo related questions eventually, that just looking from the design and system report is.

09:13:20 --> 09:13:33
Christian Bieneck: it will not tell us, like, we will not be able to explicitly suggest a good model. Hence, I think, since it's different tasks, I'm not seeing necessarily.

09:13:33 --> 09:13:50
Christian Bieneck: I mean, maybe in the future we can bring both under one hood, but let's say, focus-wise, maybe it's better to not couple us too much now, and rather have eventually both of the teams solve the exact problem, and then figure out maybe later how to bring it together. I'm not sure, like, that's… that's kind of just…

09:13:48 --> 09:13:49
Zachary Yankiver: Yeah.

09:13:49 --> 09:13:51
Zachary Yankiver: What…

09:13:51 --> 09:14:08
Zachary Yankiver: So, I feel like these are, like, polarized perspectives on, like, the customer use case, but what about, like, the overlapping use case, where they might have their front end and code that's using the content model and has the data structure, but they also have a design system that's.

09:14:08 --> 09:14:16
Zachary Yankiver: powering that. Do we? Do we see a world in which in that case we want to combine the 2 solutions.

09:14:16 --> 09:14:24
Christian Bieneck: I… it's a good question. So, I think, based on the discussion we had, I think, well, how I would currently model the world is…

09:14:24 --> 09:14:30
Christian Bieneck: Um, or maybe how we can see it from a tech stack, if you're a developer, what are the tasks that you need to do?

09:14:30 --> 09:14:34
Christian Bieneck: You curr like in in part of an upgrade. So.

09:14:34 --> 09:14:49
Christian Bieneck: We are actually accessing Contentful legacy like delivery API to get entry data. So it's all about data fetching. That's one step. When you fetch the data, it's about data assembly or distribution in your code, so to say.

09:14:49 --> 09:14:58
Christian Bieneck: And then it's about rendering. So rendering the data that you have to create some sort of web page, right? So it's fetching…

09:14:58 --> 09:15:13
Christian Bieneck: distribution rendering. And if you would then, you know, say, in that case, what you said is, I think from our perspective, the first stage that we want to get right is that the data fetching part.

09:15:13 --> 09:15:21
Christian Bieneck: It is something that we allow our tools to, like, our upgrade tool, to eventually, um…

09:15:21 --> 09:15:23
Christian Bieneck: be, be, be possible.

09:15:23 --> 09:15:38
Christian Bieneck: So it might even be that we don't wanna change the rendering part, so to say, the front end part, because we don't want that to change all your components and remove components because you can now go way deeper and atomic. That's a decision that's kind of pretty heavy to do.

09:15:38 --> 09:15:57
Christian Bieneck: You could as well say, okay, we start just optimizing the data fetching part, so we understand your current setup, and we replicate that setup eventually, so that you, you know, can configure whatever you have, and you optimize the data fetching so that you only have one call, and then you distribute the data to the components that you have.

09:15:57 --> 09:16:12
Christian Bieneck: kind of where eventually the data is passed in its first principle. The second part, what you meant is actually adjusting the rendering, meaning I completely unpack how we do your front end, and you can do it now atomic.

09:15:58 --> 09:15:59
Zachary Yankiver: Bye.

09:16:01 --> 09:16:02
Zachary Yankiver: Yeah.

09:16:08 --> 09:16:10
Zachary Yankiver: Wow.

09:16:12 --> 09:16:28
Christian Bieneck: Which is… something that we definitely need to understand if that's actually what they want, because there's a couple of quirks with XO in it as well. And so that's why I think we come more from the data fetching side, where you come more from the rendering side. And I think that's probably…

09:16:28 --> 09:16:35
Christian Bieneck: at some point in the middle, we meet, yes, but I'm not sure if we should already meet. That's kind of, I guess, the main question.

09:16:34 --> 09:16:37
Zachary Yankiver: Yeah, I'm just trying to…

09:16:39 --> 09:16:50
Zachary Yankiver: So, in that use case, you know, they're doing the data fetching from the, you know, the upgrade workflow, but then…

09:16:50 --> 09:17:05
Zachary Yankiver: Once the components need to be rendered into the visual experience, are, are you like still, what, what, what are you using to, to understand what the, what are you gonna be using to understand what those components are and how to render, render them?

09:17:06 --> 09:17:24
Christian Bieneck: I think that's something that we need to look into, but it's eventually… we will look into the routing system of a page, right? Because you can easily say, is that a static URL, or it's most likely a static landing page? Okay, this is how we might need to model it in XO.

09:17:24 --> 09:17:41
Christian Bieneck: Is this a parameterized URL, or most likely it's maybe some blog page URL, or something like that? And then you need to structure it differently. Then you can go down the tree eventually, and that's something that we high-leveled it, and really trying to understand, okay, what type of pages are we actually looking at?

09:17:41 --> 09:17:58
Christian Bieneck: Um, as well as kind of the… the whole upgrade progress… process is maybe anyway very partial, so we actually want to upgrade one page at a time, one… one thing at a time, and not everything at once. So, we need to really understand almost, like, how your website is structured to understand how we can meaningfully.

09:17:58 --> 09:18:19
Christian Bieneck: step by step, partially migrate parts of that web page over to your existing thing, like not everything at once. And then maybe if I'm starting, let's say, with static, maybe it's just the FAQ page that I want to do. So how do I identify all the related entries that are based on that? What type of components do I need to create based on how that is structured? Do I have? Do I maybe still need a collection.

09:18:19 --> 09:18:38
Christian Bieneck: data assembly? How do I need multiple data binding sets, eventually, or to understand, kind of, certain aspects? So, there's a lot of very XO-specific questions that we need to answer, in the sense of trying to understand what a good model, maybe, for XO looks like. So, it's.

09:18:38 --> 09:18:45
Christian Bieneck: way more as well on the schema creation side. And that is not purely retrievable from the design system.

09:18:45 --> 09:19:02
Christian Bieneck: Right, the design systems are just components that are there, but that doesn't necessarily tell me anything about how I should structure a page so that it can easily upgrade towards XO, or to have a better setup for XO. That requires way deeper analysis of the code.

09:19:02 --> 09:19:17
Christian Bieneck: And I'm not sure if we should overlap that with DSI too much, because then it's actually going in a different direction, if you know what I mean. If we have an example as well, that knowledge, we as well are well better suited to potentially tell the customer, hmm.

09:19:17 --> 09:19:33
Christian Bieneck: We see there's DSI, here's the potential optimization. Like, we haven't talked about composite components yet, right? Because when you start from scratch, when you say you import only design system, what you're talking about is composite components.

09:19:33 --> 09:19:47
Christian Bieneck: Right, so you assemble everything together with these coded components, which are just view fragments, or, like, design system components, and you then bind relevant content to it, you do some adjustment, and everything is eventually a composite component.

09:19:47 --> 09:20:02
Christian Bieneck: Whereas we start most likely from the code component side. So it's, again, two sides to the problem. And at some point, we need to meet in the middle, but I think we need, you know, it might be too early to join, to couple those things too early.

09:20:02 --> 09:20:04
Christian Bieneck: If you're getting all I mean.

09:20:05 --> 09:20:20
Zachary Yankiver: Yeah, that's fair. I just want to make sure — I mean, that's all part of the analysis you and your team have been doing is I just want to make sure that you're not reinventing the wheel and can leverage what we've built for.

09:20:20 --> 09:20:22
Zachary Yankiver: Being able to…

09:20:21 --> 09:20:36
Christian Bieneck: And that's a little bit what I mean. I think product, I'm talking more on product level right now. On engineering level, it might look different, right? Because there's still certain patterns to analyze the code base to do certain things. Maybe there's common CLI patterns, whatever.

09:20:36 --> 09:20:52
Christian Bieneck: That's definitely where I think we should talk about and get the engineers together to understand, to not reinvent the wheel. But just from a product perspective is, I think, something where we maybe think we shouldn't couple us too much, so that we are not waiting for DSI to.

09:20:52 --> 09:21:01
Christian Bieneck: bring some magic function, whereas we might just need to pivot fast in a complete different direction. I think that's kind of the call-out that we're having.

09:21:01 --> 09:21:05
Christian Bieneck: Yeah, Konstantin, am I talking my off?

09:21:03 --> 09:21:22
Konstantin Shtondenko: No, and also, like, so we don't break your thing, like, trying to make it work for a different use case. Like, our realization was, like, even though on paper this looked like related things, like, both in the code base, both trying to bring useful things out of the code base.

09:21:07 --> 09:21:08
Christian Bieneck: Yeah.

09:21:09 --> 09:21:11
Zachary Yankiver: Mm-hmm.

09:21:22 --> 09:21:36
Konstantin Shtondenko: We actually figured we are looking at different useful things in the codebase, and it just doesn't make sense to break DSI for the current use case to make it work for the migration use case.

09:21:36 --> 09:21:39
Zachary Yankiver: Yeah, that makes sense to me.

09:21:42 --> 09:21:57
Konstantin Shtondenko: Yeah, it will, like, we need to figure out how do we go to market with this, because if we got confused and thought that this is a tool to use, customers might also have this idea, and, like, we need to really steer them towards.

09:21:57 --> 09:22:02
Konstantin Shtondenko: when to use DSI and be successful with it, when to use upgrade tool and be successful with it.

09:22:01 --> 09:22:07
Zachary Yankiver: Yeah. Do you have a replacement designer yet on your team too? Because I feel like…

09:22:07 --> 09:22:08
Konstantin Shtondenko: Josh.

09:22:07 --> 09:22:10
Zachary Yankiver: Okay, so yeah, then we need to also…

09:22:10 --> 09:22:26
Zachary Yankiver: confirm with, like, Josh and Aaron, just, like, from, like, the experience perspective, how do we make sure that, like, it's very clear, based on where they are in EXO, or what they're doing, um, which tooling needs to be leveraged, um.

09:22:26 --> 09:22:40
Zachary Yankiver: from that user experience perspective, but also, yeah, from a documentation… like, whatever we can do to, like, make sure we can define those, and then lead one product to another if we have to in the process, I think…

09:22:40 --> 09:22:45
Zachary Yankiver: Makes a lot of sense, but I do think, like, there still is, like.

09:22:45 --> 09:22:52
Zachary Yankiver: Some overlapping use case there that we need to… we need to be aware of and make sure that, like, if…

09:22:52 --> 09:23:04
Zachary Yankiver: yeah, they're going through the upgrade approach, but they do have, like, a set design system. How do we make sure that, like, we can get those atomic pieces as part of that process as well?

09:23:05 --> 09:23:07
Zachary Yankiver: And do they just do both?

09:23:06 --> 09:23:19
Christian Bieneck: Yeah, it depends on what you want to… it depends on what the goal is, right? Because that's a bit what I mean, like, I think from our end, we will focus on having a successful migration, mainly focusing on the data fetching and using part.

09:23:18 --> 09:23:19
Zachary Yankiver: Mm-hmm.

09:23:19 --> 09:23:39
Christian Bieneck: So you, like, replicate what the customer has. What you're talking about is then going one step further, almost, like, and changing the way how a website is rendered. And that's… that's more destructive, so to say, because you need to actually change the code base, right? So you can't just incorporate the design system components, and then what? Like, if there's no…

09:23:39 --> 09:23:52
Christian Bieneck: rendering implemented on the other side, you… you're stuck with components that you actually cannot use. So you need to… you need to… you need to come somehow bind them in a way that it's, uh… that it makes sense, and it is a bigger task.

09:23:43 --> 09:23:45
Zachary Yankiver: Mm.

09:23:52 --> 09:24:06
Christian Bieneck: definitely something that we want to look into as part of understanding how we can create composite components. And I think that's the part when we are… when we kind of… when we're there, that we most likely to then not… can talk again, how we can potentially couple them together.

09:24:06 --> 09:24:16
Christian Bieneck: if we detect design system stuff, uh, but that might not be a given after all, right? So, like, we need to… we need to slowly iterate towards it. That's… that's eventually my point.

09:24:14 --> 09:24:28
Zachary Yankiver: what what happens in the use case where I've gone through the upgrade. I've got like my FAQ, and I've got my like web landing page already. And now I wanna.

09:24:28 --> 09:24:35
Zachary Yankiver: Create a template off of those things, and then reuse those components and build a different type of page.

09:24:35 --> 09:24:40
Zachary Yankiver: Based on, like, what you're projecting to do via the upgrade.

09:24:40 --> 09:24:59
Zachary Yankiver: are they going to be able to reuse and create a template with those components that came through that workflow, or are they going to now have to, like, after the fact, go through a design system import and bring in those components? I'm trying to understand, like, what that, like, next step looks like after that page is brought in.

09:25:00 --> 09:25:02
Zachary Yankiver: And they want to create something net new.

09:25:02 --> 09:25:14
Konstantin Shtondenko: After they did the first page, they will have components created in the environment, so yeah, they can create a new template out of those components and assemble them differently.

09:25:12 --> 09:25:14
Zachary Yankiver: Okay, so…

09:25:14 --> 09:25:26
Christian Bieneck: But that might not be design system component. A design system is kind of the lower level. There might be some components that are in the middle layer eventually that combine multiple design system coded together.

09:25:26 --> 09:25:27
Konstantin Shtondenko: It's like.

09:25:26 --> 09:25:30
Christian Bieneck: Right. So the level of detail, how deep we want to go.

09:25:27 --> 09:25:32
Konstantin Shtondenko: molecular organisms level things.

09:25:30 --> 09:25:48
Christian Bieneck: Yeah, like, I think we need to let the customer decide how deep they want to go, right? Because it's, like, it's not ultimately on us to decide. There might be, and that's a little bit what I mean, if you think about creating front end, you cannot just create dynamic experiences.

09:25:48 --> 09:26:03
Christian Bieneck: just on, on, on picking back those atomic things. Most likely you have groups of atomic things with some Javascript defined that describe as well a behavior in this, in this type of section. And this always needs to be a coded component. There's no way around it.

09:26:03 --> 09:26:21
Christian Bieneck: Which means the only use case where you really just truly use design system components to create a page is pure static pages. In the moment where you create some sort of behavior across multiple of these things, you need to already make a coded component over that.

09:26:21 --> 09:26:38
Christian Bieneck: To me, it's a bit the decision on the customer, how they want to provide their page, how they want to have editors editing their page, how deep they want to go. And we need to provide tools that allow us, eventually, in that spectrum of world where they're in, to replicate it in a way that they think they want to operate on.

09:26:37 --> 09:26:39
Zachary Yankiver: Okay.

09:26:41 --> 09:26:53
Zachary Yankiver: Yeah, this all makes sense. And I'm I'm I think it based on this. It makes sense like to split the initiatives, I guess. Next steps there like, how do we?

09:26:53 --> 09:26:54
Zachary Yankiver: Start.

09:26:54 --> 09:26:58
Zachary Yankiver: Decoupling, um, and making sure that…

09:26:59 --> 09:27:02
Zachary Yankiver: That isn't the expectation.

09:27:08 --> 09:27:10
Mitch Goudy: Uh, sorry, what do you mean, Zach?

09:27:09 --> 09:27:17
Zachary Yankiver: Um, I just want to make sure, like, now if the upgrade team is going to go and build out their own solutions.

09:27:17 --> 09:27:19
Zachary Yankiver: Um…

09:27:19 --> 09:27:29
Zachary Yankiver: there's already a lot of documented, like, dependency. Do, like, do we have to go and start decoupling and communicating? Like, what do we have to do to make sure that.

09:27:29 --> 09:27:44
Konstantin Shtondenko: Yeah, I'm actually writing new PRD this week, where I could actually explicitly say that DSI is not a dependency, and we're going to distribute it in the leadership to, like, update them on the current state, current thinking, and current scope.

09:27:36 --> 09:27:37
Zachary Yankiver: Okay.

09:27:42 --> 09:27:48
Zachary Yankiver: Okay, yeah, and get their take on it, too, and make sure that they're on board. Makes sense.

09:27:48 --> 09:27:49
Konstantin Shtondenko: Mm-hmm.

09:27:48 --> 09:28:01
Zachary Yankiver: Okay, and then from there, depending on what the outcome is, we can start, like, pulling out, like, the tasks out of Asana, if we need to, to make sure, like, that's not called out as a dependency, right?

09:28:01 --> 09:28:03
Zachary Yankiver: Okay.

09:28:02 --> 09:28:03
Christian Bieneck: Mmhm.

09:28:02 --> 09:28:09
Konstantin Shtondenko: Michael, can you speak a little bit about your chat message? Can you explain what it's about?

09:28:09 --> 09:28:19
Michael Pineiro: Yeah, I jumped in a little bit late. Apologies. I think I just recently got added to this meeting, so I missed the first half of it.

09:28:19 --> 09:28:23
Michael Pineiro: Uh, so I didn't catch everything you guys were saying, but, um…

09:28:23 --> 09:28:28
Michael Pineiro: currently, as I'm sure you know, DSI doesn't import.

09:28:28 --> 09:28:38
Michael Pineiro: components at all based on their relation to other components, um, i.e, like, coded components, uh, and so…

09:28:38 --> 09:28:42
Michael Pineiro: Uh, the past week, um, we've been doing work to.

09:28:42 --> 09:28:44
Michael Pineiro: Add.

09:28:44 --> 09:28:50
Michael Pineiro: The ability for a component to have a hierarchical relationship, and then, uh…

09:28:50 --> 09:28:55
Michael Pineiro: be extracted into a coded component in Contentful.

09:28:56 --> 09:29:02
Christian Bieneck: I didn't quite get the coder component part, because I'm assuming whatever you imported will always be coded?

09:29:04 --> 09:29:14
Michael Pineiro: Yeah, but before we… I guess before the way the DSI tool was working, we were flattening the…

09:29:14 --> 09:29:18
Michael Pineiro: other components to not really be a…

09:29:20 --> 09:29:23
Michael Pineiro: The functionality before, uh, wasn't…

09:29:24 --> 09:29:29
Michael Pineiro: referencing actual other components. And now it is.

09:29:28 --> 09:29:39
Christian Bieneck: So, so, so to make it, make an example, so let's say you have a, a tap, a tap, tap component, and what you didn't do is eventually reference that there is, I know, a tap.

09:29:39 --> 09:29:56
Christian Bieneck: tap call to action, or tap whatever layout, I don't know, or, like, maybe accordion, you have an, uh, these type of things, so as part of your design system component, really structure the dependency of, of, of, of, like, of a design system component and its children, is that what I'm getting right?

09:29:56 --> 09:30:05
Michael Pineiro: Yeah, exactly. And then we also enforce those constraints. So if a parent component is importing.

09:29:58 --> 09:29:59
Christian Bieneck: Okay.

09:30:02 --> 09:30:04
Christian Bieneck: Mmhm.

09:30:04 --> 09:30:05
Christian Bieneck: Mmhm.

09:30:05 --> 09:30:15
Michael Pineiro: a parent component must have all of its child components imported to import that, or else the experience doesn't really make sense, because you're not going to have all of your dependencies.

09:30:15 --> 09:30:16
Christian Bieneck: Got it.

09:30:15 --> 09:30:17
Michael Pineiro: Um, and…

09:30:17 --> 09:30:27
Michael Pineiro: We do some other relational constraints there to hopefully make the import process a little bit easier.

09:30:27 --> 09:30:35
Michael Pineiro: more confidence boosting about, like, what you're actually importing, how things relate to each other, um, etc. I'm not…

09:30:33 --> 09:30:47
Konstantin Shtondenko: I think that's… there's… it's overlapping a bit with what we're doing, Christian, uh, what James is doing in his POC. I think, like, Zach, Mitch, like, we probably need to just, like.

09:30:35 --> 09:30:36
Michael Pineiro: Let's go.

09:30:47 --> 09:30:52
Konstantin Shtondenko: Start moving the direction of detaching, and that would mean also, like.

09:30:52 --> 09:31:11
Konstantin Shtondenko: I guess you need to look at everything through the lens. Do I need this for importing design system components? Or do I need this for importing things from an existing front-end implementation? And if the answer is it's for existing front-end implementation, then likely it goes to us.

09:31:11 --> 09:31:27
Konstantin Shtondenko: versus to you. And if it's for helping you with, like, pure design system, which we know works better with DSI tool, then it is still with you. I think we need to really be clear about scope ownership.

09:31:28 --> 09:31:29
Konstantin Shtondenko: With this new approach.

09:31:29 --> 09:31:36
Zachary Yankiver: I mean, but does what Michael just called out close the gap a little bit?

09:31:37 --> 09:31:50
Konstantin Shtondenko: I would say it, like, I see it as sort of, like… I don't know, like, do you need this for… for a classic design system repository? Like, say, like, ChatCDN, I want to import ChatCDN. Uh…

09:31:43 --> 09:31:46
Christian Bieneck: Thank you.

09:31:47 --> 09:31:50
Christian Bieneck: You had to put on that.

09:31:50 --> 09:31:54
Konstantin Shtondenko: Do I need this capability, Michael, you described for that one?

09:31:51 --> 09:31:54
Michael Pineiro: Yeah, I think I am seeing…

09:31:52 --> 09:31:54
Zachary Yankiver: Yeah, and…

09:31:54 --> 09:31:56
Zachary Yankiver: Sorry, go ahead, Michael.

09:31:55 --> 09:31:57
Michael Pineiro: Sorry.

09:31:57 --> 09:31:58
Michael Pineiro: I, I think, uh…

09:32:00 --> 09:32:15
Michael Pineiro: Over here for a second. Um, I think that there definitely is some overlap, because the design system import has partially been designed with the understanding that it can, um, not only recurse over standard design system files, but.

09:32:15 --> 09:32:17
Michael Pineiro: Um…

09:32:17 --> 09:32:25
Michael Pineiro: a codebase and, um, import components, extract, or extract components from the codebase itself.

09:32:25 --> 09:32:26
Michael Pineiro: um…

09:32:26 --> 09:32:35
Michael Pineiro: And what you're describing seems like I think there might have been a disconnect in the understanding there because DSI…

09:32:35 --> 09:32:40
Michael Pineiro: doesn't specifically only do design systems.

09:32:40 --> 09:32:58
Konstantin Shtondenko: No, yeah, we know that. We know you guys, uh, thought about you… the tool can do more. We just discussed, and it was in the first half of the meeting, uh, that it doesn't make sense to keep going with this, like, uh, approach where DSI is a dependency for migration.

09:32:50 --> 09:32:51
Michael Pineiro: Thank you.

09:32:58 --> 09:33:07
Konstantin Shtondenko: And DSI needs to work perfectly in existing code bases, because what we realized is, like, the use cases are a bit different.

09:33:07 --> 09:33:12
Konstantin Shtondenko: And we concluded that DSI is, like, a good tool for what it was…

09:33:12 --> 09:33:25
Konstantin Shtondenko: Maybe initially initiated for, like, design systems, and, like, the repository was your design system that has, like, maybe 20 components, 30 components that are, like, not at all…

09:33:25 --> 09:33:37
Konstantin Shtondenko: deal with Contentful implementation, and then our task is to actually look at existing front-end implementation with Contentful, and help customers adjust their code setup.

09:33:37 --> 09:33:41
Konstantin Shtondenko: to… to Excel, and… and, uh, these are…

09:33:41 --> 09:33:51
Konstantin Shtondenko: they happen in the same place in the codebase, but, like, they are slightly different, and then we discussed with Zach and Midge that maybe it makes sense to…

09:33:51 --> 09:33:53
Konstantin Shtondenko: Split, product-wise.

09:33:53 --> 09:34:08
Konstantin Shtondenko: That doesn't mean we split engineering-wise. It makes sense for engineers to talk because both work in the code bases, both deal with same issues. But product-wise, these are separate things we're thinking at this moment.

09:34:09 --> 09:34:14
Michael Pineiro: Yeah, okay, so if I'm understanding correctly.

09:34:16 --> 09:34:23
Michael Pineiro: Uh, just because, okay, so I'm an engineer, so from an engineering perspective, it's pretty hard to, um…

09:34:23 --> 09:34:26
Michael Pineiro: completely pull the DSI dependency.

09:34:26 --> 09:34:31
Michael Pineiro: out of the upgrade dependency, because DSI.

09:34:31 --> 09:34:34
Michael Pineiro: Is required to extract.

09:34:34 --> 09:34:37
Michael Pineiro: the existing design system.

09:34:37 --> 09:34:38
Michael Pineiro: um…

09:34:38 --> 09:34:43
Michael Pineiro: But you're saying from a product perspective, the use cases are.

09:34:43 --> 09:34:46
Michael Pineiro: Different in that you're looking more at.

09:34:46 --> 09:34:49
Michael Pineiro: how those…

09:34:49 --> 09:34:53
Michael Pineiro: Specific atomic components are being used within.

09:34:53 --> 09:34:58
Michael Pineiro: The customer's code base itself, and kind of representing more of, uh…

09:34:56 --> 09:35:07
Konstantin Shtondenko: We'll look at more different things, but I think, like, we just covered it in the first half of the meeting. Maybe it helps if you check the transcript?

09:35:02 --> 09:35:04
Michael Pineiro: Okay.

09:35:07 --> 09:35:08
Michael Pineiro: Okay.

09:35:07 --> 09:35:09
Konstantin Shtondenko: Because, yeah.

09:35:09 --> 09:35:12
Zachary Yankiver: Yeah, we can… we can regroup. I, like…

09:35:09 --> 09:35:11
Konstantin Shtondenko: I don't know if you have.

09:35:12 --> 09:35:19
Zachary Yankiver: I'm also a bit on the fence, just because I do think, like, it makes sense, even if you're importing.

09:35:19 --> 09:35:25
Zachary Yankiver: You know, your design to system atomic components, you might want to do it at.

09:35:25 --> 09:35:39
Zachary Yankiver: the higher level, where, like, you're looking at it from a more composite component perspective, and then bringing it in piecemeal to not, like, your whole design system audit all at once to, like, support an experience.

09:35:39 --> 09:35:40
Zachary Yankiver: Um…

09:35:41 --> 09:36:00
Zachary Yankiver: But I think we need to just, like, understand scope, understand where things lie. I don't think, you know, either way, what the team has done is not going to be throwaway, it'll be used on one side or the other, or both, I'm not sure yet. But yeah, let's regroup here, I gotta jump to another meeting as well.

09:36:01 --> 09:36:04
Zachary Yankiver: You're on mute, Christian.

09:36:04 --> 09:36:20
Christian Bieneck: Let's definitely continue, and I definitely want to cut ties here. I just want to say that we most likely will continue really going in to solve the problem for us eventually, and get learnings of it. What I still think we should align on engineering, and that's maybe as well more for Mitch, I'm not sure.

09:36:20 --> 09:36:43
Christian Bieneck: what has been agreed upon, and when people are in Berlin, but to really focus on potentially a guest sprint or so a week probably is enough to get one of our engineers or 2 back together. And really, just, you know, look at where we're at, because up until that point we will have made progress and eventually share our findings, and then we can see how we can potentially bring maybe both of the tools together, or actually understand. No, those are 2 different things.

09:36:43 --> 09:36:54
Christian Bieneck: Um, but I… I think we should… we should leverage that definitely from the engineering side. So that's kind of more the question to you, Mitch, to think about it, and uh… let's discuss. We can, as well, ask and closely discuss this.

09:36:54 --> 09:36:58
Mitch Goudy: Yeah, Panera, we've talked about you doing that, right?
