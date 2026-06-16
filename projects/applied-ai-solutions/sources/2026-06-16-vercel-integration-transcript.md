---
title: "Vercel Integration"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Adam Weinstein
  - Arman
  - Lauryn Spence
  - Matt Lewis
  - Zachary Yankiver
  - Kyle Poretto
  - Andy Phelan
customers: []
topics:
  - vercel
  - experience-orchestration
  - marketplace
  - partner-integrations
  - preview
  - caching
status: processed
confidence: medium
---

# Vercel Integration Transcript

Source file: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Vercel Integration.txt`

```text
12:02:18 --> 12:02:34
Adam Weinstein: I wanted to share a little bit with you guys. I guess we could certainly talk about the elephant in the room around Salesforce, if there's any more topic, you know, discussion needed there. But really wanted to talk to you more about, kind of, like, some of our roadmap coming out later this year, and how we can do some stuff together there, if it makes sense. But has everyone here.

12:02:34 --> 12:02:38
Adam Weinstein: met everyone else here? Is it worth a quick round of intros, or…

12:02:38 --> 12:02:45
Arman: I think Matt and Zach are the only ones that the rest of the team haven't met.

12:02:38 --> 12:02:40
Adam Weinstein: Zach, have you met everyone?

12:02:41 --> 12:02:43
Adam Weinstein: Okay.

12:02:44 --> 12:02:49
Adam Weinstein: Okay. I mean, do you guys want to let me intro yourselves, and then we can jump right in?

12:02:49 --> 12:02:59
Arman: Sure. Um, Zach, good to meet you. Uh, Armand, I'm based in Chicago, I've been at Vercel for 4 plus years, uh, and I…

12:02:59 --> 12:03:02
Arman: Manage your relationship with Contentful.

12:03:03 --> 12:03:04
Lauryn Spence: That…

12:03:03 --> 12:03:05
Zachary Yankiver: Nice to meet you.

12:03:05 --> 12:03:12
Lauryn Spence: Hey, I'm Lauren Spence here, Director of Partnerships with Vercel. Work very closely with our Monin team. Great to meet you.

12:03:05 --> 12:03:06
Arman: Likewise.

12:03:11 --> 12:03:13
Zachary Yankiver: Nice to meet you.

12:03:13 --> 12:03:20
Matt Lewis: And Matt Lewis also partnerships on the engineering side. So Lauren and Armand's technical counterpart.

12:03:21 --> 12:03:22
Adam Weinstein: Cool.

12:03:22 --> 12:03:37
Zachary Yankiver: Yeah, and I'm Zach Inker. I am the product manager here at Contentful for Marketplace. Been with Contentful just over a year and, um, you know, still owning Marketplace, but also a part of our new applied AI solutions team as well.

12:03:39 --> 12:03:53
Adam Weinstein: and Adam, uh, product partnership side of the house, but I would say more product-minded than partnership-minded, but I certainly kind of have a foot in both, um, and looking after kind of the programs that we run, you know, on a broader basis across, you know, our various tech partners.

12:03:56 --> 12:04:01
Kyle Poretto: Cool. And I'm Kyle Pareto, head up the Vercel partnership at Contentful for Americas.

12:03:56 --> 12:03:58
Adam Weinstein: Cool.

12:04:02 --> 12:04:14
Adam Weinstein: Cool. Um, so yeah, I think, you know, jumping in, like, we talked about kind of going through, um, some of the areas we're investing as a company, and, you know, I would say, first and foremost, I'm sure you guys have already had this before, but, like, you know.

12:04:14 --> 12:04:33
Adam Weinstein: things are business as usual internally, like, we're still marching down the path that we were on 3 weeks ago, and don't see that changing from a developer perspective anytime soon. And this area we've been looking to, uh, you know, launch, this'll be in, like, early November timeframe, um, is this concept we're internally kind of calling an experience orchestration. I think they'll.

12:04:48 --> 12:05:04
Adam Weinstein: kind of further up that DXP stack, and less of a head in the CMS, more of a… how do you make it easier for marketers to edit content point-and-click style? Um, I still think we're intentionally staying away from kind of, like, the AI orchestration side of that, so I think there's… there's, you know.

