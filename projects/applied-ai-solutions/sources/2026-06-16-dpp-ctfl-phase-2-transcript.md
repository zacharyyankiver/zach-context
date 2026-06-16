---
title: "DPP CTFL Phase 2 Technical Kickoff"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Zachary Yankiver
  - Leah Shankland
  - Ben Golden
  - Denise Stokowski
  - Tim Corden
  - Will Matos
  - Lara Isak
  - Ivan Teso
  - Rodolphe Bouygues
  - Lucas Bresson
  - Michael Pineiro
  - Dev
topics:
  - experience-orchestration
  - design-partner-program
  - contentful-dot-com
  - xo-phase-2
  - design-system-import
  - content-modeling
  - component-modeling
  - templates
  - preview
  - delivery-sdk
status: processed
confidence: high
---

# DPP CTFL Phase 2 Technical Kickoff Transcript

Original local source: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/DPP CTFL Phase 2.txt`

```text
08:00:25 --> 08:00:27
Denise Stokowski: Good, how are you?

08:00:27 --> 08:00:29
Zachary Yankiver: Good, good.

08:00:32 --> 08:00:34
Denise Stokowski: Did you get your hair cut?

08:00:33 --> 08:00:37
Zachary Yankiver: I did, I did, when I got back.

08:00:36 --> 08:00:40
Denise Stokowski: I was like, it looks a little shorter than…

08:00:40 --> 08:00:41
Zachary Yankiver: Yeah.

08:00:42 --> 08:00:49
Zachary Yankiver: Yeah, it was my birthday the weekend we got back, so I did a haircut and a beard trim. Thank you.

08:00:46 --> 08:00:48
Denise Stokowski: Oh, happy birthday!

08:00:56 --> 08:01:01
Denise Stokowski: I don't like this Zoom thing that, like, cuts to, like, just your face.

08:01:01 --> 08:01:03
Denise Stokowski: Sorry.

08:01:04 --> 08:01:11
Zachary Yankiver: Yeah, I removed the panning in because it was freaking me out too much.

08:01:09 --> 08:01:11
Denise Stokowski: Oh, that's okay.

08:01:11 --> 08:01:13
Denise Stokowski: Hey, Tim.

08:01:13 --> 08:01:15
Tim Corden: Hey there, folks, how are we doing?

08:01:13 --> 08:01:14
Denise Stokowski: You bet.

08:01:15 --> 08:01:16
Denise Stokowski: Good.

08:01:15 --> 08:01:17
Leah Shankland: Hi there. Good, how are you?

08:01:17 --> 08:01:32
Tim Corden: Very good, thank you. First day back after a little break, I went to Split, Croatia, and had a family vacation in the sun, um, in some very crystal blue waters, which is very nice. And now I get to…

08:01:30 --> 08:01:31
Denise Stokowski: Wow.

08:01:32 --> 08:01:34
Tim Corden: Come back to this. So happy days.

08:01:34 --> 08:01:35
Leah Shankland: Mmhm.

08:01:37 --> 08:01:39
Leah Shankland: That's awesome.

08:01:39 --> 08:01:41
Tim Corden: Um, I…

08:01:41 --> 08:01:47
Tim Corden: I know my guys were finishing up the stand-up, so they should be here momentarily.

08:01:47 --> 08:01:50
Leah Shankland: Okay. We'll just give it a minute.

08:01:48 --> 08:01:49
Ben Golden: Cool, no.

08:01:50 --> 08:01:52
Ben Golden: No worries.

08:01:53 --> 08:01:55
Ben Golden: I…

08:01:55 --> 08:02:00
Ben Golden: I'll apologize in advance, my voice is a little rough, I'm a little sick, but, like…

08:01:59 --> 08:02:00
Denise Stokowski: Oh.

08:02:01 --> 08:02:08
Ben Golden: Not so sick I can't work, so, uh, that's, uh, that's why I sound like a bit of a monster.

08:02:07 --> 08:02:08
Denise Stokowski: Thank you.

08:02:07 --> 08:02:09
Leah Shankland: Okay.

08:02:07 --> 08:02:10
Tim Corden: Hope you feel better soon, Ben.

08:02:10 --> 08:02:12
Ben Golden: Well, say it again, Ted.

08:02:10 --> 08:02:15
Tim Corden: Thank you. Hope you feel better soon and thank you very much for still being here.

08:02:12 --> 08:02:14
Ben Golden: Oh, thanks.

08:02:14 --> 08:02:16
Ben Golden: Thanks, mate.

08:02:15 --> 08:02:17
Leah Shankland: Yeah.

08:02:16 --> 08:02:20
Zachary Yankiver: And thank you for not coming into the office.

08:02:18 --> 08:02:20
Ben Golden: Thank you.

08:02:18 --> 08:02:21
Denise Stokowski: Yeah, exactly.

08:02:27 --> 08:02:43
Leah Shankland: Maybe just a quick question for Ben while we're waiting for the marketing folks to jump on. The EXO, like, agent team, who… I want to make sure they turn on the feature flag ASAP for the…

08:02:33 --> 08:02:34
Ben Golden: Sure.

08:02:43 --> 08:02:48
Leah Shankland: Applied Digital. Is there someone I could tag? Like, do you know who?

08:02:47 --> 08:02:51
Ben Golden: Yeah, Stephen Gormley is. Yeah.

08:02:49 --> 08:02:53
Leah Shankland: Steven. Okay, I'm going to tag him. Thank you.

08:02:52 --> 08:02:53
Ben Golden: Sure.

08:02:53 --> 08:02:57
Zachary Yankiver: Michael, I'm in Crooked Stave if you want to come join me in here.

08:02:57 --> 08:03:01
Zachary Yankiver: Or you could take it from whatever you prefer.

08:02:58 --> 08:03:00
Michael Pineiro: Okay. Cool. Yeah.

08:03:00 --> 08:03:03
Michael Pineiro: I'll, uh, I'll come find you.

08:03:03 --> 08:03:04
Zachary Yankiver: Cool.

08:03:04 --> 08:03:08
Ben Golden: Zach was like, nah, you smell bad, Zach, I'm gonna stay over here.

08:03:08 --> 08:03:10
Zachary Yankiver: Thank you.

08:03:08 --> 08:03:09
Denise Stokowski: Yes.

08:03:11 --> 08:03:17
Zachary Yankiver: It's all, it's all on purpose so that I can get solo roots by myself.

08:03:13 --> 08:03:14
Ben Golden: That's good.

08:03:20 --> 08:03:26
Leah Shankland: Tim, should I ping any of those folks, or should we just give it…

08:03:23 --> 08:03:25
Zachary Yankiver: Oh.

08:03:26 --> 08:03:27
Leah Shankland: at…

08:03:28 --> 08:03:30
Leah Shankland: Okay. No, that's fine.

08:03:32 --> 08:03:34
Leah Shankland: No, no, no, go ahead.

08:03:40 --> 08:03:43
Leah Shankland: Okay. Okay. All good. We'll just wait.

08:03:43 --> 08:03:45
Tim Corden: 아주 아주 백남.

08:03:45 --> 08:03:46
Leah Shankland: Cool.

08:03:58 --> 08:04:00
Leah Shankland: Hahaha.

08:03:59 --> 08:04:00
Ben Golden: So…

08:04:00 --> 08:04:04
Leah Shankland: Someone decided they had to step up in his absence.

08:04:05 --> 08:04:06
Leah Shankland: Thank you.

08:04:08 --> 08:04:09
Leah Shankland: Okay.

08:04:13 --> 08:04:14
Leah Shankland: Yeah.

08:04:15 --> 08:04:25
Ben Golden: We, uh, we PMs have a not-so-secret agreement that all meetings start 3 minutes late. It's not just Neil.

08:04:16 --> 08:04:17
Leah Shankland: Good.

08:04:17 --> 08:04:18
Tim Corden: uh…

08:04:23 --> 08:04:24
Tim Corden: There you go.

08:04:25 --> 08:04:27
Tim Corden: Sure.

08:04:28 --> 08:04:29
Tim Corden: Awesome.

08:04:28 --> 08:04:29
Leah Shankland: Mm-hmm.

08:04:31 --> 08:04:34
Leah Shankland: All right. Hi, everybody.

08:04:34 --> 08:04:51
Leah Shankland: I think now this looks like most everyone. So maybe we'll just go ahead and dive in. So welcome, everyone. Quick intro from me because I don't know that I've met everyone. So I'm Leah. I'm a program manager in the prod dev org.

08:04:51 --> 08:05:07
Leah Shankland: I've been working on the XO Design Partner Program with Denise and Ben and others. And so, I know some, or maybe all of you, participated in kind of what we called Phase 1, the qualitative interviews, where.

08:05:00 --> 08:05:02
DEN Crooked Stave: Okay, thank you.

08:05:07 --> 08:05:26
Leah Shankland: we're getting feedback from you all based on prototypes and whatnot. Now we're sort of transitioning into phase two, which is really, like, hands-on engagement, actually using XO, the private preview release we have available today, um, building a POC, hopefully going live in production at some point.

