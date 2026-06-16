---
title: "Stage/Merge and Assets Strategy"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Zachary Yankiver
  - Prashanth Veeranki
  - Ahmed
  - Xavi
  - Manuel
  - Tyler Collins
  - Carl
  - Michelle
  - Adam
customers: []
topics:
  - experience-orchestration
  - stage-and-merge
  - design-system-import
  - component-import
  - assets
  - dam
  - brand-audit
  - brd
  - rfc
status: processed
confidence: high
---

# Stage/Merge and Assets Strategy Transcript

Source file: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/transcript.txt`

```text
09:07:20 --> 09:07:22
Prashanth Veeranki: Hi.

09:07:21 --> 09:07:23
Zachary Yankiver: Hey!

09:07:23 --> 09:07:25
Prashanth Veeranki: I think I was on a different call.

09:07:26 --> 09:07:30
Zachary Yankiver: Sorry, my computer was on mute. What was that?

09:07:30 --> 09:07:34
Prashanth Veeranki: I think I was in a different call, uh, because I was in a Zoom meeting, but…

09:07:34 --> 09:07:36
Prashanth Veeranki: Yes.

09:07:34 --> 09:07:39
Zachary Yankiver: Hopefully that wasn't my bad.

09:07:38 --> 09:07:40
Prashanth Veeranki: All good.

09:07:40 --> 09:07:42
Prashanth Veeranki: How you doing?

09:07:42 --> 09:07:44
Zachary Yankiver: Good, how are you, man?

09:07:45 --> 09:07:49
Prashanth Veeranki: Good. Things are busy, but going well.

09:07:49 --> 09:07:51
Zachary Yankiver: Yeah.

09:07:49 --> 09:07:55
Prashanth Veeranki: Trying to balance a little bit of BRD stuff along with all of the things that are actually going on.

09:07:54 --> 09:08:10
Zachary Yankiver: Yeah, that's, uh, that's the challenge, right? Is like staying in the weeds with the current and flight stuff while balancing it with the BRD stuff. Um, I've been working on some ways to make that easy for the Applied AI Solutions team where like.

09:08:10 --> 09:08:20
Zachary Yankiver: I created a bunch of skills that you can just, like, collect discovery context and, like, build out your opportunities, then that can then just, like, ship.

09:08:20 --> 09:08:23
Zachary Yankiver: a one-pager, and then a BRD.

09:08:23 --> 09:08:31
Zachary Yankiver: So, hopefully that makes our lives easier, and if it does, I'm sure we'll share out what that looks like to the rest of Prague.

09:08:24 --> 09:08:26
Prashanth Veeranki: Nice.

09:08:32 --> 09:08:33
Prashanth Veeranki: Nice.

09:08:32 --> 09:08:34
Zachary Yankiver: But yeah.

09:08:34 --> 09:08:37
Prashanth Veeranki: So you wanted to chat about stage or merge?

09:08:36 --> 09:08:48
Zachary Yankiver: Yeah, I'll, I'll give you a little bit of context if, uh, if that's helpful. Um, just regarding design system import, when we originally built out the PRD.

09:08:48 --> 09:09:01
Zachary Yankiver: uh, the fractional PRD for EXO, um, I called this out as a dependency. The main… the main reason is, um, when you are importing your components, um, they're…

09:09:01 --> 09:09:11
Zachary Yankiver: We need a way to, like, understand, okay, if somebody… if a development team, like, updated their components or made any changes.

09:09:11 --> 09:09:28
Zachary Yankiver: What happens in Exo and like if there's like a breaking point where like if this component gets imported and it's already being used, but it's going to change something enough to break where it's being used in their production and channels.

09:09:28 --> 09:09:44
Zachary Yankiver: Um, what does that look like? How does it manage? How do we like allow either designers or developers to like recognize that, say, go and do it anyways, or like make adjustments, um, within that kind of stage and merge area. So that's.

09:09:28 --> 09:09:29
Prashanth Veeranki: Yep.

09:09:44 --> 09:09:49
Zachary Yankiver: that's the reason behind it. Right now, we've got to work around, I think, like…

09:09:49 --> 09:10:16
Zachary Yankiver: in the design system import, um, we, like, are flagging it through our terminal UI right now, um, and just, like, um, and I think also we do have, like, through the import flow, um, ways where we plan to, like, flag components and, like, indicate, but it's just an indication, it's not, like, a resolution. Um, so, uh, yeah, so that's kind of why I bring it up, I think.

