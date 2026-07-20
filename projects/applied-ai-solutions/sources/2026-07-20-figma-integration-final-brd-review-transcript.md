---
title: "Figma Integration Final BRD Review - Raw Transcript"
date: 2026-07-20
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Karl Rumelhart", "Jeff Gabriel", "Alex Wood", "Niko Berry"]
customers: []
topics: ["figma-integration", "brd", "design-system-import", "exo"]
status: processed
confidence: high
---

# Figma Integration Final BRD Review — Raw Transcript (2026-07-20)

Note: the first portion of this call (Niko Berry / Karl Rumelhart / Jeff Gabriel) covers a separate mobile/XO business-case discussion that precedes Zach's Figma Integration BRD review. Included here for full source fidelity; see the meeting summary for the Figma-focused synthesis.

08:00:31 --> 08:00:32
Niko Berry: Yeah.

08:00:36 --> 08:00:56
Niko Berry: This is something I think that we could do some more work to size out, but there are two angles on this one. One is it enables, like, deeper value realization for existing Contentful customers by allowing them to, like, use Contentful on mobile. They, like, maybe make more money off of them by getting additional spaces if that, like.

08:00:56 --> 08:00:57
Karl Rumelhart: Mm-hmm.

08:00:56 --> 08:01:11
Niko Berry: If the multiple teams controlling surfaces, like, the same surface is something that, like, bears out, it could also help us win a bit more, because we have seen a couple of lost deals on this.

08:01:11 --> 08:01:17
Niko Berry: That suggests that we could benefit from having a stronger mobile story.

08:01:17 --> 08:01:31
Karl Rumelhart: Okay, this is cool. I know we're at time. I think this is pretty good. I think this is, I mean, this is pretty, pretty strong, overall strong argument. I think it's hard, a little bit hard, like I said, it was the beginning to sort of argue from the market that we're not.

08:01:31 --> 08:01:47
Karl Rumelhart: serving today on the data that we have, unless we see the market externally. Um, but in terms of the actual, I mean, it seems that's obvious that we need to, like, properly support XO on mobile. I think this preview question and what you get with a potentially larger investment there.

08:01:47 --> 08:01:58
Karl Rumelhart: I'm hopeful we have some new preview tech, everybody's telling me we have some new cool thing that Alex B. is very excited about, that maybe we're gonna solve all their problems. Um, in case, I guess, we get, like, get a runner.

08:01:47 --> 08:01:49
Niko Berry: Mmhm.

08:01:54 --> 08:01:55
Niko Berry: Yeah.

08:01:55 --> 08:01:59
Niko Berry: I'll have a look at that, and, like, we'll see what comes out of it.

08:01:58 --> 08:02:05
Karl Rumelhart: But in general, if we're saying that there's a big-ass investment in Preview, we better be really clear on.

08:02:05 --> 08:02:11
Karl Rumelhart: Is that just an investment we have to make? Is that, uh, buys us another 2% market share? Buys us…

08:02:11 --> 08:02:22
Karl Rumelhart: nothing… I mean, I don't know, whatever, like, um, we should… we should make sure we're… we have a pretty strong point of view. You do, but let's make sure we can get that, you know, fully backed up, and…

08:02:22 --> 08:02:25
Karl Rumelhart: But yeah, generally good here.

08:02:24 --> 08:02:32
Jeff Gabriel: I think with Preview as the thing in focus, too, and I was just looking off to the side a little bit, I haven't developed a mobile app in 10 years, but…

08:02:33 --> 08:02:46
Jeff Gabriel: it seems that most companies don't just write something directly in Android or Swift frameworks at this point, right? They use cross-platform frameworks, a lot of which are.

08:02:46 --> 08:03:00
Jeff Gabriel: TypeScript and HTML. So, like, I think that'd be another, you know, important aspect, is if we need a previewer, and it's a specific piece of tech, like, how would we choose, and where would we go in the market to find the number one.

08:02:49 --> 08:02:50
Niko Berry: Hmm. Okay.

08:03:01 --> 08:03:14
Jeff Gabriel: most used, because a company's saying to you, oh, well, I have a native app. Yeah, sort of. Except you're building it in a cross-platform thing that's TypeScript, right? With HTML, in which case, it's an aspect ratio thing. So…

08:03:10 --> 08:03:12
Niko Berry: Mmhm.

08:03:14 --> 08:03:21
Jeff Gabriel: I think we should be very clear on how we would target such a previewer, based on where we think the customers are.

08:03:21 --> 08:03:27
Karl Rumelhart: Yeah, that's an interesting middle ground. I have a previewer for the 80% of…

08:03:21 --> 08:03:23
Niko Berry: Hmm. Okay.

08:03:27 --> 08:03:28
Karl Rumelhart: apps that…

08:03:28 --> 08:03:34
Jeff Gabriel: That's my question, right? If I can change the aspect ratio, do I now have a previewer for mobile, basically, you know?

08:03:29 --> 08:03:30
Karl Rumelhart: Or this way.

08:03:34 --> 08:03:41
Jeff Gabriel: Or is the tech really different? Do I really need to import the different set of components, et cetera?

08:03:35 --> 08:03:36
Niko Berry: Yeah.

08:03:42 --> 08:03:50
Jeff Gabriel: Again, it's a research point. I did five minutes of research on Google, so you can beat me in six minutes.

08:03:43 --> 08:03:44
Karl Rumelhart: Cool.

08:03:44 --> 08:03:45
Karl Rumelhart: Who's your point?

08:03:51 --> 08:03:54
Niko Berry: Let's continue, like…

