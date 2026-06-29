---
title: "ExO Upgrade DSI Dependency — Raw Transcript"
date: 2026-06-29
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Christian Bieneck, Konstantin Shtondenko]
customers: []
topics: [design-system-import, exo-upgrade, migration, coded-components, github-integration]
status: processed
confidence: high
---

# ExO Upgrade DSI Dependency — Raw Transcript

Source file: `Meeting Notes Context/Operations/ExO Upgrade DSI Dependency.txt`

---

11:34:55 --> 11:34:57
Christian Bieneck: Oh, good.

11:35:00 --> 11:35:04
Christian Bieneck: No, actually, it's not my kiddo, it was my wife, so… but it's, uh…

11:35:01 --> 11:35:02
Konstantin Shtondenko: You know.

11:35:03 --> 11:35:06
Zachary Yankiver: Oh, I thought it was your child.

11:35:06 --> 11:35:10
Christian Bieneck: No, no, it's my, it's my wife. I, I, I, I…

11:35:10 --> 11:35:30
Christian Bieneck: went out to… with my child, although she actually needs to be in bed right now, but… you know, in Germany, the trains… the train company, the federal one, is currently not in a good shape, so things are delayed, like, dramatically, so I think she arrived, I don't know, 3 or 4 hours later than planned, so that's why the whole day was a mess on my… or turned out to be a mess.

11:35:32 --> 11:35:38
Konstantin Shtondenko: Folks, I didn't get the memo that we are wearing caps today, so I feel like…

11:35:38 --> 11:35:40
Konstantin Shtondenko: an odd one.

11:35:38 --> 11:35:41
Christian Bieneck: I know, honestly, like…

11:35:39 --> 11:35:43
Zachary Yankiver: You don't have one handy, just on your desk? I always have.

11:35:41 --> 11:35:54
Christian Bieneck: You know, honestly, I was so close to wearing the German jersey today, because it's game day, right? So, but obviously, you're Brazil, you definitely picked the wrong team, but that's a different story.

11:35:52 --> 11:35:56
Zachary Yankiver: I married into it, it's, uh, you know…

11:35:54 --> 11:35:59
Christian Bieneck: Ah, so is it?

11:35:56 --> 11:35:58
Zachary Yankiver: It was by choice.

11:35:56 --> 11:36:01
Konstantin Shtondenko: You're always back in the winners, Zachary. Yeah.

11:35:59 --> 11:36:06
Christian Bieneck: Uh, potentially, yeah. It's like, it's like, uh, but, but, but you, are you from States originally?

11:36:06 --> 11:36:11
Zachary Yankiver: Uh, I'm actually originally from Canada, but I grew up in the States, yeah.

11:36:11 --> 11:36:17
Christian Bieneck: Ah, so then maybe congrats to yesterday's game, not sure.

11:36:14 --> 11:36:25
Zachary Yankiver: Yeah. I mean, they're probably lower on the list of teams. Brazil's my number one team I have to, or else I will be divorced.

11:36:27 --> 11:36:36
Christian Bieneck: we have… we have still… we have still, as well, a couple friends, so every time we meet Brazilians, and it's kind of, uh… they know that they're German, it's like, ah…

11:36:36 --> 11:36:55
Christian Bieneck: I think they even have the name for the 7-1, but I forgot it. It's, like, it's, like, a really, uh, a big crisis back in the days, but… All right, uh, let's, let's stop here, um, uh, and just use the time no more work-related meaningfully. So, um, I think we wanted to, uh, you know, start the discussions, or let's say the connection.

11:36:55 --> 11:37:07
Christian Bieneck: between, probably, the leads of migration and whatever is around this design system import and its iterations, because I think it is clear that.

11:37:07 --> 11:37:21
Christian Bieneck: this whole import, eventually, of… on an understanding of front-end components and having some sort of representation in XO is, as well, relatively important for the success of the migration process, right? Because if you…