12:05:04 --> 12:05:20
Adam Weinstein: you know, more for that enterprise marketing team that needs, hey, I need to go make an update without talking to an engineer. How do I do that, um, you know, without having to write code? Um, so I can walk you through a little bit slide-wise, also could show you some of this. Um, I would say it's all.

12:05:20 --> 12:05:35
Adam Weinstein: quite early, um, and, you know, it's a confidential rate, because we haven't, uh, we haven't spoken about this externally, and we won't until, um, you know, really we launch it. We'll have a partner onboarding more formally, uh, over the next 60 days, um, and I think, you know, I wanted to just share it with.

12:05:35 --> 12:05:51
Adam Weinstein: you guys being as close as we are, you know, in advance of that, even though I would say a lot of the… the marketing terminology side of things is… is certainly still in flight. Um, so, you know, I'll give you kind of the… the 30-second pitch of it. Um, but I guess before we get into it, any… any questions on…

12:05:51 --> 12:05:56
Adam Weinstein: I guess what this means and slides will help with that a little bit if so.

12:05:58 --> 12:06:03
Lauryn Spence: No questions yet. I figured maybe more will come from the slides.

12:06:02 --> 12:06:08
Adam Weinstein: Cool, cool. So, you know, marketers want to move fast, right? Sort of…

12:06:08 --> 12:06:23
Adam Weinstein: silly, obvious statement, but, you know, one that I think, if you think about headless origin, and a lot of it being kind of developer-driven, um, you know, we want to make it easier for marketing teams to work without engineers. So, um, you know, thinking about, like, how do you.

12:06:23 --> 12:06:39
Adam Weinstein: get around, like, workflow pain? How do you get… how do you make it easy to personalize without developer intervention? How do you manage, sort of, the governance or branding aspect, uh, without having, you know, N times N times N, if you've got multiple languages, multiple geographies, multiple products?

12:06:39 --> 12:06:45
Adam Weinstein: Maybe multiple sites, um, and, and, and managing that from one kind of central, uh, central place.

12:06:46 --> 12:07:03
Adam Weinstein: And so, oops, wrong direction here. I would say we talk about these three different personas, but there's kind of this emerging marketing athlete that almost blends them all together, where your job is to really kind of think about all of this. I think there's certainly a person who's.

12:07:03 --> 12:07:14
Adam Weinstein: responsible for brand and UX. There's a person who's, you know, responsible more for, kind of, language, lexicon, the way we talk about products, and there's still going to be engineering, but each of them, kind of.

12:07:14 --> 12:07:25
Adam Weinstein: you know, blurs into the other's kind of domain, and so making a product that allows for that to be possible is part of the goal here.

12:07:25 --> 12:07:28
Adam Weinstein: So, you know, the way we've…

12:07:28 --> 12:07:42
Adam Weinstein: you know, I think separated this out, and I'll get to this here in a couple slides, but is how do you strip out the presentation or make it its own, you know, first-class citizen from the content? Like, if you think of Contentful.

12:07:57 --> 12:08:13
Adam Weinstein: you know, as a page is loading, which sometimes can be, you know, a painful, uh, you know, development effort. And so, if we can move from that, right, content entry, front end, to something that allows for an understanding of a design system, as well as.

12:08:13 --> 12:08:28
Adam Weinstein: these sort of components that, uh, can be organized into templates that ultimately result in kind of an experience, or think of really a web page in simplest form. Um, it will, you know, greatly simplify the developer effort, so they will receive one kind of.

12:08:28 --> 12:08:45
Adam Weinstein: more verbose payload, contains all the things that will be necessary to draw the page, um, and in that, that request can be parameterized in such a way that you can say, hey, I've got a French reader that's a first-time visitor that came from an ad that was looking at tennis shoes.

12:08:45 --> 12:09:01
Adam Weinstein: and that will ultimately inform kind of what content gets returned, and maybe even what the interface, uh, like, design-wise looks like. Um, so… adding some dimension to the process, but, like, also making it easier for the developer to not have to, you know, kind of manually, uh…