08:03:52 --> 08:04:07
Karl Rumelhart: Okay, this was good stuff. Let's move on to the next one because we'll have a hard stop at the end of that. But Niko, this is good. I mean, I think this was a good discussion and I think interesting.

08:04:01 --> 08:04:03
Niko Berry: All right.

08:04:02 --> 08:04:03
Jeff Gabriel: Yep.

08:04:07 --> 08:04:14
Karl Rumelhart: Interesting points. I know there's been good research with Daily and so on that you've got. So review those docs as well. Maybe that'll answer some of my questions.

08:04:08 --> 08:04:10
Niko Berry: Let's continue this async.

08:04:14 --> 08:04:23
Niko Berry: Alright. I will answer the comments that you had, and let's continue this a little async because there is one other topic of discussion I wanna have on all of this later.

08:04:14 --> 08:04:16
Karl Rumelhart: Okay.

08:04:21 --> 08:04:25
Karl Rumelhart: Okay, please do. Perfect. Okay, thanks.

08:04:25 --> 08:04:28
Karl Rumelhart: Okay, Zach, hello, good morning.

08:04:29 --> 08:04:37
Karl Rumelhart: All right. I'm going to jump in just in the — as we were saying earlier, we like to just jump right in here on these. So we're going to jump right in.

08:04:29 --> 08:04:32
Zachary Yankiver: Hey, good morning.

08:04:37 --> 08:04:39
Zachary Yankiver: Sounds good.

08:04:37 --> 08:04:39
Karl Rumelhart: Question.

08:04:40 --> 08:04:50
Karl Rumelhart: I mean, all of this makes sense. Where I struggle a little bit still, and maybe you can just help say this to me verbally so I can make sure I get it, is…

08:04:51 --> 08:04:54
Karl Rumelhart: At one level, we have Figma integration.

08:04:56 --> 08:05:05
Karl Rumelhart: Okay, great, we need Figma integration. Then the next level is, like, what exactly Figma integration do we need to prioritize?

08:05:05 --> 08:05:09
Karl Rumelhart: And we kind of had some earlier discussion, and we talked about templates and this and that.

08:05:09 --> 08:05:25
Karl Rumelhart: And then I read this and I kind of got things, but I didn't leave with a completely like, yes, that is the highest priority, most important Figma integration. Here's what it is and here's why it is. There's a lot of reconciliation.

08:05:25 --> 08:05:39
Karl Rumelhart: and compilations, and I don't know what those are, so I'm sort of… lots of talk about design systems and so on, and I'm like, I don't quite know exactly what the top priority scenario is.

08:05:39 --> 08:05:42
Zachary Yankiver: Yeah, that's fair.

08:05:40 --> 08:05:44
Karl Rumelhart: Exactly. I mean, at least I'm not 100% confident that I know it.

08:05:43 --> 08:05:46
Zachary Yankiver: Yeah, yeah, that's fair.

08:05:45 --> 08:05:50
Karl Rumelhart: What is the most important thing? We're just going to come back to that.

08:05:50 --> 08:06:01
Zachary Yankiver: Yeah, I think so. I answered most of your questions in the doc. No, no, no, no worries. I did it like you probably had other meetings.

08:05:55 --> 08:06:03
Karl Rumelhart: You did. OK, I'm sorry. I didn't have a chance, which is, by the way, awesome because I didn't do them until last night. So you've got this morning.

08:06:01 --> 08:06:18
Zachary Yankiver: But, um, but we did a workshop internally with some of our design counterparts, and Scott Rouse as well, who was building out the Figma widget. Um, and we looked through, like, all the separate, like, jobs to be done, and what we came up with as the number one priority.

08:06:07 --> 08:06:09
Karl Rumelhart: Okay.

08:06:11 --> 08:06:12
Karl Rumelhart: Yep, yep.

08:06:18 --> 08:06:19
Zachary Yankiver: Yeah, it's really.

08:06:19 --> 08:06:22
Zachary Yankiver: Taking your.

08:06:22 --> 08:06:36
Zachary Yankiver: designed either template or page layout, and being able to import that and recreate that as an ex… you know, as a page in XO that you can put guardrails on and assemble. Um, so…

08:06:36 --> 08:06:51
Zachary Yankiver: that, that, that is the number one value. Why that's the number one value? Based on the other jobs to be done, which could be, like, pulling in components, pulling in content, or pulling in design systems. Um, so the design system still, most of the time, lives in code.

08:06:51 --> 08:07:05
Zachary Yankiver: Um, we could potentially leverage the… and we expect to leverage this solution to also pull in your design system as well, and map it to what you have in code, and then that's where a lot of the reconciliation comes into play.

08:07:03 --> 08:07:21
Karl Rumelhart: Okay, so that's the part, one of the main things that was confusing to me. Are we saying that we have an import at the design system, like atomic component level, and we do that, and so therefore we did this sort of multi-way kind of thing, and then on the basis of that.

08:07:19 --> 08:07:20
Zachary Yankiver: Yes.

08:07:21 --> 08:07:39
Karl Rumelhart: we can do things like look at your whatever page design, and therefore then, oh, okay, well, that's this, this, this, and we can't probably do it, or we're not doing that. Like, I couldn't get the answer. I mean, and maybe that's something we decide later or something, but I wasn't quite sure what we were saying, whether we were saying that in this document or not.

08:07:27 --> 08:07:29
Zachary Yankiver: But…

08:07:32 --> 08:07:34
Zachary Yankiver: We have to be…

08:07:34 --> 08:07:36
Zachary Yankiver: Yeah, I think we have…