08:05:22 --> 08:05:23
DEN Crooked Stave: Thank you.

08:05:26 --> 08:05:45
Leah Shankland: Um, I think there had been conversation. You all maybe were ready to get going before we had, sort of, our Phase 2 plans really figured out. We said, okay, let's try to be scrappy. I think, from what I've heard, that maybe didn't work super well. We weren't giving you all the information you needed to really understand XO to know what to.

08:05:45 --> 08:06:03
Leah Shankland: do to have the right access, etc. So, trying to do a bit of a reset today, we wanted to introduce you to, like, this is the Phase 2 plan that we're gonna go through, hopefully, with our design… external design partners. We'd love to do it with you all as well.

08:06:03 --> 08:06:19
Leah Shankland: And really, the first call of that is the technical kickoff. And that's what we'll spend the bulk of today on. But first, just as part of that reset, just wanted to orient you to kind of what phase two is looking like with our design partners.

08:06:19 --> 08:06:37
Leah Shankland: There's a kickoff, which we're kind of combining into the technical deep dive. And then we basically have a series of five different sessions to really onboard you and make sure you're getting started with XO using best practices from day one. So we have the technical deep dive, which we'll spend today on.

08:06:37 --> 08:06:57
Leah Shankland: We have content modeling training, which will include some of the upgrade stuff, um, a session on presentation and component modeling, then we'll have some time on templates, talking through how to use those in the Excel world, and the last session is really on experience orchestration… sorry, operations.

08:06:57 --> 08:07:12
Leah Shankland: Um, after those 5, like, we… we hope that gives you the information and the tools you need to be successfully building with EXO, and then we'd love to do, sort of, one, kind of, POC review and feedback session at the end.

08:07:12 --> 08:07:28
Leah Shankland: Obviously, we want to support throughout, so, like, I know we have a shared Slack channel. As you are building with EXO, please raise questions. Here to help. Also, like, you are going through this before our customers, um, and so…

08:07:27 --> 08:07:28
DEN Crooked Stave: Okay.

08:07:28 --> 08:07:38
Leah Shankland: If you have feedback even just on the sessions themselves, that's also really appreciated because we want to make sure for our external partners, everything is clear.

08:07:38 --> 08:07:48
Leah Shankland: Any questions about, like, Phase 2? Denise, Ben, anything you want to add to this kind of, like, overview of the program?

08:07:47 --> 08:07:50
DEN Crooked Stave: But it doesn't mean like, yeah.

08:07:49 --> 08:07:54
Ben Golden: Maybe one bit I would like to add is…

08:07:53 --> 08:07:55
DEN Crooked Stave: You don't need that. Thank you.

08:07:54 --> 08:07:57
Ben Golden: No, we have, like, a shared Slack channel.

08:07:57 --> 08:08:14
Ben Golden: Um, that already exists, you probably all already know about it, but just, uh, in addition to, sort of, these meetings, please do use that channel. One of us, sort of, design partner, uh, product people, um, Denise, Emily, I forget which one of us, but one of us will be, sort of, on the hook.

08:07:58 --> 08:07:59
DEN Crooked Stave: Oh.

08:08:03 --> 08:08:05
DEN Crooked Stave: Thanks.

08:08:14 --> 08:08:23
Ben Golden: to, you know, respond to, triage, get help from other people, pull people into conversations as needed. So, you know, as you're starting to work on stuff.

08:08:23 --> 08:08:32
Ben Golden: In addition to our live sessions, if you have any questions, any feedback, etc, please drop it in that Slack channel, and we'll… we'll jump in and help and, uh, discuss as needed.

08:08:23 --> 08:08:24
DEN Crooked Stave: Okay.

08:08:34 --> 08:08:41
Leah Shankland: Okay. With that, then, I think we'll dive into the technical deep dive itself, and so I'll pass it over to Ben.

08:08:42 --> 08:08:46
Ben Golden: Sweet. Let's see here.

08:08:49 --> 08:08:52
Ben Golden: Can you see my screen?

08:08:52 --> 08:08:54
Ben Golden: Is that coming through?

08:08:54 --> 08:08:55
Tim Corden: Is there now?

08:08:54 --> 08:08:55
Leah Shankland: Yep.

08:08:55 --> 08:09:04
Ben Golden: Great. Uh, also, I will, uh, as I already apologized to some folks, I'll apologize to the rest. My voice sounds a little bit monster-ish, I'm a little sick, but not…

08:09:04 --> 08:09:15
Ben Golden: Not feeling terrible or anything, so very much, uh, still able to be here, um, but apologies for the gruff, gruff, uh, voice. So, technical deep dive.

08:09:15 --> 08:09:35
Ben Golden: Uh, here's the agenda. Uh, I first will just, uh, maybe clean up that, that line that says click here to add agenda items, but, uh, I'll just give a quick re-overview of, like, what EXO is, and sort of the value we're trying to drive. I know we've talked about it a fair bit in the past, but it's been a minute, so, and it'll be quick, so I'll just go through that real quick.

08:09:35 --> 08:09:44
Ben Golden: Then, uh, probably the bulk of our time, I'm gonna walk you through the domain model of XL, sort of, like, what the platform entities are.

08:09:44 --> 08:10:05
Ben Golden: what properties they have, what are the, like, related concepts and supporting entities and all that sort of stuff, basically, like, how the system works. Um, so that'll be the most of our time. Then we'll jump into design system import, talk about, sort of, how you can use the tooling we've built to minimize the manual clicking you have to do to set up your design system in Contentful, and rather.

08:10:05 --> 08:10:17
Ben Golden: you know, let some code generate most of that for you. Probably, you know, there's still sort of some review and correction, I imagine, but that'll hopefully save a significant amount of time.

08:10:17 --> 08:10:31
Ben Golden: Uh, and then next, we'll go through the preview setup, and just sort of how that works in XO. I mean, honestly, for this team, it'll probably not be, uh, very revelatory. It's pretty similar to how we have set up, uh, live preview.

08:10:31 --> 08:10:45
Ben Golden: And then finally, some resources around Delivery SDK, actually, a bunch of resources I'll include there, um, you know, for, like, API references, where SDKs live, all that sort of stuff, so you can actually dive in and start building things.

08:10:45 --> 08:10:55
Ben Golden: And please, throughout any of this, just interrupt me anytime, throw up a hand, come off mute, whatever, uh, happy to answer questions as we go, don't need to save them for the end or anything like that.

08:10:56 --> 08:11:14
Ben Golden: Okay. So by way of reviewing what Exo is all about, this is my favorite side slide to explain it. It's about these 3. I we call them personas. Probably you know, that's a bit of a specific word. We really mean something a bit more broad than a specific persona, but sort of like.

08:11:14 --> 08:11:27
Ben Golden: The functions, if you will, of design, marketing-ish, some people call them producers, editors, etc, and development, need to all work together, as you all well know, to be able to ship digital experiences.

08:11:27 --> 08:11:40
Ben Golden: that collaboration between those three different functions creates a lot more slowdown in the sort of shipping of experiences than we think has to happen. If we can model some of the design, kind of.

08:11:40 --> 08:11:56
Ben Golden: primitives and concepts inside of the platform, and allow you to build with those things, rather than sort of having to, you know, kind of use manual alignment and human discussion and yadda yadda yadda to, you know, kind of build each experience each time.

08:11:57 --> 08:12:04
Ben Golden: And it's worth noting that while that's super important for people, and that's kind of, you know, one of the original reasons for doing this.

08:12:04 --> 08:12:18
Ben Golden: It's also super powerful for agents, you know, if you have the building blocks on the platform to create the experiences, you can now tell agents to build experiences, and they can't, sort of, hallucinate and make shit up, like if you were just, like, building something in Lovable, because they have.

08:12:18 --> 08:12:22
Ben Golden: You know, concrete building blocks that they have to use to construct from.

08:12:22 --> 08:12:34
Ben Golden: And that kind of forces them to stay on brand, and follow patterns, and do things that are, you know, more streamlined to, like, scalable, high…

08:12:34 --> 08:12:38
Ben Golden: Quantity, uh, content and experiences and all that sort of stuff.

08:12:39 --> 08:12:44
Ben Golden: So that's… that's what we're trying to accomplish. Um, how do we do that, right? Here's the, kind.

08:12:44 --> 08:12:58
Ben Golden: existing Contentful product architecture, very simplified. You store content models that define the shape of content, you then create a bunch of content, your front end depends on that content to render digital experiences.

08:12:58 --> 08:13:13
Ben Golden: How are we changing that? It's this. So, of course, we keep the content types and entries that the CMS kind of contentful that we know today already has, but now we introduce all this stuff in the box on the left, what we call presentation.

08:13:13 --> 08:13:20
Ben Golden: So now you have new, kind of, structural defining entities, uh, much like content types.

08:13:20 --> 08:13:27
Ben Golden: They're called coded components and composite components and templates. Like, all of those things together, we kind of think of as presentation.