12:09:01 --> 12:09:10
Adam Weinstein: orchestrate those different pieces of the puzzle to draw the front end. I'll pause here for a hot second, and any kind of questions is…

12:09:10 --> 12:09:17
Adam Weinstein: Uh, I'm moving fast, but really just trying to not stay in slides and, and show product for first. Um.

12:09:17 --> 12:09:20
Adam Weinstein: Cool. Um…

12:09:20 --> 12:09:35
Adam Weinstein: So, you know, I guess, you know, here we'll get to some of the marketing messaging we're starting to develop around it, but, like, really just make it easy for someone to move fast, as I said earlier. And I'll probably, at this point, just show it to you, rather than go through slides of screenshots.

12:09:35 --> 12:09:44
Adam Weinstein: Uh, I feel like that's… that's always more fun. Um, let me pull up UI here, one second here. Um…

12:09:44 --> 12:09:54
Adam Weinstein: I actually just spun up a new account, so let's see if there's anything in it yet. Hold on one second here. Okay.

12:09:54 --> 12:09:58
Adam Weinstein: There we go. All right, so let's see. Can you see my screen?

12:09:58 --> 12:09:59
Arman: Yes.

12:10:06 --> 12:10:12
Adam Weinstein: Fake brands, right? Coin being one of them. So I can actually… maybe I'll just delete this here.

12:10:12 --> 12:10:30
Adam Weinstein: Um, just to kind of show you what it looks like, but the idea of having sort of a drag-and-drop, you know, UI, where I can move components around, I can create structure within the page, similar to a, you know, a design system in a Figma that we could actually, actually import in here, if you kind of go back to.

12:10:42 --> 12:10:44
Adam Weinstein: Maybe this is not.

12:10:44 --> 12:10:46
Adam Weinstein: Go back. Rich text.

12:10:46 --> 12:10:49
Adam Weinstein: Where was the component that I was at here?

12:10:49 --> 12:10:53
Adam Weinstein: maybe this is not actually.

12:10:54 --> 12:11:07
Adam Weinstein: Why this won't let me do this. My mouse will let me, I should be able to edit, but the idea that you can come in, do this, there's… Zach, I think there's a flag I have to flip to make the inline editing actually work.

12:11:07 --> 12:11:08
Adam Weinstein: Um…

12:11:08 --> 12:11:11
Adam Weinstein: But it's not liking me today.

12:11:09 --> 12:11:16
Zachary Yankiver: Yeah, I think it might be in a different view, that way you can edit the actual entry with the…

12:11:14 --> 12:11:19
Adam Weinstein: Yep. I just hit edit pattern, which I think will bring me into it as soon as this loads.

12:11:19 --> 12:11:31
Adam Weinstein: Um… yeah, there we go, so I could come in here and edit it. But the idea that you can be in one UI, edit, preview, and then this ultimately gets returned to the developer as one kind of…

12:11:31 --> 12:11:44
Adam Weinstein: full, uh, payload, as opposed to requesting each piece individually. Um, and then I think what we wanted to talk with you a bit is more on, like, the preview side of things. So today, uh, you know.

12:11:44 --> 12:11:58
Adam Weinstein: oftentimes users will preview Contentful, like the live preview feature, in Vercel. Um, and I think… I think we've maintained that from a development perspective for… for, uh, the existing version. That's right, Zach?

12:12:00 --> 12:12:02
Zachary Yankiver: Yeah, as of now, yep.

12:12:01 --> 12:12:13
Adam Weinstein: Okay, um, and so what we thought would be an interesting experiment or, like, idea is, like, can we replicate similar functionality in kind of a post-XO or experience orchestration world? So, like, instead of.

12:12:13 --> 12:12:27
Adam Weinstein: rendering things on a, you know, kind of… you know, entry-by-entry basis, render the entire experience, again, like, delivered on Vercel as the current version is, and I think we would take the, uh, you know, uh…