11:37:21 --> 11:37:37
Christian Bieneck: if you have information on that one, you're more likely, or like, I think that's the hypothesis, right? You're more likely to, uh, kind of upgrade to XO way faster, because the code migration most likely is then simpler and less effort, and eventually we provide them the rest of it to hopefully make a streamlined.

11:37:37 --> 11:37:40
Christian Bieneck: you know, first experience.

11:37:40 --> 11:37:59
Christian Bieneck: So, I guess there is a dependency, we call it out now, as well, as part of our roadmap in Jira. So, uh, we created… you probably have been part… I'm not sure if you have been part of it, but there is definitely now a, you know, a copy deliverable, eventually, for the stuff that you're kind of doing, so that it's clear there is… that we have some sort of dependency, and we need to align.

11:37:59 --> 11:38:23
Christian Bieneck: And I think I would like to just to use that meeting just to understand, you know, where you're at, what's your plan, what's your learnings, um, as well potentially from our side, what we're doing, what our need is, what the learnings is that we have right now, and how… and then probably maybe some operational things, how we want to move forward in, you know, starting at least collaboration on this cycle. I mean, Mitch is now out, but I think he should be then as part of that meeting, too.

11:38:23 --> 11:38:33
Christian Bieneck: Uh, yeah, manage the two work streams that most likely have a dependency. So that would be roughly my, you know, first call idea.

11:38:33 --> 11:38:49
Zachary Yankiver: Yeah, I mean… I know you and your team have been, like, doing a lot of the testing and validating on the design system import so far. I don't know, Christian, if you've been hands-on with it specifically, but I know your team has.

11:38:49 --> 11:39:00
Zachary Yankiver: Um, so that has been really helpful feedback, so I don't know how much, uh, more I can offer from, like, a, like, current state perspective. Like, we're pretty much…

11:39:00 --> 11:39:15
Zachary Yankiver: there, like, with… at… we're at where with what… with the app, with, like, what you've been testing, or not app, but with the functionality, with the CLI, being able to, you know, have your design system locally, and then.

11:39:15 --> 11:39:19
Zachary Yankiver: being able to, like, use the path in order to.

11:39:19 --> 11:39:34
Zachary Yankiver: get the list of components and then deterministically using it to convert it to JSON and then making sure the component types are assigned correctly via AI.

11:39:34 --> 11:39:46
Zachary Yankiver: And then going through those validation steps within the CLI, being able to import it from there, and, like, selecting which components you want to import. All that is still current state, and then…

11:39:46 --> 11:39:54
Zachary Yankiver: the piece, I don't know if you've seen yet, that is additional is, like, from the XO UI, being able to, like.

11:39:54 --> 11:40:12
Zachary Yankiver: through your file picker, being able to grab the JSON and then import it that way as well. Um, the next steps that we're working on are building out the GitHub app so that we can do the direct GitHub integration and pull.

11:40:12 --> 11:40:17
Zachary Yankiver: the component library from… and, like, your components from GitHub.

11:40:17 --> 11:40:23
Zachary Yankiver: In order to then go through the CLI workflow and be able to.

11:40:23 --> 11:40:36
Christian Bieneck: Mm-hmm. Quick question. What does that exactly mean? Are you still focusing, then, on design system stuff, or are you… when you say directly GitHub, means I… we actually, as well, it's in… like, we do… we… we look at any code?

11:40:36 --> 11:40:44
Zachary Yankiver: No, it's just design system. Um, and it's basically instead of having to, like…

11:40:44 --> 11:40:57
Zachary Yankiver: have it locally on your machine, now we can go directly to GitHub and capture that component library from that file. Um, and then accessing design tokens as well. Um…

11:40:57 --> 11:41:11
Zachary Yankiver: Which, again, instead of having that be locally done. And then the next piece we want to be able to build on top of this is now having all of the AI.