08:07:39 --> 08:07:51
Zachary Yankiver: That's fair. We have to be opinionated on, like, what tooling to use when. I would say, um, and maybe this… I'm sure this… I haven't really clarified this in the document, and I can make it clear, but…

08:07:49 --> 08:07:51
Karl Rumelhart: Oh.

08:07:51 --> 08:08:07
Zachary Yankiver: If your design system lives in code and lives in Figma — lives in code in GitHub, then you should leverage the design system import to import those components. If your design system only lives in Figma, now let's default to Figma.

08:08:07 --> 08:08:13
Zachary Yankiver: and pull in your design system that way and try and construct what those atomic components could be.

08:08:12 --> 08:08:17
Karl Rumelhart: And then… but then how does it ever get in code, then? If it doesn't exist in code, it's gotta be in code eventually, right.

08:08:16 --> 08:08:26
Zachary Yankiver: Yeah, I think that we have to think… we have to think through, um, and… and come up… come up with that. That… that's a… that's definitely a gap that I haven't considered yet, because we have…

08:08:24 --> 08:08:29
Karl Rumelhart: Okay, and that's gonna be, like, send it to your AI to create the code, I mean, basically, or whatever.

08:08:24 --> 08:08:26
Jeff Gabriel: Thank you.

08:08:28 --> 08:08:36
Zachary Yankiver: Yeah, or is it using Figma's capabilities of creating code? Yeah, Alex, go ahead.

08:08:29 --> 08:08:30
Karl Rumelhart: Boomer.

08:08:31 --> 08:08:36
Karl Rumelhart: Figma's AI, whatever it is. Whatever that. Yeah, okay.

08:08:34 --> 08:08:48
Jeff Gabriel: Yeah, I do think that's… that's kind of an important distinction in my mind as I… as I look at this stuff, too, only in that… I mean, I don't know much about Figma, I'm not a user, but as I've talked to people or read articles, you can tweak out Figma.

08:08:49 --> 08:08:52
Jeff Gabriel: Pretty heavily, it seems, as a designer.

08:08:52 --> 08:08:56
Jeff Gabriel: So that the translation into Make or whatever is very much…

08:08:56 --> 08:09:00
Jeff Gabriel: on target. And when somebody does that.

08:09:00 --> 08:09:09
Jeff Gabriel: There's a bunch of information now, really important information in Figma, and this whole, man, I wish you guys should just import Figma, because I did all my work there.

08:09:10 --> 08:09:27
Jeff Gabriel: is a very specific story. And anything under that, import my Figma, starts to be way less interesting. But the people who put all their investment in Figma obviously want us to have a Figma integration story that is this detailed, go get all the work I did thing.

08:09:13 --> 08:09:14
Zachary Yankiver: Mmhm.

08:09:27 --> 08:09:33
Jeff Gabriel: And I think those stories are really quite different, but I have zero idea what the population.

08:09:33 --> 08:09:39
Jeff Gabriel: differences. So to me, that distinction seems important.

08:09:38 --> 08:09:43
Karl Rumelhart: Could you say it one more time? I may have missed the first one. I get the I do everything in Figma people. What's the.

08:09:42 --> 08:09:48
Jeff Gabriel: And that, you know, like, that seems to be the audience who gives a ***** Because I put all this investment in Figma.

08:09:46 --> 08:09:48
Karl Rumelhart: But we'll…

08:09:48 --> 08:09:49
Karl Rumelhart: Yeah.

08:09:49 --> 08:09:53
Jeff Gabriel: And now I want you to not waste my investment. That seems to be this.

08:09:49 --> 08:09:51
Karl Rumelhart: Correct.

08:09:51 --> 08:09:56
Karl Rumelhart: Well, I think with some of the market research, a lot of people put a lot in Figma is what we're finding.

08:09:55 --> 08:10:01
Jeff Gabriel: Well, that's, I guess, my question, right? Is that where all the people are? They're all these geek, you know, Figma geeks, and.

08:09:56 --> 08:09:57
Zachary Yankiver: Definitely.

08:10:01 --> 08:10:17
Jeff Gabriel: Do my work for me, in which case I would argue a little bit with the well, but also show me GitHub. I think they've done that. They they went to Figma and they did that. They made sure Figma understood everything. So if Figma is really where they put all the work, then make sure we do the detailed import of Figma.

08:10:17 --> 08:10:23
Jeff Gabriel: The other half of the argument would be, is that really a huge population or is it a very loud population?

08:10:24 --> 08:10:31
Jeff Gabriel: But also, if I didn't geek out in Figma, how much is a Figma import worth?

08:10:31 --> 08:10:33
Jeff Gabriel: That's the other half of it.

08:10:32 --> 08:10:40
Zachary Yankiver: Yeah, yeah. So to briefly answer your question, we're getting a lot of signals and a lot of.

08:10:40 --> 08:10:50
Zachary Yankiver: industry, um, information related to, like, everybody is working with the designer persona, that's where they're at, like, we all know that, um, and…

08:10:50 --> 08:11:05
Zachary Yankiver: they want to… similarly to the Drive Integration app, like, we know that that's where they work, that's where they get approvals, that's where they collaborate, that's where they comment, and then, once that's all solidified and finalized and looks good and approved.

08:11:05 --> 08:11:21
Zachary Yankiver: that's when we start the import process. And so, like, most of that stuff prior is still living there, and I think that's a big piece of the separation and being opinionated on letting you continue to do the work where you do the work when it comes to design, and then once things are ready to be…