12:13:17 --> 12:13:25
Adam Weinstein: The idea would be, can we put this also on Vercel to kind of keep people in the current mode that they're in?

12:13:25 --> 12:13:27
Adam Weinstein: Is that… explain that right, Zach?

12:13:28 --> 12:13:33
Adam Weinstein: Yeah, okay. Uh, any questions, or… I don't know, uh…

12:13:32 --> 12:13:42
Arman: Is this universal across all your plans, Adam? It comes with every Contentful plan?

12:13:33 --> 12:13:34
Adam Weinstein: Comments?

12:13:42 --> 12:13:44
Arman: This feature?

12:13:43 --> 12:13:59
Adam Weinstein: That's the current thinking. I would say that there's still a little bit of pricing packaging work in progress, but like I believe the current thought is that yes, we want this to be beneficial to everybody. We don't want to sell it as another menu item.

12:13:59 --> 12:14:16
Adam Weinstein: Um, there will probably be some impact in terms of, like, how we think about pricing more globally. Um, you know, like, today, a lot of our pricing is sort of space-based. Um, I imagine, like, over time, that could change, too. But, um, yeah, like, I think that, at the moment, the thinking is everyone.

12:14:16 --> 12:14:30
Adam Weinstein: should have access to XO. Um, there's parts of XO that are very tied to, like, our personalization product and experimentation and, you know, analytics as that comes further down the road. Um, that's where I feel like there'll probably be some.

12:14:30 --> 12:14:45
Adam Weinstein: you know, differences, like, we'll probably charge for some of that personalization functionality on top of XO, but XO core, like the experience editor, being able to assemble and deliver, you know, one kind of payload, that should be, as of now, part of the core.

12:14:46 --> 12:14:53
Arman: Okay, and what level of support were you looking for from Vercel?

12:14:53 --> 12:15:07
Adam Weinstein: honestly, there's sort of two things. One is, like, just your blessing in terms of, hey, can we extend the existing functionality to this new experience layer? And then two, I think as we get closer to launch, we haven't thought through, kind of, what the full, kind of, like, launch.

12:15:07 --> 12:15:20
Adam Weinstein: you know, marketing message looks like, but as we get there, being able to say, hey, Vercel's a launch partner in this, you know, the existing app works on, you know, this out of the gate without having to wait, um…

12:15:20 --> 12:15:33
Adam Weinstein: I think we're trying to bring as many of our, sort of, like, strategic partners along for the journey, such that, like, on day one, you don't want to announce it, and then tell the partner, and then have some gap between now and then, when their app or integration is, kind of.

12:15:33 --> 12:15:43
Adam Weinstein: at parity with where it was before that launch, so we want to kind of get ahead of that. And that's the reason why we're talking today, you know, 4 months plus ahead of when this actually goes out the door.

12:15:43 --> 12:16:01
Zachary Yankiver: Yeah, and, and just to add on another piece that we may need to request, since we'll own extending our current version of the app to have the preview available in the experience orchestration, um, we may need some sort of like sandbox or something to be able to play around and make sure everything's working.

12:16:03 --> 12:16:04
Adam Weinstein: Yeah.

12:16:04 --> 12:16:06
Adam Weinstein: Yes, that won't be too hard.

12:16:04 --> 12:16:06
Arman: Yeah.

12:16:06 --> 12:16:15
Arman: I yeah, I don't think that's too hard. I think you guys already have a sandbox. So that shouldn't be an issue. The second.

12:16:15 --> 12:16:20
Arman: The second ask about, like, getting blessing and promotions.

12:16:20 --> 12:16:28
Arman: I don't see that being an issue. We just gotta get, like, our comms team and marketing team involved, make sure that they.

12:16:26 --> 12:16:27
Adam Weinstein: Yeah.

12:16:28 --> 12:16:32
Arman: Bless it. The first aspect of.

12:16:32 --> 12:16:35
Arman: The technical piece is someone why I brought someone like Matt.

12:16:35 --> 12:16:37
Arman: To, to.

12:16:37 --> 12:16:44
Arman: To maybe work with our product team to make sure all the ins and outs are functioning correctly.