11:41:11 --> 11:41:29
Zachary Yankiver: work on our agent API instead of a bring-your-own-LLM, because right now, it's a bring-your-own-LLM capability, so we want the agent's API and the agent platform to be able to power the current state of what AI is doing in the CLI, which is.

11:41:31 --> 11:41:36
Christian Bieneck: Yeah, like Oracle agents, have you talked with Stephen about that?

11:41:33 --> 11:41:34
Zachary Yankiver: Yeah.

11:41:35 --> 11:41:49
Zachary Yankiver: Yeah, yeah, yeah. He's aware, and we're collaborating with them. We were trying to get past some legal stuff first to make sure we got the green light, which we did.

11:41:49 --> 11:42:06
Zachary Yankiver: So because we're going to be leveraging the GitHub Act to access their front end code specifically for the components, we needed to make sure that the way we were doing it was kosher for legal, which it is.

11:42:06 --> 11:42:22
Zachary Yankiver: Um, and then the next step from there is, um, the big missing piece right now is when you do the import, your components come in, your tokens come in separately, and then you have to go into each component and assign.

11:42:22 --> 11:42:26
Zachary Yankiver: Uh, the assigned design tokens there.

11:42:26 --> 11:42:27
Zachary Yankiver: Um…

11:42:27 --> 11:42:39
Zachary Yankiver: So what we're hoping to do is get more access to their front-end code and be able to assume what design tokens can be assigned to which component types.

11:42:39 --> 11:42:45
Zachary Yankiver: And, uh, which coded components, sorry. Um, and so that is gonna be another, like.

11:42:46 --> 11:42:51
Zachary Yankiver: Agent-powered process, um, depending on, you know, if…

11:42:50 --> 11:42:56
Christian Bieneck: But that I don't get, shouldn't there be parameters of the design of the components, the design tokens?

11:42:57 --> 11:43:00
Zachary Yankiver: Um, they are, but because they are…

11:43:01 --> 11:43:08
Zachary Yankiver: Uh, currently, the design tokens are not, like, we don't store it, they get passed as some…

11:43:11 --> 11:43:22
Zachary Yankiver: what is the term we're… I forget what the term we're using for it, but they get passed as, like, more of, like, a unique identifier, not necessarily, like, the actual token.

11:43:22 --> 11:43:27
Konstantin Shtondenko: Uh, transparent…

11:43:22 --> 11:43:27
Konstantin Shtondenko: You're talking about transparent pointer or like…

11:43:26 --> 11:43:35
Zachary Yankiver: Yeah, something like that, where it's not… we're not actually passing the actual design token, but more so just, like, the, um…

11:43:27 --> 11:43:30
Konstantin Shtondenko: Opaque pointer. Opaque.

11:43:35 --> 11:43:39
Zachary Yankiver: where the design token can be.

11:43:36 --> 11:43:41
Konstantin Shtondenko: Like, color.blue, we're not passing the value, you mean?

11:43:40 --> 11:43:43
Zachary Yankiver: We're not… yeah, not, like, the, like…

11:43:41 --> 11:43:45
Konstantin Shtondenko: The opaque identifiers, I think it's called.

11:43:44 --> 11:43:51
Zachary Yankiver: Opaque identifiers, that's the term. Thank you, Constantine. I would have been racking my brain for a while.

11:43:51 --> 11:44:08
Zachary Yankiver: So, because we're passing opaque identifiers, we do not necessarily know what is going to be, like, assigned to each component, but what we can do is, based on the front-end code, like, wherever.

11:44:08 --> 11:44:17
Zachary Yankiver: those components are being used, now we can start to, like, determine which design tokens can be assigned to those components.

11:44:17 --> 11:44:36
Christian Bieneck: Okay, um… no, no, it's fine. So, no, no, but I guess, but I guess from a dependency standpoint, eventually, I think the core dependency that you're describing is eventually done when you have a proper CLI script, and you would say, okay, this is not it, like, it's kind of, we…