08:11:21 --> 08:11:36
Zachary Yankiver: published and put onto your front end, that's when you bring on the integration and pull it into Contentful. And then, you know, within the guardrails of now you have this thing, now marketers can go tweak, add content.

08:11:36 --> 08:11:46
Zachary Yankiver: move things around, uh, within those guardrails, and that can still live in Contentful as XO is… is, you know, built for and adds that value.

08:11:46 --> 08:11:49
Jeff Gabriel: But it doesn't update Figma at that point.

08:11:49 --> 08:11:51
Zachary Yankiver: No, no.

08:11:50 --> 08:11:56
Karl Rumelhart: We're not proposing here to go back the other way, which is one possibility, but yeah.

08:11:50 --> 08:11:51
Alex Wood: Yeah.

08:11:52 --> 08:11:54
Jeff Gabriel: Mm-hmm.

08:11:53 --> 08:11:54
Zachary Yankiver: No.

08:11:55 --> 08:12:00
Alex Wood: Not yet, or not as a primary scope, like you've got Scott's app.

08:11:56 --> 08:11:57
Karl Rumelhart: Right.

08:11:59 --> 08:12:04
Karl Rumelhart: Yeah. Well, we could — it would be a separate discussion at this point. Yeah.

08:12:01 --> 08:12:14
Alex Wood: Yeah, I maybe just want to touch on Jeff's question, because ultimately, I think Jeff's question alludes to this kind of well, there's there's a spectrum. But there's 2 ends of the spectrum on Figma. There's people who use it as.

08:12:14 --> 08:12:30
Alex Wood: mirror with more buttons, and are a disorganized mess, but make it look beautiful, and then it goes, now make this real for me. And there's people that are very, very specific about instances of components and rigorous structure in the design system, and that's what I think you're saying is.

08:12:30 --> 08:12:45
Alex Wood: Suddenly makes that mechanical to just put that into code or put that anywhere else. Do you have a sense of those populations, Zach, from any of the conversations? Like, how well do they? It's clear everyone uses Figma. How many of them are using it as a way to make a thing pretty and say, will you approve this? And then.

08:12:45 --> 08:12:53
Alex Wood: throw it to the web team to make it real, versus how many really do the, like, Figma expert work? Do you have a sense of that yet?

08:12:53 --> 08:12:55
Jeff Gabriel: That is my question. Thanks.

08:12:53 --> 08:13:07
Zachary Yankiver: No, I'll be honest, I don't… I don't, but I mean, just thinking about our ICP, um, and just, like, standard… standards for, you know, these large enterprise organizations, like, everything needs to be…

08:13:07 --> 08:13:19
Zachary Yankiver: handed over to the dev team, and that's pixel perfect and ready to go. Um, so I… um, you know, that… that piece is kind of built on assumption. I don't have the numbers on, like, who's just…

08:13:11 --> 08:13:12
Alex Wood: Yep.

08:13:15 --> 08:13:17
Alex Wood: Good.

08:13:17 --> 08:13:27
Karl Rumelhart: Well, I think I would channel Denise a little bit. I mean, she's not here, and she did… she's been having a lot of these conversations, including non-customer conversations.

08:13:21 --> 08:13:23
Zachary Yankiver: Yeah, exactly.

08:13:27 --> 08:13:44
Karl Rumelhart: And, I mean, it is, like you said, it's a subtle point, like, are you using it, and how, and whatever, but there has been, with zero exceptions in her research, people telling us, you absolutely have to have a Figma import. That it is. And the way which she approached some of those was, most of the questions was.

08:13:38 --> 08:13:40
Zachary Yankiver: Yep.

08:13:44 --> 08:13:46
Karl Rumelhart: Tell me about your process.

08:13:47 --> 08:13:56
Karl Rumelhart: And the process could be, I create a mess, and then something happens, but they, you know, we get this figured out in Figma, was sort of…

08:13:56 --> 08:14:05
Karl Rumelhart: at some… at some level. So, anyway, I… I can't give the right answer. I just… I mean, just like here, like, I'm yet to find a customer who doesn't tell us we need the Figma.

08:13:57 --> 08:13:58
Alex Wood: Hmm.

08:14:00 --> 08:14:02
Alex Wood: Yeah.

08:14:05 --> 08:14:06
Zachary Yankiver: Mmhm.

08:14:05 --> 08:14:20
Jeff Gabriel: Yeah, no, that's not at all my question. It really is this specific thing, because that is very much go and get my design system, because I have one, and it's explicit, etc. And if we aim at that market.

08:14:05 --> 08:14:07
Karl Rumelhart: Import.

08:14:20 --> 08:14:33
Jeff Gabriel: I don't know if that's 10 people who geeked out at that level. The other is a little bit more like, look at this screenshot and reproduce it for me. And I could have used fuckin' Adobe PageMaker, uh, because it's, you know…

08:14:33 --> 08:14:39
Jeff Gabriel: the year 2000, the import would be similar because I'm letting AI do most of the work, right?

08:14:39 --> 08:14:45
Jeff Gabriel: I don't know, that to me just seems like a very… those are very different products.

08:14:44 --> 08:14:46
Zachary Yankiver: Mmhm.

08:14:45 --> 08:14:58
Jeff Gabriel: Like, we know you geeked out in Figma, so we're going to take the geeked out Figma, or… you did the design thing, we know you use Figma, so we're gonna look at the design thing over there, and we're gonna infer a bunch of **** about what you meant.

08:14:58 --> 08:15:00
Zachary Yankiver: Net.

08:14:58 --> 08:15:05
Karl Rumelhart: I mean, okay, so tell me if I sort of, here's what I understand. Jack, correct me if I, I'm gonna try this.