08:13:27 --> 08:13:44
Ben Golden: Also, of course, as I mentioned before, there's the design system import tool that kind of pulls the representation in your front-end application of these components and models them on the platform to save you some time. But ultimately, now you end up with these two boxes. You've got content management and you've got presentation management.

08:13:44 --> 08:13:58
Ben Golden: And then there's this thing we call experience assembly, where you pull those things together and actually build an experience, where you can actually, you know, see and preview and craft what it is that you're going to ship to a front-end. And of course, front-end still depends on that to render experiences.

08:14:00 --> 08:14:08
Ben Golden: Of course, high level, we'll get into more detail now. Um, so… domain model, I have this slightly different.

08:14:08 --> 08:14:15
Ben Golden: architectural diagram. This is intentionally very simplified, there's way more nuance to this, uh, and…

08:14:15 --> 08:14:20
Ben Golden: Looks like I'm missing one of my purple arrows. Oh, it was animated. Oh, how interesting.

08:14:20 --> 08:14:21
Ben Golden: So.

08:14:21 --> 08:14:32
Ben Golden: At a high level, this is kind of the primary components that constitute the experience orchestration platform. On the left, you've got the gray boxes, content as we know it today, right? Content types.

08:14:32 --> 08:14:36
Ben Golden: Which define the shape of entries then you create a bunch of entries.

08:14:36 --> 08:14:51
Ben Golden: The new stuff in the blue, um, let's start from the far right. The presentation stuff I mentioned, there's a little bit more nuance than that high-level diagram. In addition to components, and really components are coded components and composite components, we'll get into what that distinction means.

08:14:51 --> 08:14:58
Ben Golden: But you've got components that are kind of the most atomic building block of this platform.

08:14:58 --> 08:15:12
Ben Golden: And you also have these things called fragments. Uh, you can kind of think of fragments as, like, a mini-experience. It's what you would use to, say, create a navigation, a piece of navigation that's going to exist across many different experiences throughout your XO setup.

08:15:12 --> 08:15:24
Ben Golden: that's not… not just presentation, it's also the binding of content into that, but you want to reuse it in many places with both content and presentation sort of locked together. That's what we call an experience fragment.

08:15:25 --> 08:15:40
Ben Golden: Then, sort of in the middle, this is where all the magic happens, right? We, of course, have a… you know, you're building all these components, and potentially fragments, that ladder up into a larger entity called a template, that is really like a one-to-one with a page layout, right? So, now you're…

08:15:40 --> 08:15:42
Ben Golden: Defining what…

08:15:42 --> 08:16:05
Ben Golden: Um, your page is going to look like, uh, at a sort of templating level. Of course, you're still going to create an experience from that template and, you know, kind of customize it, depending on how you set it up and how much freedom you want to give the experience editors who are, uh, you know, that's kind of the role that we call them inside of the XO world, experience editors, but, like, whoever that is, marketers or.

08:16:05 --> 08:16:10
Ben Golden: Producers, or whatever, for us, I think it's… it's some marketers, mostly, are…

08:16:10 --> 08:16:26
Ben Golden: how they're creating that experience, like, what freedom they have is ultimately governed by that template. So when you're creating a template, you can use these notions, which we'll talk about more, of slots, or just components, or fragments, to create, like, the layout that they're gonna use, and.

08:16:26 --> 08:16:32
Ben Golden: Provide freedom where you need to provide freedom, and provide constraint where you need to provide constraint.

08:16:33 --> 08:16:50
Ben Golden: So you create these experiences out of templates, and then, like, kind of the most magical or black boxy piece, perhaps, is this thing we call data assemblies, which depends on all of the content and the presentation, and sort of marries those together into the experience.

08:16:50 --> 08:17:07
Ben Golden: So it manages some of this governance stuff of, like, which content types can be mapped to which components, that really kind of give you the scalable governance of layout that we think is kind of imperative to fixing that, you know.

08:17:07 --> 08:17:12
Ben Golden: Persona problem, if you will, of, like, marketers and designers and developers all working together.

08:17:12 --> 08:17:27
Ben Golden: Critically, all of this ends in one API request. You make a single request to fetch an experience, you get a big JSON payload with all of the components and their content property, or their content hydrated from our CMS entries.

08:17:27 --> 08:17:36
Ben Golden: And the design properties all kind of nested right into the components that you're going to need to pass into application code to actually render the experience.

08:17:37 --> 08:17:49
Ben Golden: So this is the very high level. For the next several slides, several minutes, I'm going to kind of dive into different sections of this and talk you through what, you know, what more you need to know about.

08:17:49 --> 08:17:53
Ben Golden: This architecture, to kind of understand the system.

08:17:54 --> 08:18:11
Ben Golden: Um, yeah, so we talked about this, here's the actual definitions. Um, you've got, really, 5 core components. Experiences, templates, components, data assemblies, and fragments. So let's kind of ignore data assemblies and fragments for a moment. It's… the system's really made of 3 things. Components.

08:18:11 --> 08:18:27
Ben Golden: small building blocks, templates, which you build up into page-sized things out of components, and then you, you know, create experiences, which are sort of instances of that template. So you might have, you know, a case study template, and then, like, 5 case study experiences that are all, you know, different.

08:18:27 --> 08:18:33
Ben Golden: Focus on different case studies, but follow the same pattern governed by that template.

08:18:33 --> 08:18:40
Ben Golden: Um, that allows, you know, for the brand consistency and sort of scalability that we're really trying to accomplish with XL.

08:18:41 --> 08:18:54
Ben Golden: Then the last two on the list, data assemblies and fragment. We talked about data assemblies, that's what's connecting the content and the presentation and sort of binding things together. We'll talk about, uh, kind of concepts of binding in a minute. And then fragments, which are these, like.

08:18:57 --> 08:19:07
Ben Golden: Okay, so next thing I want to kind of drill into is the little component piece of this architecture diagram. So what is a component, really? And, like, what does it have, and how does it work?

08:19:07 --> 08:19:08
Ben Golden: Um…

08:19:08 --> 08:19:25
Ben Golden: components really have three things. Design properties, content properties, and slots. Um, so first, design properties are, you know, probably what sounds intuitive from there. They're just properties on the component that, that, uh, you know, kind of define various design things. They might be.

08:19:25 --> 08:19:41
Ben Golden: Um, like a, you know, if you have a heading component, for example, you might have, like, a, um, a weight or something. Terminology fails me, but, like, you might have the choice to choose between, like, H1 through 5, um, for a heading, right?

08:19:42 --> 08:19:56
Ben Golden: And so you define a design property that's going to store that sort of, uh, importance, or whatever the term is I'm failing to find. And then you also set up sort of, like, the… the allowed values, H1 through 5, potentially, right?

08:19:56 --> 08:20:05
Ben Golden: So you can just define all that as you're building your component, and then anywhere that component gets used is going to be governed by those same rules.

08:20:05 --> 08:20:21
Ben Golden: For the design properties. Second thing is content properties. And so, you know, again, this is hopefully fairly intuitive. This is just the properties on a given component that are going to get hydrated from content. So again, for our heading example, you know, you obviously need some text for a heading, so…

08:20:21 --> 08:20:31
Ben Golden: It's going to bind this content property for that text to some content entry somewhere, and you can kind of define the rules of what content types are accepted.

08:20:31 --> 08:20:39
Ben Golden: Um, when you're setting up the component, and then, you know, once someone's building experience with that component, they'll be governed by those rules.

08:20:39 --> 08:20:54
Ben Golden: And then third, and perhaps most importantly, is this notion of a slot. Um, so slots are really just sort of, like, the way in which you give some more freedom for what can be inside of a component or a template.

08:20:54 --> 08:20:58
Ben Golden: Um, based on component types.

08:20:58 --> 08:21:09
Ben Golden: So I might have, say, a, uh… like, a page template, and then up at the top, there's sort of, like, a banner section, and then I will say, like, okay, I'm gonna put… rather than putting, like, a hard…

08:21:09 --> 08:21:25
Ben Golden: forcing a particular banner component, I'm gonna put a slot in here, and I'm gonna set up the rules for that slot that it can use, like, a promotional banner, or an event banner, or, uh, you know, I don't know, some other banner, right? And so then, when someone's building an experience out of that template.

08:21:25 --> 08:21:46
Ben Golden: picking what goes in that top banner section, there are a certain number of things that they can choose from, and nothing more. Or, you know, if you want to configure it that way, you can give them infinite freedom, and they can just plop any component in there. Um, so slots are really sort of the place at a component level, rather than a property level design and content property level, where you kind of give freedom, or…

08:21:46 --> 08:21:48
Ben Golden: create constraint.

08:21:48 --> 08:21:49
Ben Golden: Yeah, Tim.

08:21:49 --> 08:22:03
Tim Corden: Stupid question alert, but I'm gonna… gonna go with it. Um, for these design properties, how… what are the kind of properties that are going to be defined within Contentful versus defined within the design system? And how does that potentially differ or overlap?

08:22:00 --> 08:22:02
Ben Golden: Yeah. Okay.