12:16:44 --> 12:16:52
Adam Weinstein: Yeah, I think the marketing conversation probably doesn't need to happen until, my guess is, late July. I think we'll have the…

12:16:52 --> 12:17:03
Adam Weinstein: you know, messaging more finalized, I don't know if it'll be completely final, but, like, then, and I feel like we could have a joint discussion around that, um, at that time, and I'm not too terribly worried, like.

12:17:03 --> 12:17:11
Adam Weinstein: what that ends up looking like. I think it just, you know, want to make sure that there's, hey, can we use a logo? Can we mention launch partner? Like.

12:17:11 --> 12:17:22
Adam Weinstein: you know, that probably will be on a post-Salesforce close side of the world, so, um, yeah, I think there's a lot to be determined at that time, but, like, the…

12:17:22 --> 12:17:37
Adam Weinstein: the idea that, like, hey, we can, uh, go ahead and do the development work to give parity on the other side, and then also, um, you know, if there are any technical questions, like Zach mentioned, like, just have some support there. I know we do have sandboxes today. I don't know if they're used for, kind of, the existing world, and if.

12:17:51 --> 12:17:58
Adam Weinstein: Kind of isolated sandbox might be beneficial. Heck, we could even pay for an account for all it matters. I don't think it'd be terribly expensive.

12:17:58 --> 12:18:04
Arman: Yeah, that shouldn't be an issue. We could probably get you a separate one, uh, through our partner, uh…

12:18:04 --> 12:18:12
Arman: Partner team, um… and the… the marketing aspects, like, we would need at least some sort of, like.

12:18:12 --> 12:18:18
Arman: statement and written up of what you're planning to post, so we can run it by communications.

12:18:13 --> 12:18:15
Adam Weinstein: Yep.

12:18:16 --> 12:18:17
Adam Weinstein: For sure.

12:18:18 --> 12:18:19
Arman: Um…

12:18:19 --> 12:18:25
Arman: We actually had something else in mind as well to work with you guys.

12:18:23 --> 12:18:30
Adam Weinstein: Yeah, go. Yeah, I was gonna say, I think there was something on your mind too. So like, we got one, what can we do on the other side of things?

12:18:29 --> 12:18:34
Arman: Yeah, so we… have you heard about our marketplace?

12:18:34 --> 12:18:40
Adam Weinstein: Yeah, we we talked about actually, maybe a native app was sort of, I think we're going toward.

12:18:35 --> 12:18:36
Arman: So…

12:18:40 --> 12:18:47
Arman: Yeah, yeah, so we're… we want to be able to have our CMS partners be on our marketplace.

12:18:47 --> 12:18:53
Arman: Essentially, so you can purchase and procure Contentful through Vercel's dashboard.

12:18:53 --> 12:18:59
Arman: Right now, another CMS partner is sort of monopolizing on that.

12:18:58 --> 12:19:00
Adam Weinstein: Yep.

12:18:59 --> 12:19:08
Arman: Um, and we would love to get you guys up on there as well. Uh, the one caveat to be up on there is you have to have public pricing.

12:19:08 --> 12:19:17
Arman: Um, so… Kyle and I spoke this week. I know you guys have, uh, some of your lower-tier plans that, um, are not gated behind…

12:19:17 --> 12:19:18
Arman: Um…

12:19:18 --> 12:19:22
Arman: Um, contact us forms and things like that, so…

12:19:21 --> 12:19:22
Adam Weinstein: Yeah.

12:19:23 --> 12:19:38
Arman: That would be one avenue. We would love to, like, get you involved with our product team, on a product marketplace team, to get you guys on our marketplace, and have you featured there as well, and sort of move away from this historic way of being.

12:19:38 --> 12:19:45
Arman: Uh, integrated together, like, on the code side, they're more so being integrated on the, like.

12:19:45 --> 12:19:54
Arman: Uh, platform to platform, where customers can not leave one platform to procure the other one, and do it all within. Um…

12:19:54 --> 12:20:01
Arman: That was very high level. Matt, any do you want to share any light on that? What we what we usually look for?