09:10:17 --> 09:10:18
Zachary Yankiver: Uh, what?

09:10:17 --> 09:10:18
Prashanth Veeranki: Yeah.

09:10:18 --> 09:10:23
Zachary Yankiver: Wanted to see what that looks like for your scope.

09:10:22 --> 09:10:32
Prashanth Veeranki: What was your overlap with, like, decisions that were made from, like, the UI library stuff? Because they also had, like, some staging approaches and decisions that they had to make.

09:10:32 --> 09:10:38
Zachary Yankiver: No idea. Haven't really gotten that far.

09:10:35 --> 09:10:37
Prashanth Veeranki: Okay. Yeah.

09:10:38 --> 09:10:54
Prashanth Veeranki: Yeah, because I think there's a couple of different things like in flight like on the publishing side of things, and also the staging aspects there like we only started that. Now the goal is in the next like 2 weeks to have the Rfc. Done there, and we are also.

09:10:53 --> 09:10:55
Zachary Yankiver: Mm-hmm.

09:10:54 --> 09:11:08
Prashanth Veeranki: Because of that, having discussions of, okay, if we want to stage something, what kind of container do we use? We have a couple of different routes that we can go there, and that will impact how it looks like. So right now, it's very much open on the technical side.

09:11:08 --> 09:11:22
Prashanth Veeranki: I'm working with Ahmed, the engineer, on this. So on that, to give you a clearer picture of what it looks like, it'll only be after that. I think once we know what kind of primitive you want to use for it.

09:11:22 --> 09:11:26
Prashanth Veeranki: But this was also a topic that was ongoing for, um…

09:11:26 --> 09:11:28
Prashanth Veeranki: um…

09:11:28 --> 09:11:42
Prashanth Veeranki: For the UI library stuff. So they kind of were looking at approaches that they can use without too much dependency on this. I honestly don't know what exactly they've done, but Xavi wanted to share that later this week.

09:11:42 --> 09:11:52
Prashanth Veeranki: Might be good to reach out to her as well, to understand what they're doing on that front, because that's also very much component-type specific.

09:11:52 --> 09:11:54
Zachary Yankiver: Who was that?

09:11:55 --> 09:11:59
Prashanth Veeranki: Xavi from Content Ops.

09:12:01 --> 09:12:04
Zachary Yankiver: How do you pronounce, how do you spell?

09:12:03 --> 09:12:08
Prashanth Veeranki: Yeah, I'll just hand you her.

09:12:04 --> 09:12:05
Zachary Yankiver: shop.

09:12:06 --> 09:12:08
Zachary Yankiver: Yeah, yeah, yeah.

09:12:09 --> 09:12:22
Prashanth Veeranki: Because she was also talking to us quite a bit on, like, what are we doing on that front? And they were quite, like, they were quite a bit ahead on, like, being able to invest into that than we were, because we're only getting started on that now.

09:12:22 --> 09:12:25
Prashanth Veeranki: Um, yeah, I… like, I have, uh…

09:12:26 --> 09:12:39
Prashanth Veeranki: idea… like, an ideal of what this would look like, but I think we need to go into the technical feasibility of that as well, to see if that's where we're gonna go. But I would like to use, like, the releases that we have for, um…

09:12:39 --> 09:12:44
Prashanth Veeranki: Uh, that we use for Timeline as well, to, uh, to use them also, uh.

09:12:44 --> 09:12:59
Prashanth Veeranki: for a staging purpose, and essentially that we would always have like one staging release that can be anytime. You're updating a component type. You can decide to stage it. It'll be added to that staging release. You can directly publish it, or if you want to.

09:12:59 --> 09:13:06
Prashanth Veeranki: add a bunch of other changes, it'll also be added to the staging release, and that kind of stays constant. Always, that you can go through that.

09:13:06 --> 09:13:20
Prashanth Veeranki: And have it work in a way that, uh, from, like, the web app itself, everything resolves based on the staging release, but from delivery side, it will only resolve based on what's actually published.

09:13:19 --> 09:13:21
Zachary Yankiver: Yeah.

09:13:21 --> 09:13:30
Zachary Yankiver: Yeah, that makes sense. I'm wondering if it's worth getting, like, all of our technical counterparts in a room with whoever's building.