08:15:05 --> 08:15:08
Karl Rumelhart: The fundamental thing we want to be able to do.

08:15:08 --> 08:15:11
Karl Rumelhart: We know your design system because we got it from GitHub.

08:15:12 --> 08:15:23
Karl Rumelhart: So we know that there are… these are the components that exist. We got them from GitHub. Now, they may have started in Figma, gone to GitHub, and then over to you, or to us, whatever, but somehow or other, we have… you have your.

08:15:13 --> 08:15:14
Zachary Yankiver: Yep.

08:15:23 --> 08:15:24
Zachary Yankiver: Yep.

08:15:23 --> 08:15:28
Karl Rumelhart: What we want to be able to do is look at some… whatever it is you put together in Figma.

08:15:28 --> 08:15:32
Karl Rumelhart: And recognize those components within what you've built.

08:15:33 --> 08:15:37
Karl Rumelhart: Ah, that's a this, that's a this, that's a this, and that's.

08:15:33 --> 08:15:35
Zachary Yankiver: Yes.

08:15:37 --> 08:15:42
Karl Rumelhart: And this, I have no idea what the **** that is. That looks like total gobbledygook to me.

08:15:41 --> 08:15:43
Zachary Yankiver: Yep.

08:15:42 --> 08:15:54
Karl Rumelhart: And then we can tell you to, like, great, I… you want me to make a template out of this? I can make a template out of this, because I got 1, 2, 3, 4 things, but you're gonna have to tell me what this one is, or correct me, maybe, if I got those other ones wrong.

08:15:54 --> 08:16:00
Karl Rumelhart: And now I have a template for you, so you can now create your templates in Figma, more sort of.

08:16:00 --> 08:16:05
Karl Rumelhart: And now, if you're doing complete off-the-rail stuff, then we're gonna look at it and go.

08:16:06 --> 08:16:07
Zachary Yankiver: Yep.

08:16:06 --> 08:16:08
Karl Rumelhart: I don't know.

08:16:08 --> 08:16:17
Karl Rumelhart: Um, because it's some crazy-ass thing, and you're like, I don't have any components that map to these things, in which case you need to go create them in code, or change them.

08:16:17 --> 08:16:20
Karl Rumelhart: Am I on the right page here? Am I understanding this correctly?

08:16:18 --> 08:16:25
Zachary Yankiver: That's a hundred… yeah, that's… that's, like, the biggest value add in, like, workflow is the…

08:16:25 --> 08:16:40
Zachary Yankiver: we've got your design system ready, you've built out a template in Figma, now how do we merge the two and bring them into Contentful and structure that template for you, define what the gaps are, know what we have.

08:16:40 --> 08:17:00
Zachary Yankiver: based on your, uh, your component library that lives in Contentful, know what we're missing, know what suggests what needs to be added, or make assumptions, and, like, flag them, and then say, these are all the pieces that we need in order to create this template, and let's get it in. Same thing with a page layout, if they wanted to do it from that direction as well.

08:17:02 --> 08:17:12
Alex Wood: Super quick question. How much is it about setup of. I think it's clear it's not about setup of design system components. That's code. But knowing them.

08:17:12 --> 08:17:25
Alex Wood: you talked about a set of templates, how much is it also about instances, like pages, right? I've created a page in Figma, and I want to bring that in. Oh, maybe you've got an existing template. Like, do you have a sense of which one of those is the most important?

08:17:25 --> 08:17:33
Zachary Yankiver: Yeah, I don't. I don't know which one is more important, I'll be honest, but I think…

08:17:33 --> 08:17:43
Zachary Yankiver: you know, that's, like, the final step of the process, in my mind, and we can get into that at the PRD level to figure out, like, you know… I would say, probably.

08:17:43 --> 08:18:00
Zachary Yankiver: bringing… recognizing and bringing in a template would be more valuable, because then you can… we can recreate those across the pages, um, but once you bring in a Figma page, we can say, oh, we recognize this matches this template, or we, like, give them the ability to match it to a template.

08:18:00 --> 08:18:04
Zachary Yankiver: And then we kind of just stand that up for them in VEXO.

08:18:04 --> 08:18:13
Jeff Gabriel: Yeah, and I guess to me, that would be the… the thing is that if this is a large, go get all the Figma customers, because everybody's on Figma.

08:18:13 --> 08:18:20
Jeff Gabriel: Then it's this sort of lower fidelity, iterative, we think we've got you, versus…

08:18:20 --> 08:18:26
Jeff Gabriel: push a button and come out the other side, and those would be very different experiences.

08:18:27 --> 08:18:40
Karl Rumelhart: Well, wouldn't it be the case that if you're one of those super disciplined customers that's doing this very carefully, it would be almost push a button, at least, because you'd be like, ah, yep, yep, well, yep, yep.

08:18:27 --> 08:18:29
Zachary Yankiver: I don't know, but…

08:18:39 --> 08:18:44
Jeff Gabriel: Possibly it would, if that's where the intelligence goes, right?

08:18:40 --> 08:18:41
Karl Rumelhart: But…

08:18:41 --> 08:18:45
Karl Rumelhart: But if you're, but if you're, like, doing all kind of weird stuff, you'.

08:18:46 --> 08:18:56
Jeff Gabriel: Well, I don't think it would be weird so much as it would be disconnected from the fundamental elements of Figma that make strict structure evident.

08:18:46 --> 08:18:47
Karl Rumelhart: Oh.

08:18:56 --> 08:18:57
Zachary Yankiver: Mmhm.