08:22:03 --> 08:22:25
Ben Golden: Great question. Basically what we've, we use this phrase to sort of summarize the approach that we're taking, which is opaque identifiers. We're trying to keep experience orchestration very channel agnostic so that we can add more channels and thus power not just web experiences, but mobile and email and et cetera.

08:22:25 --> 08:22:44
Ben Golden: And to do that, we have come up with this idea of opaque identifiers, where you sort of… we store the name of a design token, if that's… sorry, there's two, I'll get back to another thing in a second, but let's just say your design property is being set with a design token, which is sort of like a supporting entity that we have in the platform.

08:22:44 --> 08:22:54
Ben Golden: those design tokens, they have a name, like, um, I don't know, text weight, or font weight, or something like this, um, but they don't have a value.

08:22:54 --> 08:23:10
Ben Golden: they… so they don't know what the implementation detail is. Let's use color as a better example. Like, Contentful… they have, like, a Contentful blue and a Contentful yellow, but what the actual hex code is for that blue and that yellow is opaque to the platform. It's kind of, like, left to the implementation of.

08:23:10 --> 08:23:26
Ben Golden: the application code, once it sort of fetches the experience and renders everything, such that, you know, like, the marketer or whoever that's building the experience knows what options they have, Contentful Yellow, Contentful Blue, but they don't have to sort of know about any of the details that… the implementation details of that thing.

08:23:26 --> 08:23:41
Ben Golden: you know, colors may be an easier example, because everybody knows about hex colors, but, like, if you go into mobile, right, you know, the colors are not necessarily represented as hex values. You then also, sort of, think about padding and CSS stuff can be, like, quite a, like, complicated thing.

08:23:41 --> 08:23:51
Ben Golden: for… to expect marketers to understand if they're trying to set padding, as opposed to just saying, like, you know, padding is small, medium, or large, right? And just sort of picking from a design token.

08:23:51 --> 08:23:53
Ben Golden: Does that answer your question, Tim?

08:23:52 --> 08:23:57
Tim Corden: Yeah, so it's more like a reference to the design system.

08:23:57 --> 08:24:09
Ben Golden: That's correct, yeah. I mean, it is worth stipulating that you can also have manual values, like, we have this notion of design tokens, you know, that kind of provides some constraint here. You can also set it up, uh, kind of…

08:23:58 --> 08:23:59
Tim Corden: Cool.

08:24:09 --> 08:24:26
Ben Golden: more implementation level, if you want, and sort of say, like, oh, this design property is actually going to have CSS padding, and I'm going to expect the user to enter a value that's a number. So you kind of have that optionality, but we don't really think that that's probably what most people want to do.

08:24:27 --> 08:24:29
Tim Corden: Cool. Thank you.

08:24:28 --> 08:24:30
Ben Golden: Yeah, sure.

08:24:29 --> 08:24:39
Lara Isak: Just, if I can just quickly ask, so we're still gonna allow users to manually add values for, like, padding and margins and stuff like that?

08:24:39 --> 08:24:42
Ben Golden: Yes, you can, absolutely.

08:24:42 --> 08:24:43
Lara Isak: Okay.

08:24:44 --> 08:24:46
Lara Isak: I mean, okay. Yep.

08:24:47 --> 08:24:55
Tim Corden: But presumably with that, Lara, there's going to be a level of control that we can set as to what we want to do at a global scale, and what access we want to give users.

08:24:54 --> 08:24:58
Lara Isak: Yeah. Can we hide that from the users?

08:24:58 --> 08:24:59
Ben Golden: Hi.

08:24:58 --> 08:24:59
Denise Stokowski: Yes.

08:24:58 --> 08:25:01
Lara Isak: Do you not be able to manually add those things?

08:25:00 --> 08:25:03
Ben Golden: Yes, exactly, exactly. That's sort of like.

08:25:01 --> 08:25:10
Lara Isak: Oh, perfect. Okay. Perfect. Yeah, good. I really don't want users to be adding manually those values.

08:25:02 --> 08:25:06
Will Matos: Okay, good.

08:25:03 --> 08:25:05
Ben Golden: Matt.

08:25:07 --> 08:25:22
Ben Golden: Okay, great, perfect. That's… that's well aligned. Yeah, that's what we think, too. Um, so we… we kind of have the option for you to do, like, manual values, and they can set, like, you know, CSS padding or whatever they want, but we think that's pretty fucking dangerous, and, like, probably not what.

08:25:10 --> 08:25:11
Lara Isak: Okay.

08:25:12 --> 08:25:14
Lara Isak: Yeah, okay.

08:25:15 --> 08:25:17
Lara Isak: Mmhm.

08:25:20 --> 08:25:23
Lara Isak: Yeah, exactly.

08:25:22 --> 08:25:23
Ben Golden: It's an option.

08:25:23 --> 08:25:27
Lara Isak: Oh, perfect. Thank you. That's music to my ears. Thank you.

08:25:26 --> 08:25:28
Ben Golden: Cool, cool.

08:25:29 --> 08:25:37
Ben Golden: Okay, next section I'll dive into is sort of a little bit more about components, but also starting to talk about data assemblies and how that works.

08:25:37 --> 08:25:42
Ben Golden: Um, alright, so, first, on the component side of things.

08:25:42 --> 08:25:46
Ben Golden: We have this notion of coded and composite components.

08:25:46 --> 08:26:02
Ben Golden: And really templates for that matter. What we mean by coded versus composite is that a coded component is sort of like directly getting rendered in your application code. And that's usually it's like a very atomic component, like a button or an image or something.

08:26:03 --> 08:26:21
Ben Golden: Um, whereas composite components are kind of larger pieces that are made up of smaller building blocks, and can be created directly on our platform, just knowing the contract of those smaller coded components, rather than sort of having themselves a direct contract to application code.

08:26:22 --> 08:26:33
Ben Golden: And so, you know, the kind of idea would be, in a perfect world, you sort of import a bunch of atomic components, which are coded components, via our design system import tool.

08:26:33 --> 08:26:44
Ben Golden: And then you can start building, you know, larger components, like a card that uses a button and an image and header, etc, out of those smaller coded components.

08:26:44 --> 08:27:01
Ben Golden: and by doing that composition on the platform, right, we accomplish a lot more flexibility, kind of, within the platform to build, to make new things, without having as tight of coupling to application code every time you want to make something slightly new. So, you know, maybe you have a card.

08:27:01 --> 08:27:08
Ben Golden: Already, but you want to create a slightly different card, um, you know, layout of it differently, but you still are going to use the same fundamental components.

08:27:08 --> 08:27:20
Ben Golden: Thanks to this concept of composite versus coded components, you can do that entirely on the platform, and you don't have to, like, make any code changes to accomplish that, or at least that's the theory of how this works.

08:27:23 --> 08:27:32
Ben Golden: So that's coding composites, of course, feel free to holler with questions or whatnot on that, but then moving on to this… oh yeah, go ahead.

08:27:29 --> 08:27:31
Lara Isak: Oh.

08:27:31 --> 08:27:47
Lara Isak: Can I just ask one quick question? Are those going to be available throughout different templates? So if we build a composer, we can reuse it in any template. It doesn't matter. OK. But can we also restrict it to a specific template?

08:27:33 --> 08:27:35
Ben Golden: Yep.

08:27:43 --> 08:27:45
Ben Golden: Exactly.

08:27:47 --> 08:27:49
Lara Isak: Like, okay.

08:27:47 --> 08:27:51
Ben Golden: Yes, also, exactly. Yep, yep.

08:27:49 --> 08:27:51
Lara Isak: Okay, okay, thank you.

08:27:51 --> 08:27:52
Ben Golden: Sure.

08:27:52 --> 08:28:09
Ben Golden: Thanks for the question. Um, okay, so the other piece that I wanted to explain here is content… is this kind of concept of content binding. Um, you know, it's probably familiar from Studio, and I know we've… at least you and I, Laura, have talked about this before, so… probably familiar to other people as well, but, like, the idea is just that.

08:28:09 --> 08:28:26
Ben Golden: you're going to bind content in an entry somewhere into the content properties of these components, and then at delivery time, when you go to fetch an experience, you just get one big JSON entity back that has all that content hydrated into those components.

08:28:26 --> 08:28:30
Ben Golden: Rather than sort of, like, references that you have to go fetch or something like that.

08:28:30 --> 08:28:45
Ben Golden: And importantly, binding sort of has two parts to it. One, which is binding configuration, and so we've kind of been talking about how you have some optionality to a lot of these things, you can decide how much freedom or how much constraint you want.

08:28:45 --> 08:29:04
Ben Golden: binding configuration governs a lot of that. So you can say this component can be bound to these content types, um, or it can be bound to, like, any content type, right? Like, you make some decisions at this binding configuration step of how these components in presentation land will connect to content in a…

08:29:04 --> 08:29:06
Ben Golden: CMS land.

08:29:06 --> 08:29:09
Ben Golden: That's the… that's what we call binding configuration.