09:13:30 --> 09:13:46
Zachary Yankiver: your RFC out, and just, like, seeing if it's worth talking about what Shabi's working on, what my team's working on, to, like, mitigate some of those, like, changes to components, um, and then make sure they're all on the same page for, like, what that end solution could look like.

09:13:46 --> 09:14:03
Prashanth Veeranki: Yeah, I mean, on that, like, thing right now, like, Manuel is the main tying piece on, like, what's going on with all of this stuff. From my discussion with him in terms of, like, how we want to go about it with all of the other pieces, I think we need to come to a decision on.

09:14:04 --> 09:14:14
Prashanth Veeranki: what kind of primitive and container we want to use for these changes, and then we can see how that fits to all of the other kind of cases that we'll also need to stage.

09:14:14 --> 09:14:26
Prashanth Veeranki: rather than kind of going in of, like, in this scenario, this makes sense, and so on, because also, I think we have limited time to implement, and we need to decide what comes with how much weight.

09:14:26 --> 09:14:34
Zachary Yankiver: Yeah. I thought this got de-scoped completely. I'm surprised it just got picked up.

09:14:26 --> 09:14:29
Prashanth Veeranki: So that's why, yeah.

09:14:33 --> 09:14:46
Prashanth Veeranki: So it it did get descoped and it was. It was just kind of floating about, and it kind of started with also, I think, from my side, asking a lot of questions around the publishing piece, because.

09:14:46 --> 09:14:53
Prashanth Veeranki: Even now, like, with what we have there, like, hitting the publish button is just a bit of, like, a guessing game of what's gonna happen.

09:14:53 --> 09:14:54
Zachary Yankiver: Mm-hmm.

09:14:53 --> 09:15:00
Prashanth Veeranki: And I think there's a lot of bits and pieces missing, and as much as we wanted to kind of shift it out, I think it…

09:15:00 --> 09:15:12
Prashanth Veeranki: it became more and more clear, also from, like, I think the design partner, uh, uh, side of it, like, a lot of, like, questions come up, like, how do I know when I make a change, like, what's gonna happen? Uh…

09:15:12 --> 09:15:27
Prashanth Veeranki: So, I do think it takes… it does play a larger role in it. I think Carl was also concerned about it. So, that's kind of where, like, uh, started this topic again, and now it got prioritized, and we're now also, like, uh.

09:15:18 --> 09:15:19
Zachary Yankiver: Mm.

09:15:27 --> 09:15:32
Prashanth Veeranki: the sixth exosquad, which is going to change.

09:15:29 --> 09:15:45
Zachary Yankiver: Yeah. Uh, all right. Well, I think that's helpful context. Maybe then if you, if we need to decide what those primitives are of like where, like where staging will live and how, you know, how that's set up, uh, then just like.

09:15:32 --> 09:15:34
Prashanth Veeranki: That's… yeah.

09:15:41 --> 09:15:43
Prashanth Veeranki: Yep.

09:15:45 --> 09:15:52
Zachary Yankiver: keep me in the loop, and, like, as the RFC is built out, um, like.

09:15:52 --> 09:16:02
Zachary Yankiver: I think it'll be helpful to get, like, our, um, staff engineer, Tyler Collins, to just, like, review it and make sure we…

09:16:03 --> 09:16:18
Zachary Yankiver: Um, understand it so that we can build towards that direction if we want to, like, make changes to anything we're doing to enable that from, like, a component import perspective and, like, what that might look like. Um…

09:16:08 --> 09:16:10
Prashanth Veeranki: Yep.

09:16:18 --> 09:16:21
Zachary Yankiver: Once once things get staged so.

09:16:22 --> 09:16:26
Zachary Yankiver: Yeah, I think that that's fine. We can just kind of.

09:16:23 --> 09:16:24
Prashanth Veeranki: Okay.

09:16:25 --> 09:16:34
Prashanth Veeranki: I think, uh, once we have even, like, a drafty version of the RFC, like, I'll get Ahmed to share that around. Uh, I think, uh…

09:16:34 --> 09:16:48
Prashanth Veeranki: both like on your side, and also from the content side. I think there's like quite a bit of an overlap, and we can get feedback on it. And I guess we'll also it'll also go through like an architecture review for for detail.

09:16:46 --> 09:16:53
Zachary Yankiver: Yeah, that's fair. Yeah, but I'd say before that, probably good to share it out anyways, to, like, make sure.