12:20:02 --> 12:20:09
Matt Lewis: For the marketplace? Yeah, I mean, there's… when people integrate with Vercel, it's normally…

12:20:09 --> 12:20:12
Matt Lewis: The marketplace is all about account.

12:20:12 --> 12:20:18
Matt Lewis: creation or, uh, linking an account you already have with Contentful.

12:20:18 --> 12:20:31
Matt Lewis: So that's what powers the Vercel and also the vZero marketplace. So you go to vZero, I want to create a content site. It can say, oh, cool, click here to add a CMS, choose Contentful.

12:20:31 --> 12:20:32
Adam Weinstein: Okay.

12:20:32 --> 12:20:35
Matt Lewis: And then, the…

12:20:35 --> 12:20:44
Matt Lewis: open source integration is always Next.js, and it can go React, and then Next.js. A pattern I really like…

12:20:44 --> 12:20:45
Matt Lewis: is…

12:21:00 --> 12:21:02
Matt Lewis: Hooks.

12:21:19 --> 12:21:25
Matt Lewis: Of agents and agents are getting good at writing code. And if you give them these three things they can.

12:21:21 --> 12:21:23
Adam Weinstein: Okay.

12:21:39 --> 12:21:41
Adam Weinstein: Yeah.

12:21:40 --> 12:21:45
Matt Lewis: I'm not writing code, I'm creating content and I want it to render.

12:21:45 --> 12:21:46
Matt Lewis: So.

12:21:46 --> 12:21:52
Matt Lewis: We introduced cache components, that's gonna be crucial for performance.

12:21:53 --> 12:21:56
Matt Lewis: Take full advantage of…

12:21:57 --> 12:21:58
Matt Lewis: the…

12:21:58 --> 12:22:03
Matt Lewis: Ability to, like, cash and purge on demand.

12:22:03 --> 12:22:05
Matt Lewis: so that…

12:22:05 --> 12:22:08
Matt Lewis: I don't have to go into…

12:22:08 --> 12:22:18
Matt Lewis: the code base, and everything stays fast. Because, like, there used to be a gap between, you know, the marketer wants to customize every pixel, and the developer wants to control every pixel.

12:22:09 --> 12:22:11
Adam Weinstein: Yeah.

12:22:17 --> 12:22:18
Adam Weinstein: Okay.

12:22:18 --> 12:22:19
Adam Weinstein: Yep.

12:22:19 --> 12:22:22
Matt Lewis: cache components, partial pre-rendering.

12:22:22 --> 12:22:28
Matt Lewis: On-demand cache validation helps to, like, get rid of that.

12:22:28 --> 12:22:30
Matt Lewis: Gap. Um…

12:22:49 --> 12:22:54
Matt Lewis: So yeah, I would… I would lean in and make sure…

12:22:54 --> 12:22:57
Matt Lewis: Cash components, and then…

12:23:09 --> 12:23:12
Adam Weinstein: Yeah. That's a question by Zach. We could dig into around.

12:23:12 --> 12:23:15
Adam Weinstein: just caching, like, I imagine there's…

12:23:16 --> 12:23:20
Adam Weinstein: I don't know if there's nothing built in there right now, to my knowledge, but, like, just things you could ta.

12:23:20 --> 12:23:22
Adam Weinstein: to…

12:23:22 --> 12:23:27
Adam Weinstein: Flag whether or not it's something that could be cached and how do we make it.

12:23:27 --> 12:23:30
Adam Weinstein: Easier, or say less, you know.

12:23:30 --> 12:23:33
Adam Weinstein: bandwidth consuming to…

12:23:33 --> 12:23:37
Adam Weinstein: Pull the same content every time you call an experience, basically.

12:23:37 --> 12:23:52
Adam Weinstein: I don't know if that's even possible to, like, flag a component or something like, you know, part of a template as being cacheable, like, because if it's dynamic, okay, you don't want to cache the whole response, but, like, there may be aspects of it that are more static.

12:23:52 --> 12:23:54
Adam Weinstein: Interesting thought.