11:44:36 --> 11:44:57
Christian Bieneck: incorporated the feedback, and we're eventually not iterating too much on the actual functionality, but rather, uh, port that functionality to other systems, or make that functionality to other systems available as well, via the web app, via Agents API, whatsoever. I think that that's how I understood now the pivot. As well, additionally, uh, not running it locally, yes, but connecting to GitHub, but that eventually is not really touching the.

11:44:57 --> 11:45:19
Christian Bieneck: the core, the core of it. So what you want to do. It's just really the the distribution layer. If that's if that's true. Okay, I guess I have 2 questions. Do you get the feedback like, or do we have? Do you get the feedback that that we that we get from the professional services then, using using design like, because I think for us it has at least.

11:45:21 --> 11:45:40
Konstantin Shtondenko: Good. Kirsten, if I may interject here. So I think the concern we have is that before we would go for distribution, we need to actually address the elephant in the room is that are we creating the correct coded components?

11:45:40 --> 11:45:55
Konstantin Shtondenko: And, uh, from our perspective, we aren't. Like, that's what we're seeing from trying to run with the tool in the pilot upgrades, is that we are creating some coded components, but that's not the coded components that would actually help us get the job done.

11:45:56 --> 11:46:11
Konstantin Shtondenko: And it seems like the tool is really skewed towards, you know, finding things like button and stuff like that. But it's not set up to find things like, oh, that's actually this whole page template.

11:46:11 --> 11:46:24
Konstantin Shtondenko: Here's a coded component that I want to have and use in Excel. And, like, sort of, like, you know, like, there's, like, layouts or page templates or, like, dynamic pages. They all live in code.

11:46:22 --> 11:46:27
Zachary Yankiver: But aren't those considered composite components? Like, isn't that…

11:46:25 --> 11:46:37
Konstantin Shtondenko: No, they could be a coded one, yeah. And that's probably a journey for many customers, if they would start with almost entire pages implemented as coded.

11:46:37 --> 11:46:42
Konstantin Shtondenko: And they'll, over time, they will replace them with the compositions — composites.

11:46:42 --> 11:47:02
Christian Bieneck: Yeah, think about it, like, think about it a little bit like our web app, like user interface. We have Figma, and Figma is used in the user interface, but the Figma components are then composed in a way that you have these behavioral components, which, where you then eventually really render the core data from the API in these components.

11:47:02 --> 11:47:18
Christian Bieneck: This is how typically web works, right, and how they actually create it. I think there will be use cases where customers definitely want to have the whole design system as part of coding components and create everything virtually. But I think we're not there yet, because Mnet is really strictly only focusing on.

11:47:18 --> 11:47:34
Christian Bieneck: pure static pages. There's no dynamic aspect in it, because those functional little components, they don't inherit how a site should behave. A model pops open when I click a button, right? So these type of behavioral things can only live as part of a coder component, and I'm assuming most of the.

11:47:34 --> 11:47:55
Christian Bieneck: part of the web actually works like that. So from our end, in order to get the customer on their journey, I think starting from the atomic parts, the design system is probably the wrong end. We should start from the bigger part and help the customer to go to that end or go to the level of essentially resolution that makes sense as part of XO.

11:47:55 --> 11:48:15
Christian Bieneck: And I think that's kind of the worry that we see that if we go the design system port, there's almost like a dead end, an upgrade, because it's not what they immediately can use, because they actually have, I don't know, a hero banner component that consists of buttons, left sections, whatsoever, but they want this hero banner to be kind of represented.

11:48:15 --> 11:48:20
Christian Bieneck: And not, like, button sections and layouts, because that's… that's not how their rendering system works.

11:48:18 --> 11:48:24
Zachary Yankiver: Yeah, I think we took this approach because that's not how…

11:48:25 --> 11:48:35
Zachary Yankiver: that's not how we've seen the components be structured within, like, the GitHub component library, right? You get those atomic pieces of those components, and…