09:16:52 --> 09:16:53
Prashanth Veeranki: Yeah.

09:16:53 --> 09:16:57
Zachary Yankiver: all the pieces are considered. Okay, yeah, that's…

09:16:55 --> 09:17:01
Prashanth Veeranki: But yeah, but the state of it is that we started working on this last week.

09:16:59 --> 09:17:15
Zachary Yankiver: Okay, that's fair. I thought you were a little further along, so probably could have resolved this through a Slack chat, but it's okay. Yeah, exactly. I mean, and while I have you, I did want to touch on the new assets.

09:17:06 --> 09:17:10
Prashanth Veeranki: All good. It was nice to catch up.

09:17:15 --> 09:17:18
Zachary Yankiver: As well, I know, um…

09:17:18 --> 09:17:27
Zachary Yankiver: that got deprioritized, but I'm assuming we're picking that back up, or is that something we're still considering? Um…

09:17:25 --> 09:17:33
Prashanth Veeranki: Yeah. So I mean, the plan is to basically resubmit the BRD again. I want to beef it up a little bit.

09:17:33 --> 09:17:41
Prashanth Veeranki: Um, if, uh, like, so far, like, there are some insights here and there that I have, uh, to kind of add to it, um…

09:17:41 --> 09:17:58
Prashanth Veeranki: I… like, Michelle has also had, like, quite a few different calls scheduled on some topics around working together with Contentful and external dams that I want to look at and see, like, what input we have for that as well. So, I think the case to be made is the same. Like, I think in the last.

09:17:59 --> 09:18:09
Prashanth Veeranki: months, the main feedback around, like, assets has just been that the user experience is terrible. I think that fundamental part doesn't go away.

09:18:04 --> 09:18:06
Zachary Yankiver: Yeah, um…

09:18:09 --> 09:18:20
Prashanth Veeranki: But, yeah, I think there I'll also have a discussion with Carl in the initial BRD chat as well, but I think that will continue. And also.

09:18:18 --> 09:18:20
Zachary Yankiver: Yeah.

09:18:20 --> 09:18:26
Prashanth Veeranki: the whole Salesforce side of things in mind, I think it's also still going to be a topic to kind of go further into it.

09:18:25 --> 09:18:35
Zachary Yankiver: Yeah, I honestly… I mean, they don't have… Salesforce doesn't have a DAM, it's still, like, gonna be useful to have that integration. I don't think that changes anything from, like…

09:18:35 --> 09:18:44
Zachary Yankiver: an integration perspective, and if anything, partners like Binder will probably even be more eager, I would assume? Um…

09:18:43 --> 09:18:44
Prashanth Veeranki: Now…

09:18:44 --> 09:18:58
Zachary Yankiver: But, uh, but yeah, I think… and then, like, since we built out that original BRD, um, there's been a little bit of changes in, like, partnership ownership, which is, um, now, um…

09:18:58 --> 09:19:00
Prashanth Veeranki: Adam, right?

09:18:59 --> 09:19:14
Zachary Yankiver: Adam, yeah, Adam is… is owning that, so we'll just have to, like, work with him a little bit about, uh, on, like, what that looks like for Binder. I can, you know, I'll still share that relationship with… with him to, like, make sure from a technical.

09:19:14 --> 09:19:21
Zachary Yankiver: perspective, they're building the right thing, but I think, you know, from, like, a go-to-market perspective, he'll have a better idea of, like.

09:19:21 --> 09:19:27
Zachary Yankiver: what that should look like, but I think we're a little far out from that anyways.

09:19:26 --> 09:19:47
Prashanth Veeranki: Yeah, I mean, like, I think for me, the the main part, like as much as you try not to think about that perspective like you do think about it from the salesforce perspective, like, I think what changes is so like. I also asked Carl about this in terms of like what they asked around assets, and I think that was also a big part. They asked a lot of questions on, and they.

09:19:47 --> 09:19:55
Prashanth Veeranki: We're trying to find out what functionalities we have, but I think we will serve as a layer for.

09:19:55 --> 09:20:12
Prashanth Veeranki: governed and ready to use content as well as assets. So if you want to use that data elsewhere to build whatever experiences that you want, you need to know what's ready to go out and what's usable, and that shifts a little bit also in terms of like.

09:20:13 --> 09:20:20
Prashanth Veeranki: Like, partnership strategy and the way we want to integrate to… for a big part, we were always kind of…