12:23:53 --> 12:23:54
Matt Lewis: Yeah, and…

12:24:02 --> 12:24:08
Matt Lewis: And you can also create the cache tag after the contentful response.

12:24:06 --> 12:24:08
Adam Weinstein: After a load.

12:24:33 --> 12:24:36
Matt Lewis: Get that granular, like…

12:24:36 --> 12:24:40
Matt Lewis: a GraphQL ID or something.

12:24:40 --> 12:24:42
Matt Lewis: Cash on that, use a webhook.

12:24:44 --> 12:24:47
Adam Weinstein: Makes sense. You mentioned…

12:24:47 --> 12:24:52
Adam Weinstein: Is there a separate V0 marketplace or is it one of the same?

12:24:52 --> 12:24:58
Matt Lewis: It's the… like, behind the scenes, it's the same. You build one integration.

12:24:56 --> 12:24:57
Adam Weinstein: Okay.

12:25:00 --> 12:25:01
Adam Weinstein: Okay.

12:25:11 --> 12:25:17
Adam Weinstein: Got it. So it's almost a… like, a marketplace entry on Vercel almost becomes a…

12:25:17 --> 12:25:24
Adam Weinstein: not a skill, but an agent, I guess you could say, to an extent, to a v0 user.

12:25:25 --> 12:25:30
Matt Lewis: Yeah, and then the last thing I'll drop in here is…

12:25:30 --> 12:25:32
Matt Lewis: This is our latest in…

12:25:32 --> 12:25:35
Matt Lewis: Greatest, like, how we're looking at…

12:25:35 --> 12:25:42
Matt Lewis: making headless easier. So this is commerce-focused, but you can see that…

12:25:42 --> 12:25:50
Matt Lewis: it's best-in-class Next.js, and then everything else becomes a skill. So if you want a headless content site.

12:25:50 --> 12:25:52
Matt Lewis: And you want to add in…

12:25:52 --> 12:25:59
Matt Lewis: Stripe payments, that is just a skill. It's not something… it's not code you have to maintain.

12:26:00 --> 12:26:03
Matt Lewis: So we're really aiming for, like.

12:26:03 --> 12:26:08
Matt Lewis: Write as little code as we need to nail the important parts, and then write skills for.

12:26:08 --> 12:26:10
Matt Lewis: However…

12:26:10 --> 12:26:14
Matt Lewis: multiple unlimited ways someone might want to customize this.

12:26:13 --> 12:26:15
Adam Weinstein: Hmm.

12:26:15 --> 12:26:22
Adam Weinstein: That's cool, as a… as a, like, person thinking about what the future of commerce looks like. Um…

12:26:22 --> 12:26:28
Adam Weinstein: Really neat. Uh, okay, well, let us figure out… we've not, to my knowledge, done the…

12:26:29 --> 12:26:32
Adam Weinstein: It's not really white label, but just like…

12:26:32 --> 12:26:43
Adam Weinstein: you know, sell-through, uh, motion in the past, so I… I know we have API hooks to allow for it, but probably some legal questions I gotta go hunt down, um…

12:26:43 --> 12:26:47
Adam Weinstein: around that, so definitely action item for me on that. And then, uh…

12:27:04 --> 12:27:12
Adam Weinstein: Um, and then, I guess, if it's, uh, if it's not too much to ask, kind of, like, small sandbox for, uh, the sake of XO, um…

12:27:12 --> 12:27:24
Adam Weinstein: whatever we can do there, and if we can't, like, we're happy, like I said, to figure out something that's commercial if need be, but, um, I think just having a clean space that doesn't screw up our existing, uh, environments would be… would be awesome. Um…

12:27:14 --> 12:27:15
Matt Lewis: Mm-hmm.

12:27:24 --> 12:27:27
Adam Weinstein: Yeah, anything else I guess I missed?

12:27:27 --> 12:27:31
Adam Weinstein: We hit a lot. That's good.

12:27:30 --> 12:27:42
Andy Phelan: Got a quick question. Armand, I've been… I was traveling last week and kind of been out of the loop for a second. Did we get somewhere with consumption pricing on your side? Like, do we… have we seen that yet?