08:29:09 --> 08:29:24
Ben Golden: And then once you actually create an experience from a template, let's say, you're now governed by all that binding configuration. You have to… you as an experience builder have to, you know, pick from the available content types, or rather, entries of a content type.

08:29:24 --> 08:29:27
Ben Golden: that you want to bind to a given component.

08:29:27 --> 08:29:40
Ben Golden: That step we call binding. So the sort of binding configuration, which is setting up what's allowed, and then the actual, you know, kind of experience building step is where you actually do the binding based on that configuration.

08:29:44 --> 08:29:46
Ben Golden: Cool.

08:29:47 --> 08:29:58
Ben Golden: I'll try not to just, like, whip through slides, as people are probably processing, and questions don't necessarily materialize in one's head immediately, so I'll try and be a little slow here, but I'll go ahead and step to the next slide.

08:29:59 --> 08:30:17
Ben Golden: The next thing I want to talk about is not in that entity diagram. So, you know, a little hopefully levity here, but let's talk about it anyway. There's sort of these, this handful of supporting entities that, you know, are not those five that, that we drew, that I drew on the diagram at the beginning.

08:30:17 --> 08:30:25
Ben Golden: But are sort of important to at least be peripherally aware. So one of them we talked already about with Tim's question, which is this notion of design tokens.

08:30:25 --> 08:30:43
Ben Golden: Design tokens are these atomic, reusable, small entities that really just tell you the name and type of a design property without telling you the value of that property. And so, they also get imported by our design system import tool, and so you can get, kind of.

08:30:43 --> 08:31:01
Ben Golden: all those stored in the platform without, you know, doing a bunch of manual labor of clicking and creating them. At least that's the idea, we'll see as you actually use the tool and give us feedback, but, like, we think that works. So anyway, you've got the design tokens, that's, like, one piece that sort of, like, helps you.

08:31:01 --> 08:31:04
Ben Golden: Govern how design properties work.

08:31:04 --> 08:31:20
Ben Golden: The data configuration that I mentioned is really defined by kind of the sub-entity in the platform that, honestly, I don't think we will be exposed in any API terms, but I do think it's a little bit helpful to kind of understand that it is a thing.

08:31:20 --> 08:31:32
Ben Golden: this data types entity governs that data configuration that I was talking about. So there's sort of a separate sub-entity of data assemblies that manages the configuration part, data types, and then there's another sub-entity.

08:31:33 --> 08:31:34
Ben Golden: What?

08:31:34 --> 08:31:36
Ben Golden: It's happening.

08:31:36 --> 08:31:44
Ben Golden: Uh, my Chrome is forcing me to restart. Sorry, let me deal with that. Uh, and, um…

08:31:44 --> 08:31:50
Ben Golden: what was I saying? So, data sources are what govern the actual, like, binding, um…

08:31:50 --> 08:31:54
Ben Golden: Okay, maybe that's fine now. Okay, let's try this again.

08:32:05 --> 08:32:08
Ben Golden: And I think we're back.

08:32:08 --> 08:32:10
Ben Golden: Yeah. Cool.

08:32:11 --> 08:32:26
Ben Golden: Uh, okay. Um, last but not least, uh, I have this… I'll click through to this, but there's this big, long, scrolling image we've created that has a bunch of examples, like in a, you know, kind of contrived, uh.

08:32:26 --> 08:32:31
Ben Golden: Page build, um, that kind of shows how all these components.

08:32:31 --> 08:32:36
Ben Golden: Fit into an actual experience to just kind of help make it real a little bit.

08:32:36 --> 08:32:51
Ben Golden: Um, so I figured I'd pull that up, we can scroll around and sort of, you know, talk about it. People can ask questions, um, as much as it is helpful. Uh, before I do that, also on this slide for, you know, later, um, reference, there is a link to the public API reference.

08:32:52 --> 08:33:08
Ben Golden: for all this stuff I've been describing in the domain model, and then there's also a PDF I'll share. Actually, we can share just the Confluence link with you guys, since, you know, it's your internal. Um, but for customers, there's, like, a kind of customer-sanitized version in a PDF of this domain model that defines all of this that I've just.

08:33:08 --> 08:33:14
Ben Golden: kind of talked through and much more in a big document, as well as has this visual that we're about to look at.

08:33:14 --> 08:33:19
Ben Golden: So let me open this, I guess I need to switch my screen share…

08:33:19 --> 08:33:35
Ben Golden: To this tab now. Like I said, extremely long image. But let's zoom in. Oh yeah, one more note I'll make at the top here. In this image you'll see more things than I just talked you through.

08:33:35 --> 08:33:42
Ben Golden: Um, this concept of inline components and inline fragments, in addition to just fragments and components.

08:33:42 --> 08:33:59
Ben Golden: And also, the component we call here component type. This is just an artifact of, kind of, the evolution that we've been going through, like, we've made the names a bit cleaner, I think. So, component… wherever you see component type here, it's actually just referring to a component that I've been describing.

08:33:59 --> 08:34:18
Ben Golden: And then, like, just ignore the inline component versus inline fragment. That's kind of like a somewhat implementation detail-specific distinction that we felt like we needed to make for us building the platform, but I don't think it actually really matters. It's really just kind of referring to, like, once you've created an instance of a fragment rather than sort of the fragment existing on its own.

08:34:19 --> 08:34:24
Ben Golden: But anyway, caveat aside, so here's a big page, right? Um…

08:34:24 --> 08:34:41
Ben Golden: you can kind of see where all this stuff starts to fit in. So these pink things are design tokens, right? So for this header, you may have some design tokens that define the font, you know, of this thing being heading XL and color text primary, right? And so those are design tokens that.

08:34:41 --> 08:34:55
Ben Golden: editor can choose when they're building this experience. How much they get to choose is up to you when you set up the components and the templates and all that sort of stuff, but, you know, like, this is one potential configuration of all that.

08:34:55 --> 08:35:10
Ben Golden: Um, you get components here, right? Here's, like, probably a button component, um, and then another button component, and these, of course, are styled a bit differently, again, through those design properties and design tokens that are attached to these components.

08:35:11 --> 08:35:14
Ben Golden: Um, you might have…

08:35:14 --> 08:35:16
Ben Golden: Kind of, uh…

08:35:17 --> 08:35:19
Ben Golden: A grid that is like.

08:35:19 --> 08:35:29
Ben Golden: a fragment. You've got individual component feature cards down here, you know, again, with some.

08:35:29 --> 08:35:32
Ben Golden: Some design tokens being pulled in.

08:35:36 --> 08:35:44
Ben Golden: Here's a good one. Here's a slot, right? So, there's maybe, like, a quote content slot here.

08:35:44 --> 08:35:59
Ben Golden: And perhaps you could configure this to be, like, uh, either bind to a component, or you could either use a component that is like a, you know, that gets rendered like a text block here, or maybe you wanted to, you know, have the option for them to choose, like, uh.

08:35:59 --> 08:36:01
Ben Golden: a, uh…

08:36:01 --> 08:36:07
Ben Golden: Like, video preview and link to… that links out to, like, a, you know, live customer testimonial as opposed to a quote.

08:36:07 --> 08:36:20
Ben Golden: And you might get that flexibility, sort of, in that template via a slot to say you could use this thing or that thing. You can use the text quote or the video quote, but those are still your, kind of, only two options that you're allowed to do.

08:36:22 --> 08:36:25
Ben Golden: Let's see if there's anything more interesting.

08:36:26 --> 08:36:36
Ben Golden: Let's clean up. Yeah. And so we've also got sort of the data model around this. Let's let's skip past channel for the moment. But, like, here's, like, a template.

08:36:37 --> 08:36:43
Ben Golden: Um, and sort of what that data model might look like. I mean, I guess this is just empty.

08:36:44 --> 08:37:04
Ben Golden: Yeah, so here's, like, some additional, kind of, context around how this happens. So you've got a template, which has components, and then your components, you instantiate via an experience, and sort of start hydrating those up. You know, a fragment comes inside of there, uh, that's, like, reused, but then you also have.

08:37:04 --> 08:37:11
Ben Golden: Um, oh, sorry, a fragment is instantiated into an inline fragment. Kind of ignore that stuff, like I was saying.

08:37:11 --> 08:37:23
Ben Golden: And then you've got a data assembly that hydrates all this, and sort of, like, some detail around that. Maybe that's as much as is useful here. Any questions or things that you want to talk about or look at together?

08:37:23 --> 08:37:25
Ben Golden: Before we move on to the next section.

08:37:26 --> 08:37:39
Ivan Teso: Um, just, just a small question from my side, because you first, uh, before you mentioned that, uh, so the components should be, uh, atomic, uh, like buttons or something, like, really, really small.

08:37:39 --> 08:37:42
Ivan Teso: And then they can compose.

08:37:42 --> 08:37:57
Ivan Teso: you know, components in in assembly them. Does it mean that we need to import only those atoms? Because, for instance, in our component library, we already have like this sort of like pre composed component. But.