11:48:35 --> 11:48:48
Zachary Yankiver: Yeah. So… so we're kind of reflecting the one-to-one, what exists in the design system, and then being able to pull that into Contentful, and then in EXO, they can now start.

11:48:48 --> 11:48:55
Zachary Yankiver: piecing those atomic components together to reflect what's in, you know, what's in their front end, right?

11:48:53 --> 11:49:02
Christian Bieneck: Yeah, I think… and again, I think that only makes sense for pure static pages, and most likely when you start from zero. But…

11:49:00 --> 11:49:03
Konstantin Shtondenko: A net new, yeah, not migration.

11:49:02 --> 11:49:24
Christian Bieneck: Exactly. But for systems that already exist, I question that approach a bit eventually, or like we see that we might hint, have some problems here. And due to the fact that it's almost like we need to start from CDA and see how the CDA response is going to materialize in the top level components of a page.

11:49:24 --> 11:49:43
Christian Bieneck: And how they… how they're structured underneath, it's kind of almost, like, too deep already in this… in this tree eventually, whereas if you start net new, it's… you start there, you then, you know, create the system bottom-up eventually, but we almost need to create them top-down, and… and I think that's… that's where… that's, I think, where we need to…

11:49:43 --> 11:49:58
Zachary Yankiver: Yeah, I think that's where the right now the be at the BRD stage. We're proposing the Figma integration. And what we're hoping for is it to kind of that be the the missing piece of the puzzle to understand like what?

11:49:58 --> 11:50:09
Zachary Yankiver: a template can look like when it's fully constructed with all these atomic components, and we have the understanding from GitHub.

11:50:09 --> 11:50:16
Zachary Yankiver: what… what all those atomic components are, and we have the understanding from Figma what all that.

11:50:16 --> 11:50:20
Zachary Yankiver: Looks like when it's constructed into a template, and then we can assume.

11:50:20 --> 11:50:31
Zachary Yankiver: all the pieces when we start bringing it into EXO, so that's… that's why we're going that route for the Figma integration, but that seems like it's a little late in the game for what you guys…

11:50:31 --> 11:50:42
Konstantin Shtondenko: Yeah, and, like, upgrade is already prioritized, it's not like Figma that needs to go through the BRD cycle, and whatever we need to do for upgrade is, uh, what company wants.

11:50:47 --> 11:50:53
Christian Bieneck: To which degree is your pipeline eventually that you're using to extract design system components?

11:50:53 --> 11:51:10
Christian Bieneck: abstract or flexible enough to as well look on other parts of a repository to… to re… like, because to me, it's… the approach is same-same. You… you analyze and understand the… the system eventually, and fetch the core relevant… core components, and.

11:51:10 --> 11:51:25
Christian Bieneck: you most likely just need an entry point to, like, if it's React, you need an entry point page, and then you can theoretically create an IST for that one, and generate something out of it, like, just high level. And I'm wondering, and I'm really wondering if there's an opportunity here to slightly.

11:51:25 --> 11:51:33
Christian Bieneck: extend the capabilities from the CLI script to… to provide this type of information as well. So that's… that's…

11:51:31 --> 11:51:39
Zachary Yankiver: Yeah, if we, via the GitHub integration, say, give us the path to your…

11:51:39 --> 11:51:49
Zachary Yankiver: your component library, and then give us the path to the front-end repo that is… that uses these components. With those two things, we can probably construct what.

11:51:48 --> 11:51:55
Konstantin Shtondenko: Even without GitHub, if there's a CLI tool that they can locally run on those two repositories.

11:51:55 --> 11:51:58
Konstantin Shtondenko: Golden, we're golden, yeah.

11:51:57 --> 11:52:12
Zachary Yankiver: Okay, yeah, no, that's fair. I guess I'm glad you bring this up, because I didn't understand the… I knew that was where we wanted to get, I just didn't know, um… I didn't know how urgent that was, so I think we need to…