08:18:56 --> 08:18:57
Karl Rumelhart: Yes.

08:18:56 --> 08:19:05
Jeff Gabriel: Right, because when you're building in Figma, if you have strict structure, you are putting things on the page that are necessarily related to all the work you did to set it up.

08:19:04 --> 08:19:07
Karl Rumelhart: Correct. Exactly.

08:19:04 --> 08:19:06
Zachary Yankiver: Mm-hmm.

08:19:05 --> 08:19:12
Jeff Gabriel: If you don't, you just have some Figma stuff, and now we're doing intelligence to try and ferret it out, right?

08:19:08 --> 08:19:09
Zachary Yankiver: Yep.

08:19:12 --> 08:19:21
Karl Rumelhart: Right. I mean, I think this is a fair point. I think, okay, my thought is on that one, tell me again, Zach, if I'm right, that we are, we're definitely tipped to the guys who are more careful.

08:19:21 --> 08:19:25
Zachary Yankiver: Oh, 100%. Yeah, yeah, that, like, that…

08:19:23 --> 08:19:27
Karl Rumelhart: I mean, if you're like, this is just a thing I just made up just now.

08:19:28 --> 08:19:37
Karl Rumelhart: we could do this thing where, well, it's an image, and I can try to recreate it for you, but we're not going to be very successful, because we probably don't have the primitives out of which to build it.

08:19:37 --> 08:19:38
Karl Rumelhart: So…

08:19:39 --> 08:19:41
Zachary Yankiver: Exactly.

08:19:39 --> 08:19:51
Jeff Gabriel: Okay, so we're tilted towards more structure. I think it's important because it's a question of what we intend to see as success, and we've had some trouble with this, right?

08:19:43 --> 08:19:45
Karl Rumelhart: I think so.

08:19:51 --> 08:19:58
Jeff Gabriel: I told an agent to do a thing, and you know what? It didn't do it very well. Well, he asked it to just go do some ***** you know, like…

08:19:56 --> 08:19:59
Karl Rumelhart: Please make me money.

08:19:57 --> 08:19:59
Zachary Yankiver: Go ahead.

08:19:58 --> 08:20:01
Jeff Gabriel: That's not a very interesting problem space. Right?

08:20:01 --> 08:20:02
Zachary Yankiver: Hmm.

08:20:01 --> 08:20:05
Jeff Gabriel: So that's why I'm digging out.

08:20:02 --> 08:20:04
Karl Rumelhart: Got it.

08:20:04 --> 08:20:09
Karl Rumelhart: Yeah, I think that's… I actually think it's a… I think it's a really good angle, Jeff, because…

08:20:11 --> 08:20:21
Karl Rumelhart: Figma, yeah, Figma import could be… could be many things. I mean, like, it's almost… but it's an impossible question. You're like, well…

08:20:21 --> 08:20:30
Karl Rumelhart: Maybe it comes down to the fact that what we're doing is we're giving you a data model built on these code. And so if you don't have the code components.

08:20:30 --> 08:20:37
Karl Rumelhart: What can we do? We don't… I mean, we can assemble them from smaller code components if that works, but that's it.

08:20:39 --> 08:20:40
Zachary Yankiver: Yep.

08:20:39 --> 08:20:41
Karl Rumelhart: Yeah.

08:20:42 --> 08:20:43
Jeff Gabriel: Okay.

08:20:43 --> 08:20:55
Karl Rumelhart: What's interesting in that situation is that we sort of need… yeah, I think Alex is doing this. We would sort of need a… it's a three-way conversation, because you'd sort of have to be like, you need some more code, probably.

08:20:55 --> 08:20:58
Karl Rumelhart: In addition to the stuff happening inside of Contentful.

08:20:59 --> 08:21:00
Zachary Yankiver: Yep.

08:20:59 --> 08:21:11
Karl Rumelhart: So you would need some kind of the triangle to operate more holistically. So if we were going to do it, it would be like, oh, okay, here's what I'm going to do. I'm going to run a little Claude over here, and I'm going to run a little Contentful over here.

08:21:12 --> 08:21:27
Jeff Gabriel: It's actually a really interesting overall point for XO, and describing it to customers is, like, a lot of power comes from you actually having some components that the template maps to. You know, if you're making up the components in Contentful only.

08:21:22 --> 08:21:23
Karl Rumelhart: Thank you.

08:21:28 --> 08:21:30
Jeff Gabriel: You know, results will vary.

08:21:28 --> 08:21:32
Karl Rumelhart: Well, you can make them up as long as they're built out of other ones that are already there.

08:21:32 --> 08:21:39
Jeff Gabriel: Yes, but there's a mapping, and if the mapping doesn't exist, you know, whatever.

08:21:38 --> 08:21:46
Karl Rumelhart: Yeah, if the mapping doesn't exist. And in Figma, it's very, very easy to do that, to make something that just has no life outside of Figma, right?

08:21:45 --> 08:21:47
Jeff Gabriel: Yeah, exactly.

08:21:47 --> 08:21:51
Karl Rumelhart: So, then you're like, do something with this. You're like, I…

08:21:52 --> 08:21:53
Zachary Yankiver: Yeah. Okay.

08:21:52 --> 08:21:56
Jeff Gabriel: Yeah, I don't have any baseline for real, right?

08:21:52 --> 08:21:55
Karl Rumelhart: I… I can't.

08:21:55 --> 08:22:00
Karl Rumelhart: Yeah, give me a… what is it built out… give me the pieces it's built out of.

08:22:00 --> 08:22:01
Jeff Gabriel: Mmhm.