08:37:56 --> 08:37:57
Ben Golden: Okay.

08:37:58 --> 08:38:02
Ivan Teso: What should we do? What's best practice?

08:38:01 --> 08:38:08
Ben Golden: Yeah, great question. Uh, the… the ideal state that we think, you know.

08:38:08 --> 08:38:23
Ben Golden: customers, yourself, will want to be in eventually, is to have basically only your atomic components map, you know, like, as coded components map to application code, and then you build the composite components kind of in our system. Bit of a side note.

08:38:23 --> 08:38:36
Ben Golden: um, Denise and Zach have, on this call, have been sort of, like, working on what it might look like a little bit further down the line to not just import the atomic components from your codebase, but then also import.

08:38:36 --> 08:38:52
Ben Golden: kind of composite components from, like, Figma, where we can map those two together and recognize, like, oh, here's this larger card component that's made up of these three smaller components that I know about from the code, and so now I can just auto-create you the composite component in the platform.

08:38:50 --> 08:38:52
Ivan Teso: Okay.

08:38:52 --> 08:39:08
Ben Golden: Um, so that's a thing, um, but anyway, the… more to the answer to your question, I think we imagine the perfect state is that you mostly have your application code only tethered to these atomic components, and you build the composite ones out of that. That being said.

08:39:06 --> 08:39:07
Ivan Teso: Go on.

08:39:08 --> 08:39:11
Ben Golden: We very much expect, um…

08:39:11 --> 08:39:26
Ben Golden: some trans… uh, like, transitionary state, right? Where, like, you may start with your compose… your composed component as not actually being composed, but being this coded component that's bound to your application code.

08:39:26 --> 08:39:40
Ben Golden: Um, as a way to sort of get moving in the first place. And then perhaps over time, as you want to open up more flexibility around that component, you sort of refactor it into using the atomic components on the platform, and not being itself directly bound to the application code.

08:39:40 --> 08:39:56
Ivan Teso: Sorry, maybe it's getting too long, but there is a follow-up question. So how, like how the editors, because like some, like most of the time you ship, you know, these composite components, you know, in the code.

08:39:46 --> 08:39:47
Ben Golden: Yeah, please.

08:39:56 --> 08:40:03
Ivan Teso: And they are responsible, for instance, to handle responsiveness or these kind of things.

08:40:03 --> 08:40:04
Ben Golden: Mm-hmm.

08:40:03 --> 08:40:13
Ivan Teso: How an editor can handle this kind of thing? So maybe they build a section and they would like this section to behave differently on mobile.

08:40:22 --> 08:40:38
Ben Golden: Yeah, I mean, anyone else on the product development side, please jump in if you have thoughts on this that are, you know, more commerce than mine. I guess part of the answer to that is, we're still building it. And so, like, thinking about how, sort of, breakpoints and viewports, like, impact stuff.

08:40:38 --> 08:41:00
Ben Golden: But I think mostly the answer to that question is, like, they kind of won't have that flexibility. Like, they'll be able to choose which components they use, but since the, you know, how those components behave in, like, different viewports and stuff, uh, or not since, but, like, that will be defined more at the application code layer, and so they'll be able to choose components, but how they behave.

08:41:00 --> 08:41:11
Ben Golden: Um, and different viewports will still sort of be a bit opaque to them. I mean, they'll be able to see it in previews and stuff, but they won't be able to kind of control it. Rudolph, you wanna… you wanna add to that.

08:41:10 --> 08:41:21
Rodolphe Bouygues: Yeah, I think, like, I… plus one to the… some elements are still being figured out. I think what we're trying to do is still understand how we can allow you to make edits.

08:41:21 --> 08:41:36
Rodolphe Bouygues: per breakpoint. So, like, configure component types to hold different design values for specific breakpoints, so that you can handle, maybe, different alignment on a smaller viewport.

08:41:39 --> 08:41:45
Lara Isak: One question from my end. But, for example, if we import the atomic components.

08:41:45 --> 08:41:49
Lara Isak: Will we be able to give the editors flexibility then?

08:41:49 --> 08:41:55
Lara Isak: Like, for example, like, if we have just a button, and a description, and a title, and an image.

08:41:55 --> 08:42:01
Lara Isak: Well, that's basically the editors will assembly that, in the Excel.

08:42:01 --> 08:42:08
Lara Isak: Will then they be able to kind of put a title above the image on like a tablet viewport?

08:42:13 --> 08:42:21
Lara Isak: I mean, I'm kind of thinking about it, but because in this, then it makes sense. Like, if you have just the atomic.

08:42:15 --> 08:42:16
Ben Golden: Right.

08:42:21 --> 08:42:25
Lara Isak: Components which editors are then allowed to be able to kinda.

08:42:25 --> 08:42:41
Lara Isak: reuse themselves and ship them around. In my mind, then they should be able to also, on different breakpoints, like just tablet and mobile, be able to ship them like, you know, upside down images, you know, above the title and stuff like that.

08:42:41 --> 08:42:49
Lara Isak: So, just a question, just wanted to know if you guys thought of that, and if that's part of the Excel.

08:42:51 --> 08:42:59
Rodolphe Bouygues: I think maybe two-part answer to your question, like just leaving breakpoints aside for a minute.

08:42:53 --> 08:42:55
Lara Isak: Mm-hmm.

08:42:59 --> 08:43:15
Rodolphe Bouygues: on paper. Yes, editors can reorder elements, but it depends on how you configure Exo. And what I mean by that is you. You might create templates in Exo with.

08:43:15 --> 08:43:38
Rodolphe Bouygues: atomic components. But you might decide to only allow the editors to move around the full sections, so you won't give them access necessarily to the atomic components. You 2 things you can do, which is one you might decide, although I don't necessarily think that be a best practice to allow your editors to control the to actually go into the template editor and change those templates.

08:43:38 --> 08:43:46
Rodolphe Bouygues: Or you might decide to expose the, uh, atomic components in, uh, the experience editor. Um…

08:43:46 --> 08:44:08
Rodolphe Bouygues: though I do think that would be a pretty sort of low governance type of situation where you would have editors being piecing up pages from very small components. So that is possible. I think the question about, can you change basically the experience structure per breakpoint, I think, is probably one that we have to take back. But.

08:44:08 --> 08:44:21
Rodolphe Bouygues: Maybe just flipping around to a question is, like, do you have situations where at least you need that? Like, maybe a completely different experience structure based on the breakpoint? Or, like, different components that are available, not available?

08:44:20 --> 08:44:37
Lara Isak: Yeah, I mean, it's not really completely different. It's basically just, you know, if you want to flip an image to being, like, under the title to be above the title, or, like, left and right side. So I'm talking about really basic stuff, really basic changes to, on, like, a desktop versus mobile viewport.

08:44:37 --> 08:44:43
Lara Isak: Something that we already have on our mara.com, for example. Yeah.

08:44:40 --> 08:44:42
Ben Golden: Yeah, I think…

08:44:41 --> 08:45:01
Will Matos: Or I have an example too, Laura. So take for instance like a hero with like a title in the middle, right? So just image, title in the middle, right? A mobile that might look weird compressed. So the hero mobile might actually be like the image and then the title below the image or above it, right?

08:44:47 --> 08:44:49
Lara Isak: Yeah, yeah.

08:44:51 --> 08:44:52
Lara Isak: Mmhm.

08:44:54 --> 08:44:56
Lara Isak: Mmhm.

08:45:00 --> 08:45:01
Ben Golden: Mm-hmm.

08:45:00 --> 08:45:04
Lara Isak: Yeah, yeah, exactly, yeah.

08:45:03 --> 08:45:05
Ben Golden: Yeah, I think…

08:45:04 --> 08:45:19
Lara Isak: So basically my question is if this will be, if we will be able to allow editors to kind of do these, I mean, I kind of call it micro changes, but like basically layout shifts between the breakpoints.

08:45:15 --> 08:45:16
Ben Golden: Right.

08:45:19 --> 08:45:37
Ben Golden: Yeah, yeah, I mean, I think two things on that. One, right, like, your application code might automatically do that based on the viewport that it's in, and if that's the case, right, they'll be able to see that in the preview of XO, um, and thus kind of, like, know that that's happening and not be surprised or whatever.

08:45:37 --> 08:45:54
Ben Golden: So that's one component to it. The other is that you can also, sort of, give them the configuration of some of this sort of stuff via design properties. So, like, uh, one of our… we've been building a little demo environment with Aubrey that we're gonna use for design partner program stuff.

08:45:54 --> 08:46:09
Ben Golden: And one of the things that she encoded into it is, like, a component that has, like, an image on the left, text on the right, right? And then she added a design property that's a boolean that says, like, reverse order. And so, like, you as the editor can now toggle that and see, you know, the image and text switch.

08:46:09 --> 08:46:25
Ben Golden: And you, of course, see that in the preview, but ultimately, the actual positioning of it is defined by the application code, just reading that design property. So you can kind of use design properties to trigger behavior on the application code side, and thus, you know, kind of give some of that flexibility.