11:52:12 --> 11:52:27
Zachary Yankiver: definitely have another one of these calls and loop in. I mean, I'm… Mitch is on PTO, but it would… would have been helpful for him to be on this call, because I think, um, you know, when we… when it comes to assigning resources and figuring that out.

11:52:28 --> 11:52:32
Konstantin Shtondenko: We have transcription, so he will be able to read image.

11:52:31 --> 11:52:46
Zachary Yankiver: Yeah, yeah, that's fair. And then what I'll do is I'll throw, like, we've got our, like, opportunity pipeline where that's, like, how we get resources assigned. I'll throw this proposal on there.

11:52:46 --> 11:52:53
Zachary Yankiver: Um, to make sure that this is something that doesn't fall through the cracks. Um, but from, like, a…

11:52:51 --> 11:53:12
Christian Bieneck: If you need support, if you need support, I think, uh, XO is top priority, and as part of top XO itself, you know, it's even as part of XO, there's the core workstream, sure, but migration is almost, like, second runner-up. So, like, priority-wise, like, we can, we can, like, any help that would be meaningful, and then we can align with our leadership, for sure, to make a proposal.

11:53:12 --> 11:53:34
Christian Bieneck: And then we can support you, and we can as well try to understand how we can join FRT, even on the engineering level side, to make the best out of it, because we as well need to integrate it into our Agentic setup to plan and run the migration. And so to… and I don't want to make it a kind of super complicated thing, but I think that part is something that would really help us and the XO project overall.

11:53:33 --> 11:53:43
Konstantin Shtondenko: I think it's also a stronger impact than any distribution things. Distribution things would give you reach but not impact. This one is clearly an impact thing.

11:53:42 --> 11:53:54
Zachary Yankiver: Yeah, but like, I know in its current state, giving those atomic components as coded components is painful, but it's not like…

11:53:55 --> 11:54:00
Zachary Yankiver: Doesn't make folks like dead in the water, right? Like it's like.

11:53:59 --> 11:54:02
Christian Bieneck: It depends on what you want to do.

11:53:59 --> 11:54:05
Konstantin Shtondenko: For upgrade, really close to be dead in the water.

11:54:04 --> 11:54:13
Christian Bieneck: I would even say, I would even argue, even for zero net new projects, it's a very limiting experience.

11:54:13 --> 11:54:28
Christian Bieneck: And that, again, is like, just imagine how the web works. The web is not just static components that you use, it's components that are interacting with each other. And those type of interactions are typically written in code in JavaScript. And we, on XO level, we have no way.

11:54:28 --> 11:54:55
Christian Bieneck: to represent that type of behavior logic, which means the way to do that is coded component. It's the only way you do it. So, which means the customer really, depending, like, worst case, if they decide they want some global functionality, they need to have coded templates, and then you can composite that out, right? But then they need a coded layout, whatever. And then, so, wherever you actually want JavaScript to perform certain things, which.

11:54:55 --> 11:55:11
Christian Bieneck: with React and stuff is most likely a lot, so it's not only pure take the content and render it, it's… it's more, and it will very fast not be just purely design system, because that is really just living on a static layer. It is… there's… there will be more, uh, more…

11:55:11 --> 11:55:27
Christian Bieneck: more eventually, and that's why my belief is there is a use case for that, for maybe just simple static landing pages, but for the vast majority of customers that we have, even think that at some point, blog posts, product detail pages, eCommerce, 100% this will not, will this not be enough.

11:55:27 --> 11:55:33
Christian Bieneck: like, like, we will, we will cut ourselves out. So we're really just focusing on static landing pages, which.

11:55:33 --> 11:55:38
Christian Bieneck: To be honest, it's not how the internet works anymore, for the most cases.

11:55:37 --> 11:55:47
Zachary Yankiver: Yeah, okay. No, that's fair. Do you have any documentation as well to share that, like, calls some of these requirements out? Or is it more…