09:20:20 --> 09:20:26
Prashanth Veeranki: You can use the references, but, like, everything stays in the dam and so on, but we might…

09:20:26 --> 09:20:38
Prashanth Veeranki: possibly want to be in the direction of owning these assets in a way that we take over the delivery, and things kind of go through, like, our APIs as well. I think that would be possibly, like.

09:20:35 --> 09:20:36
Zachary Yankiver: Mm-hmm.

09:20:38 --> 09:20:40
Prashanth Veeranki: a shift to.

09:20:41 --> 09:20:51
Prashanth Veeranki: You know, if they want to use it downstream, like, from a Salesforce perspective, they're not going to start connecting to, like, the DAMS APIs to start extracting data, right?

09:20:51 --> 09:20:56
Zachary Yankiver: Yeah, that makes sense. Okay. Yeah.

09:20:58 --> 09:21:02
Prashanth Veeranki: But yeah, I'll I'll share more on that as I have more right now. Yeah.

09:20:58 --> 09:20:59
Zachary Yankiver: Uh…

09:21:00 --> 09:21:10
Zachary Yankiver: Yeah, I mean, and if there's anything net new you think of from the integration standpoint that I need to add into the BRD, let me know. But I think.

09:21:10 --> 09:21:13
Zachary Yankiver: What I had before is still true.

09:21:13 --> 09:21:15
Zachary Yankiver: Um…

09:21:14 --> 09:21:21
Prashanth Veeranki: I think the… most of it is the same. It's… it's… I think I just want to add a little bit more, like…

09:21:21 --> 09:21:31
Prashanth Veeranki: the justification was, uh, was there, but I think there's, like, there's even more to be found. I'd like to add that to it, uh, just to kind of keep that clear.

09:21:30 --> 09:21:31
Zachary Yankiver: Got it.

09:21:31 --> 09:21:34
Prashanth Veeranki: And yeah, and then we'll see where it goes.

09:21:32 --> 09:21:43
Zachary Yankiver: And then, and then I'm also building another BRD for like brand audit and like AI context, um, that I think.

09:21:43 --> 09:21:54
Zachary Yankiver: Some of that being managed in a dam can, like, add into that context somehow, so there might be some, like, overlap and interrelation there as well.

09:21:54 --> 09:22:00
Zachary Yankiver: So I'll have to give that a little bit more thought as I start building out that BRD. I'm still, like…

09:22:00 --> 09:22:08
Zachary Yankiver: looking to get approval first to, like, go and build the BRD, so… once I get through that phase, then I'll… we'll probably…

09:22:04 --> 09:22:05
Prashanth Veeranki: Yeah.

09:22:08 --> 09:22:23
Zachary Yankiver: collaborate a little bit more there, but, like, even using, you know, the new assets primitive as a brand audit opportunity as well, like, whether or not it's through a DAM or just internally.

09:22:23 --> 09:22:26
Zachary Yankiver: It's also, like, a good way to kinda…

09:22:26 --> 09:22:31
Zachary Yankiver: Assume that context and make sure it's staying within those confines.

09:22:31 --> 09:22:35
Prashanth Veeranki: Yeah, I mean, I think right now my biggest concern is still, like.

09:22:35 --> 09:22:46
Prashanth Veeranki: for the cycle, like, where do we stand on the XO side of things? How many fast-follow topics are there? Like, probably the higher priority, uh, and, like.

09:22:46 --> 09:22:50
Prashanth Veeranki: If this will even, if we'll become the same situation.

09:22:47 --> 09:23:08
Zachary Yankiver: Yeah, I would assume there's some teams ramping up and some teams ramping down. Like I know we've got a, a few more things to deliver for M two, but we'll, but like also we've got this whole new like resource matrix model in the Denver office with all of our engineers, which like I think will give us a little bit more flexibility to take on.

09:23:09 --> 09:23:12
Zachary Yankiver: A couple other things, which will be good.

09:23:13 --> 09:23:14
Prashanth Veeranki: Cool.

09:23:13 --> 09:23:20
Zachary Yankiver: Yeah. All right. Well, thanks, Sean. Good catching up. Talk to you later.

09:23:14 --> 09:23:15
Prashanth Veeranki: All right.

09:23:18 --> 09:23:21
Prashanth Veeranki: I'll keep you updated on the staging stuff.
```