08:46:25 --> 08:46:26
Ben Golden: To the other side.

08:46:26 --> 08:46:37
Lara Isak: Yeah, yeah, that's exactly what we use now, kind of give the flexibility, but just on like a content type level. Yeah, thank you. I won't…

08:46:37 --> 08:46:41
Lara Isak: Hold the meeting any longer. Thanks.

08:46:38 --> 08:46:58
Ben Golden: No, no, no, that's great, thank you for the engagement. Um, alright, I'll jump into design system import now. This is, like, relatively quick, I don't think there's a ton to unpack here, but, you know, there's this thing in my original diagram of design system import that depends on the front end that's gonna try and make setting up your components faster and easier.

08:46:58 --> 08:47:13
Ben Golden: Um, the way it works, uh, there's some real live public documentation that you'll be able to access in addition to these slides, but there's really, like, kind of 3 interaction patterns for design import. One is, like, an interactive terminal UI.

08:47:13 --> 08:47:29
Ben Golden: So, you know, you can just kind of, like, talk to the CLI and it'll walk you through the steps. The individual steps of the design import are also broken out as individual CLI commands, so you can ignore the 2E and sort of just, like, step through each step if you want.

08:47:29 --> 08:47:43
Ben Golden: Um, you know, so that if you want to change things in between, or sort of review output before you go to the next step, you can. And then finally, we haven't built this part yet, but this is sort of, like, coming in the M2 scope, is…

08:47:43 --> 08:48:00
Ben Golden: Um, a GitHub to Contentful UI integration, so you can use the CLI to sort of, like, crawl your code and create the components, and then you would push that into your codebase, um, in GitHub with, like, a JSON file. And then on the UI in Contentful, someone can click a button.

08:48:00 --> 08:48:19
Ben Golden: that depends on a GitHub app integration to your codebase that goes and fetches that JSON file and lets them review and import those components. The idea being that, like, you know, maybe you want to, as a developer, go scrape everything out of your codebase and queue all that up, but then sort of, like, let your designer or, like, non-technical persona.

08:48:19 --> 08:48:37
Ben Golden: decide when the right time is to pull those things in. It's kind of less key for initial setup, but probably more valuable in the sort of maintenance cycle, potentially at least, where you might not want to just hard push new components into an environment where you're not, you know, like.

08:48:37 --> 08:48:43
Ben Golden: Uh, where other people are sort of dependent upon those changes or something. Yeah, Dev.

08:48:43 --> 08:48:54
Dev: Hey, yeah, um… asking this because I'm… I'm curious, having, uh, been trying out, like, the Figma integration that Scott's been working on, so…

08:48:53 --> 08:48:55
Ben Golden: Yep.

08:48:54 --> 08:49:08
Dev: Is there… will there be any, like, specific design system requirements, or, like, kind of formatting that we would need to adhere to in order to import the design system? So…

08:49:08 --> 08:49:23
Dev: reason I ask is, with the Figma integration, we had… we're gonna have to probably do some kind of attribute mapping, like, in Figma, to ensure that, like, relevant components in Figma can.

08:49:23 --> 08:49:29
Dev: map to, uh, like, the content model in Contentful, so, um…

08:49:29 --> 08:49:44
Dev: If there are any guidelines or anything along those lines that we could get proactive on and start, kind of, you know, doing some design system hygiene, then, you know, the sooner we have that, the quicker we can try and make it compatible.

08:49:45 --> 08:50:00
Ben Golden: Yeah, I mean, the… this design system import only works on, like, a JavaScript code base, just… so, like, there's that limitation, and sort of we've… I… Michael or Zach, you can maybe say more about this in a second, but, like, there's also sort of, like.

08:50:00 --> 08:50:20
Ben Golden: frameworks we've targeted to try and make sure it works well with, and, you know, so not, you know, if you have some fucking obscure, crazy JavaScript framework that maybe that doesn't work, obviously that's not the situation you guys are in. But, you know, basically the goal is we don't… you don't have to do any pre-work for us to be able to parse these components, is the goal. Though.

08:50:20 --> 08:50:27
Ben Golden: there may be some value in doing some of that. Uh, I don't know, Michael, Zach, if either of you want to add any more to that?

08:50:27 --> 08:50:37
DEN Crooked Stave: Yeah, I can speak to that for a second. Um, yeah, it works in JavaScript, TypeScript, and, uh, uh, common frameworks like React and Vue.

08:50:37 --> 08:50:52
DEN Crooked Stave: Um, and yeah, we made it, um, design system agnostic, so we tried to do the best we can, um, to automatically map that to Contentful compatible, um.

08:50:52 --> 08:51:07
DEN Crooked Stave: uh, entity types. Um, I will say, uh, that at the current moment, um, I'd still recommend, uh, reviewing those components, um, before they're actually imported, which is part of the, uh.

08:51:07 --> 08:51:19
DEN Crooked Stave: tooling process is giving you adequate review steps, um, to be able to do that. Um, just because every design system's a little different, so, um, making sure that it's actually what you want to be fully important.

08:51:22 --> 08:51:24
Dev: Okay, cool. Thanks.

08:51:24 --> 08:51:39
Tim Corden: And just on that, will we have the opportunity to kind of run through that interactive TUI and go get a view of what those steps are going to be, and figure out the level of flexibility as we're especially doing the preview and the checks before it's fully imported?

08:51:40 --> 08:51:50
Ben Golden: Yes, yeah, totally. And, like, the tools available now, there's links at the end of these slides, so you can try that as soon as you want.

08:51:42 --> 08:51:43
Tim Corden: Right.

08:51:47 --> 08:51:48
Tim Corden: Okay.

08:51:50 --> 08:51:51
Tim Corden: Sweet.

08:51:51 --> 08:51:55
Ben Golden: And of course, we would appreciate any feedback if you run into speed bumps.

08:51:55 --> 08:52:10
Ben Golden: Okay, so in addition to, of course, importing your design system via this tool, you can go create your design system manually, and I would guess that it's very common that you'll want to do some of that on the edges, in addition to whatever the design system import does.

08:52:11 --> 08:52:15
Ben Golden: The next session of the Design Partner Program.

08:52:15 --> 08:52:30
Ben Golden: Phase 2 stuff, uh, we'll talk about content modeling more, so we'll kind of, like, go into, like, how you do that in sort of the… in the UI a bit more, um, but just wanted to call out that you can also create this stuff manually, it's not purely the tool that creates the… the CLI tool that creates the design system at work.

08:52:30 --> 08:52:38
Ben Golden: Last thing on this, I thought it might be helpful to just kind of, like, step through the actual steps of the import process.

08:52:38 --> 08:52:53
Ben Golden: how it actually works under the hood. So, it scans your local files in your codebase, you know, uh, just, like, from the CLI to wherever you've got the repo checked out. Um, it's gonna then use, uh, um…

08:52:53 --> 08:52:59
Ben Golden: I think I'm gonna prompt you to kind of review those extracting components and make sure that it, you know, got them reasonably right.

08:52:59 --> 08:53:16
Ben Golden: The third step, uh, is… invokes, like, an AI agent. Uh, Michael, Zach, correct me if I've got this wrong, but this is sort of like a skill that you then go run in your own, you know, Claude code, or Codex, or whatever you're using, that helps you to assign the properties it found.

08:53:16 --> 08:53:24
Ben Golden: to either design properties or content properties, so that that's a less manual process, like trying to have the AI make the first guess, and then you review and approve.

08:53:25 --> 08:53:36
Ben Golden: Fourth step is, um, you know, correcting any of those definitions before you push them, and then you get, like, a diff, uh, you know, showing what all of this, kind of.

08:53:36 --> 08:53:47
Ben Golden: net effect, uh, once you import that into your Contentful system, and then you, of course, push that up to Contentful to create the entities in your space.

08:53:47 --> 08:54:04
DEN Crooked Stave: Yeah, I'll just add on, which you'll see, um, there's two ways you can bring it into Contentful. It's either through the, like, Contentful UI, where we'll have, like, a way to select the file and bring it on in after you've gone through this process, or you could just push it directly through the CLI, so…

08:54:04 --> 08:54:06
DEN Crooked Stave: Just want to call that.

08:54:05 --> 08:54:10
Ben Golden: The UI parts doesn't exist yet, right, Zach? Am I correct in saying that?

08:54:10 --> 08:54:15
DEN Crooked Stave: Um, that actually just got pushed over the line, so… Yeah, we'll get there.

08:54:12 --> 08:54:17
Ben Golden: Oh, wonderful. Nice. Late breaking. Great.

08:54:18 --> 08:54:24
Ben Golden: All right. Okay, we only have a few more minutes. So right, we started at 8.

08:54:24 --> 08:54:40
Ben Golden: Yeah, okay. Uh, but we're almost there, so thank you for your patience. Um, the last thing I want to explain is preview. Um, you know, this will probably not be too much of a surprise for this team, but here's how that works, right? You got presentation and content that feeds into this experience editor.

08:54:24 --> 08:54:26
Leah Shankland: Yeah.