08:22:01 --> 08:22:12
Karl Rumelhart: Yeah, yeah, yeah. Okay, so we come to this. So there's one other thing then that you… there is this whole question also of reviews in Figma. That's another part of the…

08:22:12 --> 08:22:15
Karl Rumelhart: the BRD, sort of some of the leader…

08:22:13 --> 08:22:14
Zachary Yankiver: Mm-hmm.

08:22:15 --> 08:22:17
Karl Rumelhart: I mean, we do the import…

08:22:17 --> 08:22:20
Karl Rumelhart: The template stuff.

08:22:20 --> 08:22:25
Karl Rumelhart: But then there's also this idea of potentially importing content as well.

08:22:25 --> 08:22:27
Zachary Yankiver: Yet.

08:22:25 --> 08:22:29
Karl Rumelhart: As one of the other models.

08:22:27 --> 08:22:47
Zachary Yankiver: Yeah, so that… so that is, like, one of the… I would say lesser value adds than the others in, like, the job-to-be-done workflows. However, there's still an opportunity there. When I was doing the Google Docs Integration discovery, there was a lot of people asking about bringing.

08:22:34 --> 08:22:35
Karl Rumelhart: Okay.

08:22:44 --> 08:22:45
Karl Rumelhart: Uh-huh.

08:22:45 --> 08:22:46
Karl Rumelhart: Right.

08:22:47 --> 08:22:53
Zachary Yankiver: content from Figma and pulling it in. I think, like, future, you know.

08:22:50 --> 08:22:51
Karl Rumelhart: Yeah.

08:22:53 --> 08:23:01
Zachary Yankiver: future milestone or phase, or however you want to call it, but definitely not top priority to solve for.

08:22:57 --> 08:22:58
Karl Rumelhart: Mm-hmm.

08:22:59 --> 08:23:03
Karl Rumelhart: Not covered. OK. I mean, I think it's an interesting one.

08:23:03 --> 08:23:08
Karl Rumelhart: And I'm not against it, I mean, we bring content in from anywhere.

08:23:08 --> 08:23:13
Karl Rumelhart: It feels… but, yeah, intuitively, at least, it feels less critical, because you're like…

08:23:13 --> 08:23:16
Karl Rumelhart: I mean, some customers do it a lot, but it's not like…

08:23:16 --> 08:23:33
Karl Rumelhart: if you sort of said, oh, well, I want you to bring in content, but you can't use it from Google Docs, only from Figma, people are like, that's incredibly weird. Like, that's what Google Docs is for. Figma, you can use it for content, but that's not what it's for. On the other hand, design, it's for design. So if you're like, oh, you.

08:23:24 --> 08:23:25
Zachary Yankiver: Yeah.

08:23:34 --> 08:23:36
Zachary Yankiver: Yeah, and we could, like…

08:23:35 --> 08:23:36
Karl Rumelhart: What the heck?

08:23:36 --> 08:23:38
Zachary Yankiver: pair it with…

08:23:38 --> 08:23:44
Zachary Yankiver: Scott's widget to show what the designs look like with existing content.

08:23:42 --> 08:23:52
Karl Rumelhart: I think that's actually quite cool, so then you can… that to me… because one of the things you do want, if you're designing a template, is you want to know what it looks like with actual text in it.

08:23:51 --> 08:23:53
Zachary Yankiver: Mmhm.

08:23:52 --> 08:23:57
Karl Rumelhart: That doesn't mean that you actually need to compose the text there, but you need to be able to see it.

08:23:57 --> 08:24:03
Karl Rumelhart: for real, which means actually content going the other way, which is what Scott has worked on, right? Do I have that right?

08:24:02 --> 08:24:09
Zachary Yankiver: Yep, exactly. I think there's definitely more value there, um, because, like.

08:24:09 --> 08:24:17
Zachary Yankiver: Out of the customers we spoke to who want to import content, it was like a small percentage that actually wanted to bring content from Figma.

08:24:15 --> 08:24:23
Karl Rumelhart: Yeah. We get a little excited about that around here because our team likes to do it, our web team.

08:24:24 --> 08:24:28
Karl Rumelhart: So when Emacs says we need Figma integration.

08:24:28 --> 08:24:33
Karl Rumelhart: She's… she's asking for a pretty idiosyncratic thing.

08:24:29 --> 08:24:31
Zachary Yankiver: That's what you want.

08:24:35 --> 08:24:40
Karl Rumelhart: I mean, it's not, like, crazy, it's not dumb, it's not like, what the heck are you doing?

08:24:35 --> 08:24:36
Zachary Yankiver: Yeah.

08:24:40 --> 08:24:44
Karl Rumelhart: It isn't… that isn't the 90% case, I think.

08:24:43 --> 08:25:01
Zachary Yankiver: Yeah, yeah. And I honestly, I think, but the combination between like Scott's work and what we did with drive integration. We could probably, you know, leverage some of those solutions to pull something together that will do it. I just like, I said, think like, well, down the road later milestone for this.

08:25:02 --> 08:25:03
Zachary Yankiver: Project.

08:25:02 --> 08:25:03
Karl Rumelhart: Okay.

08:25:03 --> 08:25:06
Karl Rumelhart: Okay, that makes sense.

08:25:06 --> 08:25:15
Karl Rumelhart: Yeah, I mean, okay, so good job, Zach. I think this is good. I think, I mean, it's very important. I mean, it's like, again, you get 100% hit rate when you ask customers on this, it'.

08:25:16 --> 08:25:26
Karl Rumelhart: But again, it can be too many different things. So that's why the key here is we got to nail it down. Like, what is the thing most important that we need to get done? There'll be other things we can do, but that's the thing.