12:27:43 --> 12:27:47
Arman: I I have not been on those discussions, Andy.

12:27:47 --> 12:27:56
Andy Phelan: Okay, I talked to Glenn like two weeks ago and they didn't have it ready to present yet. So I'll follow up with him and see what the story is there.

12:27:54 --> 12:28:14
Lauryn Spence: I have… yeah, I have an update there. Our teams were finalizing a few more, um, like, assets to be able to share externally. So, in a bit of a holding pattern, but we're pretty close. I'd say this is probably within the next, like, week or so. Um, so I have a chat with Glenn later this week, but we're very, very close and making a lot of progress.

12:27:55 --> 12:27:56
Arman: But…

12:28:09 --> 12:28:10
Andy Phelan: Cool.

12:28:14 --> 12:28:17
Andy Phelan: Awesome. Thank you very much. That's what I was hoping to hear.

12:28:16 --> 12:28:18
Lauryn Spence: Yeah, yeah.

12:28:17 --> 12:28:25
Adam Weinstein: Cool. Would this change the way that pricing works today, I guess, for joint customers, or basically our…

12:28:25 --> 12:28:27
Lauryn Spence: Yeah, so…

12:28:25 --> 12:28:28
Adam Weinstein: Customers that are buying under the hood.

12:28:27 --> 12:28:46
Lauryn Spence: Vercel, as a company, we've moved over to what we call a flex commit model, so instead of trying to get into different procurement cycles for, you know, infrastructure versus anything on, you know, the agentic side of the house, it's just Vercel prices. So, just, like, one agreement with Vercel for the full suite of products.

12:28:45 --> 12:28:46
Adam Weinstein: Yep.

12:28:46 --> 12:29:05
Lauryn Spence: Um, and then the other key differentiation is it is consumption-based, so it's, hey, here's your commit for the year, right? And so we right-size that based on predicted usage, um, also forecasting what, you know, products may or may not be involved, and so we want to make sure that in the reseller agreements that we are, um.

12:29:03 --> 12:29:05
Adam Weinstein: Yep.

12:29:05 --> 12:29:20
Lauryn Spence: translating those. The one… the one differentiation is the, um, like, AI SKUs are… are non-margin eligible. Like, we don't make any margin on the inference part either. Um, so that's one part that is kind of differentiated as…

12:29:05 --> 12:29:07
Adam Weinstein: That makes sense.

12:29:16 --> 12:29:17
Adam Weinstein: Yep.

12:29:20 --> 12:29:37
Lauryn Spence: to call out in FlexCommit, those are the one pieces. So it's kind of business as usual, like, for what you're selling, uh, but if those customers decide they also, you know, are wanting to, um, purchase anything else in the Vercel suite, they don't have to go through a separate agreement, so it makes it kind of nice.

12:29:21 --> 12:29:23
Adam Weinstein: Yeah.

12:29:37 --> 12:29:44
Adam Weinstein: Yeah, I don't know how the, how is the billing work on the consum, on the non AI consumption bit versus today? Like today there's.

12:29:44 --> 12:29:46
Adam Weinstein: The billing events are sort of…

12:29:46 --> 12:29:53
Adam Weinstein: known in advance, right? And, like, the values of them would be, whereas this will be somewhat dynamic, right, based on usage.

12:29:52 --> 12:30:09
Lauryn Spence: Right, yeah, so that is kind of why it was in a holding pattern of getting something to present to everybody, but they're effectively working through, like, what does that audit cycle look like, monthly, quarterly, for that reconciliation process, and it's really easy for us to see, like, what's actually being consumed and what's not.

12:30:09 --> 12:30:21
Lauryn Spence: Um, so that's part of what we're trying to get in front of you, is, you know, here's the mechanics, here's how it'd work, and… and candidly, I think it'll still simplify quite a bit, um, on how we're doing things today.

12:30:29 --> 12:30:35
Lauryn Spence: I know, yeah, yeah. Well, the intent is for us to make this less of a headache, uh, for everybody.
```