08:54:40 --> 08:54:46
Ben Golden: which has kind of a form editor component, and then I preview, which is an iframe from your front end.

08:54:46 --> 08:55:04
Ben Golden: of course, the net effect of all this experience editor is to build an experience that you use via the delivery API to actually render your front end, but you probably, you know, either have, like, a staging environment or some preview environment that the preview iframe can depend on to, like, render these experiences, um.

08:55:04 --> 08:55:20
Ben Golden: via the preview API before they've been published as an editor is inside that experience editor editing. That's, you know, kind of same as the existing preview stuff. Inside the new navigation, this is where to find it. There's little settings down at the bottom of the new nav. Inside the settings, there's a content preview.

08:55:20 --> 08:55:36
Ben Golden: That, of course, takes you to the content preview, which looks, you know, like it did before all this XO stuff. A couple changes to setting up a content preview, though, that are worth calling out. Now, when you're creating a preview platform in these settings, you can select an entity type.

08:55:37 --> 08:55:56
Ben Golden: In addition to the content type that's already been there, you now can select component or template. Naming on this is a little bit weird. Template… choosing the preview for template maps to the experience preview when you're in the experience editor, and there is this experience.sys.id token you can put into your fallback URLs.

08:55:56 --> 08:56:13
Ben Golden: It's down here for templates, so there's a little mismatch there. Template, experience, I don't know, it's kind of weird, sorry. But yeah, you'll choose template for experience editor preview, and then component type is what you… what you're defining will… sorry, will preview these fragments as opposed to experiences.

08:56:13 --> 08:56:31
Ben Golden: Probably take you a minute before you get into those, but that's, you know, kind of how you'll do that one. Um, you have a fallback… you can set up a fallback URL for each of the component types that, like, handles all, uh, templates or all component type… components, um, and then you can also create.

08:56:31 --> 08:56:38
Ben Golden: targeted URLs for specific entities, if you wanna… if you need that sort of, like, flexibility.

08:56:40 --> 08:56:55
Ben Golden: Okay, and then, last but not least, uh, APIs and SDKs. We've got, um, Delivery and Preview SDK, uh, or sorry, Delivery SDK is live now. Here's a link to the repo. There's also a…

08:56:55 --> 08:56:58
Ben Golden: Delivery API reference, um…

08:56:58 --> 08:57:14
Ben Golden: PDF for customers, Confluence page I can share with you guys. Uh, there is a public API reference that'll be in, like, the public docs coming soon, I think, like, late next week. But in the interim, there is, you know, kind of a Confluence or PDF version of that reference that you can use.

08:57:14 --> 08:57:32
Ben Golden: The management API reference is live today. It's not, like, you know, indexed, but it is just publicly available. If you have the URL, you can get there, so that link is here. And then there's a management SDK. We can share the pre-release with you guys. We're kind of trying to sort out how we do that, since it's going to be in the same.

08:57:32 --> 08:57:45
Ben Golden: Contentful Management SDK, uh, we are a little bit careful about just shipping that and then bombarding support with all these questions of what is the… what are these experience things, um, that I see in the… in the CMA.

08:58:03 --> 08:58:05
Lucas Bresson: Thank you.

08:58:03 --> 08:58:08
Ben Golden: Any last questions now that we're bumping up against time?

08:58:08 --> 08:58:17
Lara Isak: Yes, what's next for us? What do we do now with all this information? What can we do?

08:58:13 --> 08:58:27
Ben Golden: Yeah, great, great question, great question. Kind of an important one. Um, so, we'll, we'll, uh, send a message in Slack once it's actually done, but actually, we, we, did we already enable your space for XO stuff?

08:58:17 --> 08:58:18
Lara Isak: Yeah, I…

08:58:26 --> 08:58:38
Lucas Bresson: Yeah, we've got the onboarding guide and we've got a few steps. We're planning to go through the design system import and importing the data, like control dump and everything.

08:58:27 --> 08:58:28
Ben Golden: Okay.

08:58:28 --> 08:58:30
Lara Isak: Yeah, yeah. Yep, yep, yep.

08:58:28 --> 08:58:30
Will Matos: There we go.

08:58:38 --> 08:58:41
Lucas Bresson: In the… today or tomorrow, I think.

08:58:40 --> 08:58:42
Ben Golden: Perfect.

08:58:41 --> 08:58:47
Leah Shankland: And just one question, do you all have your use case like identified for what you're like?

08:58:47 --> 08:58:51
Leah Shankland: Trying to build with XO as a starting point.

08:58:52 --> 08:58:57
Will Matos: Uh, Contentful.com, just, like, rebuild what we currently have in EXO.

08:58:58 --> 08:59:00
Will Matos: is our use case. Mm-hmm.

08:58:58 --> 08:58:59
Leah Shankland: Okay.

08:59:00 --> 08:59:03
Denise Stokowski: And I think we're going to start.

08:59:01 --> 08:59:16
Tim Corden: I think we should get some more definition around that, I think, in terms of whether that's the phasing, and I think we talked a little bit around what makes sense to start with, and also with availability of what's the functionality that's being built out in XO.

08:59:15 --> 08:59:17
Denise Stokowski: Yeah.

08:59:17 --> 08:59:22
Tim Corden: how we run through that, but we could probably define that collectively, um, in a bit more detail, I think.

08:59:22 --> 08:59:27
Denise Stokowski: Yeah, because I think we were talking about Campaign Hub as, like, a starting…

08:59:27 --> 08:59:43
Denise Stokowski: use case. So we'll just… I don't know if we went through this with you guys, but I think you've seen it probably in some of our presentations, is because we're not… we haven't released everything that we plan to.

08:59:31 --> 08:59:32
Will Matos: Mm-hmm.

08:59:42 --> 08:59:43
Will Matos: Mm-hmm.

08:59:43 --> 08:59:58
Denise Stokowski: XO here, and they'll be, like, every month you'll get more functionality. There may be certain parts that just ought to wait till we complete that piece of it, so I think campaign.

08:59:54 --> 08:59:55
Ben Golden: Yep.

08:59:58 --> 09:00:02
Denise Stokowski: Hubs seem to be a good starting one to work with.

09:00:02 --> 09:00:10
Denise Stokowski: But I think if you guys look at, like, design system import, there's no reason necessarily to constrain.

09:00:10 --> 09:00:12
Denise Stokowski: those steps.

09:00:12 --> 09:00:26
Denise Stokowski: Right? So it'll be, like, what template should we build out? What experiences should we build out? Um, and being, um, providing guidance to you of which ones make sense now, which ones maybe we should wait for.

09:00:27 --> 09:00:28
Will Matos: Okay.

09:00:27 --> 09:00:28
Rodolphe Bouygues: Yep.

09:00:28 --> 09:00:40
Rodolphe Bouygues: I think, Will, you had shared one, I think, of the product landing pages as a possible candidate. I think what I would suggest, maybe we should align on…

09:00:36 --> 09:00:37
Will Matos: Right.

09:00:40 --> 09:00:57
Rodolphe Bouygues: over Slack, um, so that we can get a few pages before the… the modeling session, um, so that we have time to also start thinking about how to break down those pages, um, so maybe we can just, uh, exchange over Slack, like, I see we're at time, but…

09:00:42 --> 09:00:43
Will Matos: Mmhm.

09:00:57 --> 09:00:59
Rodolphe Bouygues: Um, shouldn't be too difficult.

09:00:59 --> 09:01:01
Rodolphe Bouygues: I… I can…

09:00:59 --> 09:01:01
Will Matos: Okay, sounds good.

09:01:00 --> 09:01:01
Leah Shankland: Bye.

09:01:01 --> 09:01:18
Leah Shankland: Cool. I'll send — we have what we're calling an engagement brief where we'd love to have each design partner outline the use case and their goals. So I think maybe we can use that as the document to align on what you all can start tackling. So I will share that with the kickoff deck.

09:01:10 --> 09:01:11
Tim Corden: Perfect.

09:01:18 --> 09:01:36
Leah Shankland: Ben will, um, share the technical stuff we went over today, and then I think once we get the use case aligned, we can set up that next, um, content modeling session to dive into, like, really where to get going. But feel free to start poking around. Obviously, you have a lot of links and documentation, so…

09:01:36 --> 09:01:40
Leah Shankland: Let us know as you get into it and if you have any questions.

09:01:40 --> 09:01:44
Tim Corden: Thank you so very much. And Ben, appreciate it considering not feeling so well.

09:01:40 --> 09:01:41
Leah Shankland: All right.

09:01:43 --> 09:01:49
Leah Shankland: Yeah. Great job, Ben. All right. Thanks. Bye.

09:01:45 --> 09:01:46
Tim Corden: Thank you.

09:01:45 --> 09:01:46
Ben Golden: Thanks, Sam.

09:01:46 --> 09:01:48
Ben Golden: See y'all.

09:01:48 --> 09:01:50
Tim Corden: Ciao.

09:01:48 --> 09:01:50
Will Matos: Thanks so much, guys.

```