08:25:16 --> 08:25:17
Zachary Yankiver: Mm-hmm.

08:25:23 --> 08:25:25
Zachary Yankiver: And…

08:25:25 --> 08:25:42
Zachary Yankiver: the thing that we're assuming is the most important is also the thing that would add value after Exo goes. Ga, so it's hard to really like you. You even called that out. And you know the the section for the like the business. What is it? The business opportunity?

08:25:43 --> 08:26:00
Zachary Yankiver: I think, yeah, we can't even reconcile that value quite yet. We could just assume that like the triad between Contentful, Code, and Figma needs to be cohesive. We need to make sure that all things are speaking to each other and we can pull from either or and everything.

08:25:48 --> 08:25:50
Karl Rumelhart: Yeah, that's right.

08:25:59 --> 08:26:00
Karl Rumelhart: That's right.

08:26:00 --> 08:26:02
Zachary Yankiver: is, um…

08:26:00 --> 08:26:12
Karl Rumelhart: I don't think we get the value… full value out of XO if we don't do it. I mean, it's kind of… it's almost like that's the… that's kind of the business case there. Yes, we hear a lot of other rumblings about Figma, but…

08:26:03 --> 08:26:05
Zachary Yankiver: Yes.

08:26:13 --> 08:26:17
Karl Rumelhart: That's gonna go much… probably way more.

08:26:17 --> 08:26:23
Karl Rumelhart: Because, I mean, just based on XO coming in, going like, it's just so obvious we should have this thing with Figma, and…

08:26:22 --> 08:26:35
Zachary Yankiver: The one other comment you had that I wanted to just address here directly was with the market research where you were asking like. Is Figma like becoming a competitor based on what we're seeing?

08:26:23 --> 08:26:24
Karl Rumelhart: Stuff like that.

08:26:25 --> 08:26:28
Karl Rumelhart: Go for it.

08:26:33 --> 08:26:38
Karl Rumelhart: Yeah, yeah, yeah, yeah. It didn't quite catch the drift there.

08:26:37 --> 08:26:59
Zachary Yankiver: Yeah, and I think it's a good call out and I see, I see it as like they are closing the gap, but I still don't think they are like trying to be the publisher and like just, you know, disperse your, you know, front end code to, to whatever channels, like I don't, I don't know if they're, they're maybe eventually, but I don't think they're, they're trying to get there right now.

08:26:59 --> 08:27:16
Zachary Yankiver: So I still think we treat this like I keep saying, like the analogy with, with the Drive Integration app, like we keep this as the like, let's let you continue to do things where you where you do them when it comes to your design. And then we will be that stage gate to publish.

08:27:02 --> 08:27:04
Karl Rumelhart: No.

08:27:16 --> 08:27:28
Zachary Yankiver: And match it with all the other incredible things that we do, like personalization and all that kind of stuff, to make sure that, like, we're getting the right content and right.

08:27:19 --> 08:27:21
Karl Rumelhart: Yes.

08:27:21 --> 08:27:23
Karl Rumelhart: Right.

08:27:28 --> 08:27:33
Zachary Yankiver: Designed to the to the proper.

08:27:33 --> 08:27:36
Zachary Yankiver: person at the end. So yeah, to the proper customer.

08:27:35 --> 08:27:40
Karl Rumelhart: No, it resonates. I mean, Figma is clearly worried most of all about.

08:27:40 --> 08:27:44
Karl Rumelhart: the Claude codes of the world, or whatever.

08:27:43 --> 08:27:45
Zachary Yankiver: Mm-hmm.

08:27:44 --> 08:27:45
Karl Rumelhart: Yeah, we're gonna…

08:27:45 --> 08:27:49
Karl Rumelhart: People say, oh, well, I don't need Figma anymore. They'll just make it up through my.

08:27:50 --> 08:27:55
Karl Rumelhart: AI coding, or something like that. And in that sense, we're kind of on the same side.

08:27:56 --> 08:28:12
Karl Rumelhart: where we don't want people to go like, I don't know, is that your website? I just, like, uh, just do the thing, and then just write some random code, and it's all good, and… yeah, you know, when marketers need to change the website, no problem, just ask Claude Code, and they'll rewrite the code of the website, or whatever. Hey, it's not.

08:28:12 --> 08:28:25
Karl Rumelhart: Idea, but it's kind of a little bit like, no, no, no, no, that you need to have code, of course, it needs to be all good, but we need to have a different kind of layer on it, and there's gonna be, you know…

08:28:25 --> 08:28:28
Karl Rumelhart: Somewhat in that game as well, so I think…

08:28:28 --> 08:28:40
Karl Rumelhart: But they could change. They could take on our benefit, potentially. Anyway, that's helpful, and I'm glad we're thinking about it that way. It is… they are definitely trying to move in the market, so we need to pay attention.

08:28:40 --> 08:28:42
Zachary Yankiver: 100%. I like it.

08:28:40 --> 08:28:52
Karl Rumelhart: This has been good. Jack, good work. I will go through the comments. I'm sorry I didn't have the time this morning. I appreciate you were going through them early your morning. Um, but yeah, making headway here. This is good. Thanks for the time. Appreciate it all.

08:28:48 --> 08:28:49
Zachary Yankiver: No worries at all.

08:28:51 --> 08:28:55
Zachary Yankiver: Yeah, I'll keep my eyes on the dock and respond to whatever comes through. Thank you.

08:28:54 --> 08:28:57
Jeff Gabriel: Thanks. See you.