11:55:46 --> 11:56:07
Christian Bieneck: Not yet. Not yet. That's why this call, I think, which I wanted to start, more or less, you know, you can say informal, just to align before, and then we can discuss how we want to take it from here. So, you know, again, we can't dictate what you prioritize, but at least be aware what's now, and then let's align how we want to take it forward.

11:56:07 --> 11:56:18
Zachary Yankiver: Yeah, no, I mean, I see this being, you know, taking priority over, like, most of the stuff we have scope for M2.

11:56:18 --> 11:56:32
Zachary Yankiver: for that, like, for the folks working on design system import, I think. If this is the case, then we need to start pursuing it, and documenting it, and making sure we… we understand these requirements, so I will, uh…

11:56:32 --> 11:56:38
Zachary Yankiver: like I said, get something on our pipeline manager to make sure that we…

11:56:38 --> 11:56:46
Zachary Yankiver: consider this within our design system import resourcing and start focusing on it.

11:56:46 --> 11:56:59
Zachary Yankiver: I'll also include our staff engineer, Tyler Collins, to start thinking about it as well. I think this is kind of net new solution, so I think he needs to, like, start thinking about what that…

11:56:57 --> 11:57:06
Christian Bieneck: I hope… I hope not. I really hope that you can build on top of what you already built, because it's same-same to a degree, but I understand.

11:57:03 --> 11:57:10
Zachary Yankiver: Yeah, I think it's building on top of, but there is net new when it comes to, like, what…

11:57:10 --> 11:57:20
Zachary Yankiver: what do we do when we pull in the front end code where the where these code components are being used? And how do we discern?

11:57:23 --> 11:57:35
Zachary Yankiver: How do we discern what those like atomic components are, and then the full out up to like a template page. Yeah.

11:57:35 --> 11:57:44
Christian Bieneck: Um, so to take it with you, talk to your folks, uh, happy to jump on a… on another call, that's, uh, relatively early, so I would rather have…

11:57:44 --> 11:57:54
Christian Bieneck: Help you, as well as us, to get clarity relatively fast, so that we drive alignment as well, so that we can, you know, raise it…

11:57:50 --> 11:57:56
Konstantin Shtondenko: Zach, let me know how I can best support you in this, also, like, if you…

11:57:54 --> 11:58:00
Zachary Yankiver: Yeah, I think it's… I know this is a good preliminary call, and I hate to, like…

11:58:00 --> 11:58:10
Zachary Yankiver: have the same conversation multiple times, but I think getting Mitch and Tyler on a call to wrap their head and, like, hear the urgency and, like, understand the pain point and…

11:58:10 --> 11:58:26
Zachary Yankiver: I think it is… would be helpful. And in the meantime, I'll start doing what I need to do from an administrative perspective to… to get it lined up so we can prioritize it and get it moving. But I think having another one of these with those two guys.

11:58:26 --> 11:58:37
Zachary Yankiver: would be really helpful, just so that they can wrap their head around it and maybe start thinking about it from a solution perspective. Um, and then, uh, and then we'll kind of take it from there. I think also, like.

11:58:37 --> 11:58:51
Zachary Yankiver: whatever hard requirements that we're kind of talking about, if those can be documented in a way that we, you know, it's very clear on what the gaps are with the current… Yeah.

11:58:48 --> 11:58:58
Konstantin Shtondenko: I'll write something up. Yeah, I'll write, like, a high-level document about those kind of things we bumped into in the pilot upgrades, and I figured…

11:58:56 --> 11:59:07
Christian Bieneck: That would be helpful. Thanks, Konstantin. Share to me, and I can contribute as well, maybe from a conceptual perspective, what, like, the limitations of XO eventually.

11:59:08 --> 11:59:10
Zachary Yankiver: Sounds good.

11:59:08 --> 11:59:12
Christian Bieneck: Or EXO. Thanks a lot for your time, Zach.
