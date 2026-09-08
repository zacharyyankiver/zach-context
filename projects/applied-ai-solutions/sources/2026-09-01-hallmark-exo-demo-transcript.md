12:00:58 --> 12:00:59
Brandon Wimberly: How's it going?

12:00:59 --> 12:01:02
Ethan Winger: Doing alright. How's your week going?

12:01:03 --> 12:01:05
Brandon Wimberly: Not too bad so far.

12:01:04 --> 12:01:06
Ethan Winger: Good.

12:01:07 --> 12:01:14
Ethan Winger: Uh, we have, um, as promised, brought some folks from…

12:01:14 --> 12:01:26
Ethan Winger: Um, our product and design team, so, uh, once you think we're at quorum, um, I'll go ahead and kick things off and get the, uh, ask our team to introduce themselves.

12:01:26 --> 12:01:32
Brandon Wimberly: Okay, sounds great. I think we have some of our designers and editors coming to this one, so give it just a minute.

12:01:31 --> 12:01:32
Ethan Winger: Cool.

12:01:33 --> 12:01:35
Ethan Winger: Hey Taryn, how are you?

12:01:36 --> 12:01:39
Taryn Coleman (Product Mgmt): Hey, good. Can you hear me okay?

12:01:39 --> 12:01:47
Ethan Winger: Yeah, I've got you. I just saw your email come through, just been on call, so I haven't had a chance to read through it yet, but I'll, um…

12:01:40 --> 12:01:42
Taryn Coleman (Product Mgmt): Awesome.

12:01:47 --> 12:01:49
Ethan Winger: I'll follow up with you there.

12:01:49 --> 12:01:54
Taryn Coleman (Product Mgmt): Sounds good. Yeah, it was just a request for another specialized demo, so…

12:01:55 --> 12:01:57
Taryn Coleman (Product Mgmt): Did you have a good…

12:01:57 --> 12:02:00
Taryn Coleman (Product Mgmt): Little PTO break.

12:01:59 --> 12:02:16
Ethan Winger: Yeah, I was, I was traveling a little bit for work last week and then tagged in a Disneyland session with my eight and five year old. So if there's bags under my eyes, it's because.

12:02:16 --> 12:02:22
Ethan Winger: I still haven't emotionally and physically recovered from that, but.

12:02:21 --> 12:02:27
Taryn Coleman (Product Mgmt): Oh, that's hilarious. Well, hopefully there was some fun involved in managing all that.

12:02:22 --> 12:02:24
Ethan Winger: It was a blast.

12:02:24 --> 12:02:26
Ethan Winger: It was, it was.

12:02:26 --> 12:02:28
Ethan Winger: Definitely fun.

12:02:28 --> 12:02:30
Ethan Winger: Maybe too much.

12:02:34 --> 12:02:39
Brandon Wimberly: All right, I see Travis here. Maybe give it another 30 seconds. Are we able to record this?

12:02:38 --> 12:02:42
Ethan Winger: Yeah, should be, uh, already recording, yep.

12:02:41 --> 12:02:43
Brandon Wimberly: Okay, great.

12:02:46 --> 12:02:48
Ethan Winger: You think we're good to kick off?

12:02:49 --> 12:02:54
Brandon Wimberly: Uh, yeah, if we're recording, we can go ahead. I'm not sure who else is gonna jump on.

12:02:51 --> 12:02:52
Ethan Winger: Okay.

12:02:53 --> 12:03:10
Ethan Winger: Cool. Okay. Team, sorry, we have big sessions, so I apologize if there's some names on here that I have met and that, you know, haven't introduced myself to or vice versa, but my name's Ethan.

12:03:10 --> 12:03:26
Ethan Winger: I'm on the enterprise, uh, accounts team here, so really just largely responsible for kind of coordinating these types of conversations and in organizing these presentations, making sure that we're relaying your requirements and, um, you know, passing that along to the right teams internally at Contentful.

12:03:26 --> 12:03:45
Ethan Winger: That's where the genesis of this discussion, if, you know, you haven't been involved with previous conversations, is really how Contentful interacts with the design teams, and as our product roadmap evolves, we're broadening the tent, if you will, of Contentful.

12:03:45 --> 12:04:00
Ethan Winger: to, uh, extend into more, um, you know, design-related capabilities. So, uh, that is why we've asked some of our product leadership and product team to join us here. Uh, I'll ask Emily to introduce herself.

12:04:02 --> 12:04:16
Emily McCammon: Hello, Hallmark folks. I'm Emily. I'm a senior manager of product design at Contentful, largely focused on our internal initiative experience orchestration. And we've got Zach here as well.

12:04:17 --> 12:04:32
Zachary Yankiver: Yeah, was that my cue? Yeah. Hi, I'm Zach. I'm a product manager for our Applied AI Solutions team here, but as part of the experience orchestration product, my team handles.

12:04:19 --> 12:04:20
Ethan Winger: Okay.

12:04:19 --> 12:04:22
Emily McCammon: Yes, you want to say hello?

12:04:32 --> 12:04:44
Zachary Yankiver: how you bring in your components and design tokens into Contentful from your codebase. So, here to help answer some of those questions, if need be.

12:04:44 --> 12:04:55
Emily McCammon: Cool. Um, I'm happy to drive the demo. I've got a few slides, and then I've got a dev environment, and feel free to, like, stop me along the way with questions.

12:04:55 --> 12:04:57
Ethan Winger: Thanks, Emily.

12:05:00 --> 12:05:15
Emily McCammon: Okay, so as you are aware, Contentful is up-leveling our platform and this is how we see the future of orchestrating experiences with Contentful. Just a quick look back at the history of CMS.

12:05:15 --> 12:05:33
Emily McCammon: Legacy CMSs had content and presentation locked together, then we moved into an era of headless, where content became reusable, but presentation was still locked on the front end of experiences, and where we're going is unlocking the reusability of both content and presentation.

12:05:33 --> 12:05:39
Emily McCammon: and stitching those two things together to be delivered across multiple channels.

12:05:40 --> 12:05:56
Emily McCammon: This is a look at what I mean by that. Today in Contentful, we have structured content and we are introducing a pretty robust structured presentation layer and giving customers the ability to stitch those two things together.

12:05:56 --> 12:06:13
Emily McCammon: leverage our Agentic capabilities and optimize experiences across channels. So this is what we have, structured content. This is what we're introducing, structured presentation. We're introducing this experience assembly concept.

12:06:13 --> 12:06:28
Emily McCammon: Um, it is a website builder, but it's also not a website builder in that the presentational elements that you edit in context of an experience are governed on brand, pre-approved building blocks.

12:06:28 --> 12:06:29
Emily McCammon: Um.

12:06:29 --> 12:06:33
Emily McCammon: And of course, you know, we currently have.

12:06:33 --> 12:06:40
Emily McCammon: Contentful Personalization for customers who adopt that, and that'll be available with this platform as well. Um…

12:06:41 --> 12:06:45
Emily McCammon: Just to kind of show a couple of other diagrams.

12:06:45 --> 12:06:47
Ethan Winger: Yeah, Emily.

12:06:45 --> 12:06:48
Emily McCammon: This is content. Yeah, go for it.

12:06:47 --> 12:06:57
Ethan Winger: Sorry, yeah, just… I know there was kind of a lot going on that slide, and I think there's… I think, correct me if I'm wrong here, Brandon, but there's team members that haven't necessarily been.

12:06:57 --> 12:07:14
Ethan Winger: uh, involved in all of the CMS-level conversations, and so I just want to take one beat to make sure that, like, the whole concept of, like, you know, HTML blobs hard-coded to headless, but, you know, your design lives attached to.

12:07:14 --> 12:07:33
Ethan Winger: your presentation layer, whereas now we're bringing the actual design components into the orchestration of the CMS itself. That conceptually, like, that evolution is tracking for this team, because I'm not completely sure everyone, you know, has been living, breathing CMS stuff.

12:07:33 --> 12:07:36
Ethan Winger: Uh, all in their careers, so just…

12:07:35 --> 12:07:36
Emily McCammon: Sure.

12:07:36 --> 12:07:39
Ethan Winger: Any concerns, questions, comments on that?

12:07:39 --> 12:07:43
Ethan Winger: Quick, pretty, you know, pretty straightforward evolution.

12:07:43 --> 12:07:48
Brandon Wimberly: Yeah, that makes sense to me. Travis, anyone else have questions just about that?

12:07:48 --> 12:07:50
Brandon Wimberly: That concept.

12:07:51 --> 12:07:53
travis: I think I'm following.

12:07:53 --> 12:07:56
travis: It's all pretty new to me, this, you know, um…

12:07:54 --> 12:07:55
Emily McCammon: Sure.

12:07:57 --> 12:08:00
travis: Uh, yeah, I think I'm tracking.

12:07:59 --> 12:08:14
Emily McCammon: Sure. And just to kind of elaborate on that, like today in Contentful, folks using Contentful are managing content at scale. You're editing text, you're uploading images, you might be translating text, you might be experimenting with content.

12:08:14 --> 12:08:32
Emily McCammon: You might be using some of our more advanced platform features, automations, workflows, things of that nature. All that's still there, but this is the big bucket of things that we're introducing, and you'll see it in the demo. We're introducing the ability to import design system components.

12:08:32 --> 12:08:37
Emily McCammon: manage them in the context of Contentful, and then leverage them in experiences.

12:08:39 --> 12:08:41
Brandon Wimberly: Great, yeah, and…

12:08:39 --> 12:08:42
Ethan Winger: Thanks, Emily. Sorry for letting me jump off.

12:08:42 --> 12:08:59
Brandon Wimberly: Yeah, that's good. And Travis, just for context, most of the demos so far has been about that content layer. And so this one was specifically for you guys to dive into this presentation layer discussion. So feel free to speak up if you have any questions throughout.

12:09:00 --> 12:09:01
travis: Okay.

12:09:04 --> 12:09:13
Emily McCammon: Cool. So to continue to kind of color in that concept, this is Contentful today. In Contentful, we have the concept of content types.

12:09:13 --> 12:09:32
Emily McCammon: govern content entries, you know, one content type, many content entries, and that maps to our customers' front-end experiences. With the introduction of experience orchestration, we still have that, but we are introducing this presentational management layer, so customers can import design system components and tokens.

12:09:32 --> 12:09:50
Emily McCammon: manage, modify, and govern them within Contentful, and then create templates out of them, and then you can use those templates to create experiences. So think one template, many, many experiences. I'm sure you have pages that are reusable and pages that are more bespoke.

12:09:50 --> 12:10:06
Emily McCammon: And then we give folks the ability to stitch content and presentation together. We call that binding. And that's what makes up an experience. And we call it an experience because it could be a website, could be an app, could be a kiosk.

12:10:06 --> 12:10:15
Emily McCammon: Could be a text message, could be anything, and then that maps to our customer's front end, so it's a much more robust set of capabilities.

12:10:22 --> 12:10:33
Emily McCammon: And the idea behind this is to have Contentful act as the single source of truth for all of your brand content and all your presentational content across any of the channels.

12:10:33 --> 12:10:35
Emily McCammon: that you might serve.

12:10:36 --> 12:10:50
Emily McCammon: Um, maybe a bit of a side note, this data structure is also very, very good for agents who are, like, reading your content from your experiences, um, as well as.

12:10:50 --> 12:10:53
Emily McCammon: From the internal side.

12:10:53 --> 12:10:59
Emily McCammon: This is going to be the foundation at, you know, by which we launch more and more Agentic capabilities.

12:11:01 --> 12:11:18
Emily McCammon: Here's a look at our experience editor screen, and in a second you'll see this in the demo as well. So on this screen I've got a preview of my experience or a website, and what I've got here is a list of components, and these components can be hydrated with content.

12:11:18 --> 12:11:20
Emily McCammon: Um…

12:11:20 --> 12:11:35
Emily McCammon: And then we still got all of our like very robust platform features. We have experimentation and personalization for customers that take advantage of timeline releases that's available in the context of the experiment.

12:11:35 --> 12:11:38
Emily McCammon: Experience for customers that.

12:11:38 --> 12:11:59
Emily McCammon: Take advantage of localization that's baked into the experience editor. I have a slide about dynamic experiences. This is a capability that's really exciting that we're actively working on. This is the ability to dynamically change the experience based on any kind of parameter. So you might have structural changes based on market.

12:11:59 --> 12:12:14
Emily McCammon: audience, product, um, and you can build those formulas into the experience, so that really solves the, like, template at scale problem. Um, we're also introducing this experience generation agent, um.

12:12:14 --> 12:12:29
Emily McCammon: By the way, right now, all of these capabilities are in sort of a private preview mode, so we're continuing to build them and, um, continuously release capabilities. So at the moment, this agent, um.

12:12:29 --> 12:12:45
Emily McCammon: can, like, build the blocks of an experience based on a prompt, but we want the agent to do much more in the future. We're gonna have it facilitate content binding, um, and a bit more presentation management. Um, but the real point of this slide is that right now.

12:12:45 --> 12:12:58
Emily McCammon: the entry page is kind of the central focal point for the Contentful CMS. Editors, authors, marketers that are doing their work are primarily doing it on the entry page, and for folks who adopt.

12:12:58 --> 12:13:05
Emily McCammon: these capabilities, the experience editor will be the primary surface where folks do their work.

12:13:09 --> 12:13:27
Emily McCammon: This is a little bit of a look at presentation management. Behind here, I've got a screen that shows a template editor. You've got your components on the side, you can drag them onto the canvas, and then when you go to make an experience, you can be like, let me do that based on my blog post template or based on my event template.

12:13:27 --> 12:13:29
Emily McCammon: Um, so…

12:13:29 --> 12:13:42
Emily McCammon: We're enabling customers to import design system components. For some customers, these are small atomic components, buttons, checkboxes. For other customers, these are larger building blocks. We don't, um, we don't restrict.

12:13:42 --> 12:14:01
Emily McCammon: you know, how big or small your coded components are. And then in the context of Contentful, you can set guardrails. You can say, this component can be used in this template, or this component can be a light theme or dark theme, or have these tokens and not these tokens, that kind of thing. Um, so that presentation management inherently becomes part of the work.

12:14:01 --> 12:14:03
Emily McCammon: That folks do in Contentful.

12:14:05 --> 12:14:07
Emily McCammon: Um.

12:14:08 --> 12:14:24
Emily McCammon: We also are introducing a new API for this capability, our Experience Delivery API. So what this does is it stitches together the tree of content, including any references, including presentation and content elements, and then delivers.

12:14:25 --> 12:14:35
Emily McCammon: one… one payload with everything you need, but nothing you don't need. Um, and it eliminates some of the client-side stitching that happens today for our customers.

12:14:38 --> 12:14:48
Emily McCammon: Um, one last kind of, like, slide here. This focuses on dynamic experiences. Um, it's actually a pretty big bucket of capabilities, and…

12:14:49 --> 12:15:01
Emily McCammon: basically, by setting up dynamic formulas in an experience, we're allowing customers to automatically resolve presentation at runtime. So something this can be really useful for is, like, if you have…

12:15:01 --> 12:15:19
Emily McCammon: reusable product page templates or SEO keyword pages or any type of page that you're managing at scale with multiple variations, we can create a parameterized formula. So you can say, okay, for this page, show this product, show the other product, show the other product, et cetera.

12:15:19 --> 12:15:21
Emily McCammon: Um, you can also…

12:15:21 --> 12:15:33
Emily McCammon: create formulas for structural variations based on a parameter, and um… you can also hydrate a set of components, like anything that's repeated, like an FAQ.

12:15:33 --> 12:15:44
Emily McCammon: a gallery, a row of cards. Um, you can create rules around that and say, okay, let's hydrate this row of cards based on the most recent.

12:15:44 --> 12:15:49
Emily McCammon: you know, thing like this kind of thing. So this is going to be a pretty robust capability for us.

12:15:49 --> 12:15:55
Emily McCammon: I'll pause there. Any questions about the slide before the slides before I go to the demo?

12:15:59 --> 12:16:01
Brandon Wimberly: Not for me. That's good.

12:16:01 --> 12:16:03
travis: Yeah, not for me.

12:16:04 --> 12:16:20
Emily McCammon: Cool. And one thing I might be interested in talking about at the end is like how, if you're interested, is like how Hallmark currently manages their presentational layer and how that might fit into this approach.

12:16:21 --> 12:16:36
Emily McCammon: Okay, so here I am in Contentful. This is everything we've built with experience orchestration so far. It's everything we've delivered. Like I said, we're in a private preview mode and we're targeting November.

12:16:36 --> 12:16:48
Emily McCammon: as our public beta release of all of the capabilities that I just talked about, but this is everything that's been built and is being tested and is starting to be used so far. Um…

12:16:48 --> 12:17:03
Emily McCammon: So just to orient ourselves, for those of you that are familiar with the Contentful interface, you can see there's stuff here that exists today. We've got content models today, we've got content today, we've got all this other stuff today, but we're introducing a few new things.

12:17:03 --> 12:17:12
Emily McCammon: Um, we're introducing this setup section that includes your design system elements, and this create section that includes experiences. Um…

12:17:12 --> 12:17:26
Emily McCammon: So I'll show the… from the bottoms up from Design System. So here I've got a number of, um, components that I've imported using our CLI tool that's available today, and…

12:17:26 --> 12:17:30
Emily McCammon: We can take a look at the component editor.

12:17:30 --> 12:17:44
Emily McCammon: So here, I've imported an image component. It has two different content properties, my alt text and my source, which just provides a path to the actual media, and then I've got a couple design properties I imported with it. Um, I can edit.

12:17:44 --> 12:17:55
Emily McCammon: both content and design properties in this context. Additionally, like, we are introducing a preview for this component. It's just not delivered yet, so that's why you see this kind of, like, form-based.

12:17:55 --> 12:17:57
Emily McCammon: Sing.

12:17:57 --> 12:18:13
Emily McCammon: And then what I can do in the component editor is I can manage design properties. I can add design properties. Let's say I want to edit this focal point property. I can do so, you know, in this kind of dialogue. And then, additionally.

12:18:13 --> 12:18:29
Emily McCammon: I can bind content to to stored reusable content in the CMS. So as an example, I've got a content type called media image. And what I've done is I've said, okay, for my text property alt text.

12:18:29 --> 12:18:33
Emily McCammon: Let's bind it to this alt text.

12:18:33 --> 12:18:47
Emily McCammon: uh, content type field, and for source, let's always bind it to my image field. And what this enables is that once an author or editor or marketer or web producer is in that experience editor.

12:18:47 --> 12:18:56
Emily McCammon: mode, all they have to do is drop in entries, and the mappings are there, and the entries, like, automatically hydrate your components.

12:19:01 --> 12:19:20
Emily McCammon: So how this works together is that you can assemble components into templates. Um, I'll show a case study template here. So, similar to the component editor, we're also introducing a visual preview for templates. It's just not implemented yet, so what you see is sort of a form-based preview.

12:19:20 --> 12:19:37
Emily McCammon: And then I've got a bunch of components over here. I can drag them into the template. I can manage my content bindings, add content bindings, manage my design properties in here as well. We also have this concept of a slot, so I can drag a slot into this template.

12:19:37 --> 12:19:53
Emily McCammon: And then name it, make it required, make it only accept specific components. Like I maybe in this slot, I want there to be any one of these heroes so that content editors can pick one of those heroes. And with this slot concept.

12:19:53 --> 12:20:09
Emily McCammon: The template can be as flexible or as rigid as you want. You might have pages that are highly governed where you're like, the template is the template, don't make changes, or you might have pages where you're like, I know what my header is, I know what my footer is, anything else in between is fine, do whatever you want.

12:20:11 --> 12:20:20
Ethan Winger: How does that conceptually sound to you guys, like, that hydration piece that we just showed, and then, you know, control versus, like, flexibility?

12:20:20 --> 12:20:25
Ethan Winger: How are how are you guys thinking about this, and how is this how is this feeling so far?

12:20:27 --> 12:20:39
Brandon Wimberly: Yeah, from my point of view, this is exactly kind of what I was hoping to see. I think to Emily's question earlier, we have a tool within Salesforce called Page Designer that we use today.

12:20:39 --> 12:20:47
Brandon Wimberly: Not super robust the way we're using it today, um, pretty restricting for the team, so just seeing how…

12:20:47 --> 12:20:53
Brandon Wimberly: I love the idea of, like, components, templates, and design system.

12:20:52 --> 12:20:54
Ethan Winger: Collections, yeah. Yep.

12:20:53 --> 12:21:08
Brandon Wimberly: Um, and, you know, I don't fully understand, you know, how all that would be managed at this point, but, you know, we'd get there. But assuming we have those things really well defined, and then the flexibility built in to kind of build these experiences based on those feels really good.

12:20:58 --> 12:20:59
Ethan Winger: Yeah.

12:21:08 --> 12:21:11
Brandon Wimberly: Also, being able to kind of…

12:21:12 --> 12:21:21
Brandon Wimberly: set up controls for, yeah, who has access to what and who can change things. Jesse, Alex, Travis, your thoughts? Anything so far?

12:21:24 --> 12:21:26
Brandon Wimberly: Or others.

12:21:28 --> 12:21:36
jessi kamler: Yeah, I'd say let's continue on and see what else you guys have to show. I am interested just in kind of like how visual.

12:21:36 --> 12:21:47
jessi kamler: this interface could be, because, like, that… what you were just sharing a bit ago, right before the screen, looks honestly similar to PDX in terms of…

12:21:47 --> 12:21:52
jessi kamler: the tree structure. So just kind of wanting to see more.

12:21:51 --> 12:22:09
Emily McCammon: Yeah, yeah, absolutely. Let's hop over to the experience canvas. So you might have folks in your organization that have access to this setup section. We are introducing like new default roles and permissions. A lot of our customers make custom roles and permissions.

12:22:09 --> 12:22:28
Emily McCammon: we still have that capability as well. Um, but we are introducing a default presentation modeler role, so you might have some folks that are dealing with the components and templates, and some folks that are just using the components and templates. Um, so for folks that are just using the components and templates, or for folks that have all access.

12:22:28 --> 12:22:43
Emily McCammon: You've got a list of experiences. You can create a new experience, name it, put it in a folder. You can also use tags and taxonomies to do like permissions by folder. So if you have like part of your org that you know is one part of the other, you can manage that within one space.

12:22:43 --> 12:22:51
Emily McCammon: You can select a template. I'm going to show you this template that I already created. It's a case study template.

12:22:51 --> 12:23:01
Emily McCammon: So, if I'm an experienced editor, I'm starting with this template, and I'm hydrating content. So, I might be starting with a bit of a blank.

12:23:01 --> 12:23:04
Emily McCammon: slate here.

12:23:05 --> 12:23:08
Emily McCammon: And just kind of having, like, placeholder…

12:23:08 --> 12:23:23
Emily McCammon: lorem ipsum in this section, and then I can go ahead and be like, Okay, I need to select an entry to hydrate my content here, and it's relatively easy to do so.

12:23:23 --> 12:23:32
Emily McCammon: And because of the content bindings that are created, I can just pick an entry and it'll automatically map.

12:23:32 --> 12:23:35
Emily McCammon: You know, here, and hydrate here.

12:23:36 --> 12:23:44
Emily McCammon: And then I can kind of populate my page template accordingly and make changes. Um, here I have this, like, quote…

12:23:44 --> 12:23:52
Emily McCammon: slot. So when I've managed this slot, I've said, okay, in this slot, you can have a call to action. And.

12:23:52 --> 12:24:08
Emily McCammon: let's see, and within that call to action, I can hydrate it with content. Um, so that's how you kind of manage content in this experience editor view. You can also manage design properties, so the stuff that you configure at the component and template level.

12:24:08 --> 12:24:22
Emily McCammon: bubbles up to the experience, and for example, um, I've got this hero duplex component, um, there, and I've picked the background color to be secondary. Um, I'm gonna go ahead and change that to white.

12:24:22 --> 12:24:27
Emily McCammon: So basically, as an editor, I have access to…

12:24:27 --> 12:24:37
Emily McCammon: these variations, but I don't have free reign. I can't… I can't type in manual values, I can't, you know, manage the available elements of the component.

12:24:38 --> 12:24:45
Brandon Wimberly: Emily, but at, like, a designer role, for instance, would have access to be able to put in, you know, a specific…

12:24:45 --> 12:24:46
Brandon Wimberly: Color.

12:24:46 --> 12:25:02
Emily McCammon: Yeah, yeah. So how component import works today is like we have a CLI tool. It's going to read your GitHub repository. It's going to identify the components, categorize them, name them, identify the properties and the tokens.

12:25:02 --> 12:25:21
Emily McCammon: and then, um, write them to Contentful, and then you can manage… we'll get you most of the way by doing that, and then you can do some manual management in Contentful. So, if you have a tokenized design system, like set colors, for example, you might have, like, gray 100, gray 200, gray 300, etc, um.

12:25:21 --> 12:25:39
Emily McCammon: Those components, those tokens will show up in that process. And in the component editor, you can pick which tokens are available. We also have the ability to enter in manual values. So you can type in your manual hex codes or enter in, you know, manual token values.

12:25:39 --> 12:25:43
Emily McCammon: Um, we do have customers that, like, don't want those manual values, they're just like…

12:25:43 --> 12:25:53
Emily McCammon: only use the tokens we've provided, no manual values, please. Um, so, you know, I don't know where your business falls, but it is possible to do it either way.

12:25:56 --> 12:25:57
Brandon Wimberly: Thank you.

12:25:57 --> 12:26:04
Emily McCammon: Cool. I don't know, Zach, if there's anything you want to add to, uh, the component… about the component import process.

12:26:03 --> 12:26:22
Zachary Yankiver: Yeah, I mean, there's also just, uh, some future state stuff that isn't represented here, but things that are, like, in flight, which, uh, one big thing that came from some of our early program customer feedback is to be able to group these components, so if you want to group them by theme.

12:26:23 --> 12:26:33
Zachary Yankiver: For example, if you want to be able to apply the tokens that are specific to your dark mode.

12:26:33 --> 12:26:49
Zachary Yankiver: instead of selecting them one by one, that's a potential theme that we might be able to allow you to categorize by. So things like that, that simplify it. Also, via the import process, another piece we're working on is, like.

12:26:49 --> 12:26:58
Zachary Yankiver: Based on your, um, design system code and your front-end code, um, we are going to be able to, like, auto-bind.

12:26:58 --> 12:27:10
Zachary Yankiver: uh, the… the design tokens to your components. So, um, basically, the dropdown here on the left, where you see background color, color white, um, is only gonna…

12:27:10 --> 12:27:19
Zachary Yankiver: Give you the options that are related to those components, um, and so you won't just, like, see a list of all of your design tokens there.

12:27:21 --> 12:27:26
Brandon Wimberly: Okay, yeah, that's helpful. Um, one scenario just came to mind.

12:27:27 --> 12:27:29
Brandon Wimberly: Imagine we've, we've…

12:27:29 --> 12:27:37
Brandon Wimberly: Uh, imported all of our components, feel really good about it. 90% of the time, those are working.

12:27:38 --> 12:27:50
Brandon Wimberly: then there is an experience the team is building, and the business ask requires, you know, an additional, you know, something we didn't think about. We need to have another, um…

12:27:51 --> 12:28:07
Brandon Wimberly: um, another extension on a component, whether, you know, it's another edit. Like, what's… describe the process of what it would be to kind of go backwards and say, okay, now we need to change something about a component, because today that's what's very heavy for us to go back through our tech and our.

12:28:07 --> 12:28:12
Brandon Wimberly: our product roadmap process to try to get that worked in. Is that different in this case?

12:28:12 --> 12:28:27
Emily McCammon: Yeah, you have two paths to make edits, and, like, we do anticipate that customers have, like, regular changes to their components and their design system. They might be pushing updates, they might be adding things. Um, so you can do a re-import, and I know, um…

12:28:14 --> 12:28:16
Brandon Wimberly: Okay.

12:28:27 --> 12:28:45
Emily McCammon: We're working through the possibility of having an explicit synchronization and being able to do something to reimport and triage changes. Additionally, this is a button component that I've got here.

12:28:45 --> 12:28:47
Emily McCammon: You can add.

12:28:47 --> 12:28:56
Emily McCammon: um, properties more manually in the context of Contentful, like, if I want to add, like, a content property, for example, um.

12:28:56 --> 12:29:07
Emily McCammon: I personally tend to think of the manual UI way to be, like, a little bit of a fallback, versus the import way, because the import way is going to…

12:29:07 --> 12:29:12
Emily McCammon: Like, more guarantee that it matches your coded definition.

12:29:12 --> 12:29:14
Brandon Wimberly: Okay, good.

12:29:13 --> 12:29:19
Ethan Winger: You're you're in that just to distill that in my mind. Right? That's like your git repo is your source of truth.

12:29:19 --> 12:29:20
Emily McCammon: Yep.

12:29:19 --> 12:29:21
Ethan Winger: Right, like, yeah.

12:29:21 --> 12:29:23
Emily McCammon: Yeah, and I'm assuming, yeah.

12:29:21 --> 12:29:27
Brandon Wimberly: So we would have somebody on our side that we would work with on the GitHub side?

12:29:29 --> 12:29:33
Brandon Wimberly: Sorry, I'm… I'm not… I'm not super techie.

12:29:31 --> 12:29:48
Zachary Yankiver: So yeah, so if you're develop, so if, if you wanted to like enhance your component to, to give it another prop or, or something like that, um, you would ha have to still go to your developer and say, we need to update this component and then.

12:29:48 --> 12:30:11
Zachary Yankiver: Once that's updated, um, there, there's a few things. One, they'll, they could run our, uh, tool to import it and have it surface here and then be able to leverage them in templates. Um, another piece that we're working towards and hopefully we'll have by the time, um, we release experience orchestration will be a GitHub integration that.

12:30:11 --> 12:30:29
Zachary Yankiver: will automatically be able to pull the updates to your components, so… using a GitHub app. So it just depends on where we get there, but I'd say the best practice would be, you know, you're still following some of your existing.

12:30:29 --> 12:30:51
Zachary Yankiver: development workflow, which is your developer still needs to maintain the source code in GitHub for what your components look like, and then bring that into Contentful. This is more like if you want to make those updates in Contentful without that, you know, you'll be able to see it at the experience level and be able to.

12:30:51 --> 12:31:06
Zachary Yankiver: play around with it and see what it might look like. Um, but until the source code is updated, we can't guarantee that the front-end code is gonna represent… or the end channel, wherever it is, whether it's on a website or, um…

12:31:06 --> 12:31:15
Zachary Yankiver: Any other channel, it may not represent exactly what the component shows in code.

12:31:15 --> 12:31:16
Brandon Wimberly: Okay.

12:31:15 --> 12:31:17
Zachary Yankiver: Does that help clarify?

12:31:17 --> 12:31:19
Brandon Wimberly: Yeah, it does. Thank you.

12:31:19 --> 12:31:30
Emily McCammon: One question for the Hallmark folks, are you managing multiple experiences in one Contentful space or do you have a multi-space architecture currently?

12:31:32 --> 12:31:40
Brandon Wimberly: We're actually not in Contentful at the moment. We've had a Contentful instance in the past, but we are looking at it from a…

12:31:40 --> 12:31:45
Brandon Wimberly: Probably multi-brands in one space, Ethan, is that… that's what we've discussed, yes?

12:31:45 --> 12:31:58
Ethan Winger: Yeah, I mean, I think architecturally, we would talk about multi-channel from a single space, and then there may be opportunity, like, you know, Emily, for instance, um…

12:31:45 --> 12:31:47
Brandon Wimberly: Potentially.

12:31:58 --> 12:32:14
Ethan Winger: it's not part of the scope of this conversation, but Hallmark owns Crayola, right? That's a pretty siloed team, and its own branding, and has, I think, its own… likely own design system, right? And so that would be an architectural choice to likely create a multi-space type of operation.

12:32:14 --> 12:32:22
Ethan Winger: Um, the initial conversations that we've had with the team have been pretty much single space for multi-channel.

12:32:22 --> 12:32:38
Emily McCammon: Okay, okay, makes sense. For single space multi-channel, the way that we recommend managing that is leveraging folders and folders can be tagged and the tags can be leveraged when creating permission-based rules.

12:32:38 --> 12:32:40
Emily McCammon: So, um.

12:32:40 --> 12:33:02
Emily McCammon: And maybe for you, like all design system elements, components, tokens, and templates can be shared across different channels, but if you do have templates that are proprietary to one specific channel, you can create a folder for those. If you'd like, you can have specific permissions for those, so you can have some design building blocks that are shared and some design building blocks that are restricted.

12:33:02 --> 12:33:04
Emily McCammon: Um…

12:33:04 --> 12:33:19
Emily McCammon: Additionally, if you ever did have more than one Contentful space within the same organization, we are introducing the capability to share libraries of presentational elements across spaces, so you can say, okay, give me.

12:33:19 --> 12:33:36
Emily McCammon: this group of components, this group of templates, this group of tokens, go ahead and share that to another space, and then I'm gonna select if, like, I want that to be, uh, detached, and now the other space is on their own, or if I want it to… or if I want any, like.

12:33:36 --> 12:33:41
Emily McCammon: updates that I make in the source space to impact the target space.

12:33:44 --> 12:33:48
Emily McCammon: So a good amount of flexibility with the presentational elements.

12:33:53 --> 12:33:57
Emily McCammon: And then maybe one thing to kind of.

12:33:57 --> 12:34:12
Emily McCammon: Continue to emphasize is we're introducing this new toolbar structure. Um, it may not work. We'll see if it works or not, but let's say I want to create a brand new experience based on a template.

12:34:12 --> 12:34:16
Emily McCammon: I'm going to use my flex template. Uh.

12:34:22 --> 12:34:32
Emily McCammon: I can then use this experience generation agent to say, please make me a blog post.

12:34:33 --> 12:34:35
Emily McCammon: And I don't know if I have enough.

12:34:35 --> 12:34:48
Emily McCammon: presentational… okay, that's fine. Uh, I might not have enough presentational elements stored to fulfill this request, and it's… we're kind of, like, actively working on it, but this is where you'd grab our agent, this is where, um…

12:34:48 --> 12:35:02
Emily McCammon: a lot of our, like, platform features that exist in Contentful today live in context here. We have comments in Contentful today. You can also access them here. You can manage, uh, taxonomies and tags.

12:35:02 --> 12:35:05
Emily McCammon: here as well. And then, um…

12:35:05 --> 12:35:08
Emily McCammon: Since you're not as deep with Contentful.

12:35:08 --> 12:35:16
Emily McCammon: I don't know how familiar you are with this, but Contentful is like a highly extensible platform. So we have the concept of an app framework.

12:35:16 --> 12:35:27
Emily McCammon: customers build custom apps. Um, we are introducing a new app framework location on this toolbar, so you can build an integration and, like, add whatever you want to this toolbar kind of thing.

12:35:32 --> 12:35:42
Emily McCammon: Cool. I hit the main talking points of the demo. I don't know, Zach or Ethan, if there's anything you want to fill in or zoom into.

12:35:43 --> 12:35:51
Zachary Yankiver: No, I was able to chime in when those opportunities came up, so nothing more to add there.

12:35:53 --> 12:36:03
Ethan Winger: Yeah, and from my point of view, team, it's really just about addressing your questions here. I think, you know, zooming back out to the beginning of this conversation, um…

12:36:03 --> 12:36:18
Ethan Winger: you know, the historicals here is that, you know, that… and Emily, I think we talked about this a little bit, that there was interest in our legacy studio product, which was really sort of an appendage SDK, not integrated into.

12:36:18 --> 12:36:34
Ethan Winger: The personalization, the analytics, and the optimization components, it wasn't core. Um, thus made it, you know, very difficult, once you went through that whole registration process, to really utilize it outside of just sort of one-off use cases for quick, like, landing page spin-ups.

12:36:34 --> 12:36:50
Ethan Winger: Um, that gave, you know, marketing and editor teams, the non-technical teams, a little bit more flexibility with, you know, design. Um, this is core product, uh, actively in private betas with current customers and partners.

12:36:50 --> 12:37:06
Ethan Winger: um, actively being iterated and actively being built, as we've talked about today. The visual components being sort of the next phase to come, so it'll obviously get you, um, a bit more of the preview capabilities. Now, the idea here is, like.

12:37:06 --> 12:37:23
Ethan Winger: we're never going to replace the developer, right? The developer still has the role, of course, in controlling and setting up sort of the core of how this is going to represent itself and present itself on the presentation layer. But what we're trying to do is, like I said, broaden the tent and bring in.

12:37:23 --> 12:37:29
Ethan Winger: That registered components, so that the non-technical folks now have, based on your permissioning.

12:37:29 --> 12:37:45
Ethan Winger: control and access to get a bit more of that design flexibility. And I think that's really, as we've talked to the customers that are baiting this, trying this, that's really the big unlock. Um, and yeah, hopefully, you know, while.

12:37:45 --> 12:38:00
Ethan Winger: you're seeing us in sort of our roadmap beta presentation. This is going to be a core product that is built in. This isn't something that we're packaging separately and selling separately. It is just us improving and iterating on the next generation of what headless means.

12:38:00 --> 12:38:08
Ethan Winger: Um, so, uh, hopefully, yeah, that's shining through here, and, um, you know, as you're seeing, uh, we're…

12:38:08 --> 12:38:18
Ethan Winger: targeting that November timeline. Um, but again, just have the big product roadmap disclosure disclaimer here that this is, um.

12:38:19 --> 12:38:32
Ethan Winger: obviously actively being built and actively being tested, but there's… there's flexibility, um, and obviously variability in… in, um, roadmaps. So, just want to make sure that that is…

12:38:32 --> 12:38:35
Ethan Winger: pinned in this conversation.

12:38:33 --> 12:38:34
Brandon Wimberly: Yep.

12:38:34 --> 12:38:40
Brandon Wimberly: Sounds great. Um, and Ethan, I may have already asked you this question, but would this be a…

12:38:40 --> 12:38:44
Brandon Wimberly: Another add-on, or would this be sort of in the…

12:38:44 --> 12:38:46
Ethan Winger: Core product. Yeah.

12:38:45 --> 12:38:47
Brandon Wimberly: Okay, cool, got it, great.

12:38:46 --> 12:38:48
Ethan Winger: Yep.

12:38:47 --> 12:39:02
Brandon Wimberly: Um, great. I wanted to leave just a few minutes for… I know we've got Jesse, Alex, and Travis, particularly, like, as we've talked about CMS and limitations we have today, what questions do you guys have around.

12:39:03 --> 12:39:08
Brandon Wimberly: Essentially, this tool, as compared to kind of what we use today in…

12:39:08 --> 12:39:09
Brandon Wimberly: Um, in PDX.

12:39:19 --> 12:39:27
travis: Um, yeah, I'm kind of still wrapping my head around this a little bit, but it sounds like, to me, if we have…

12:39:27 --> 12:39:29
travis: Um…

12:39:29 --> 12:39:39
travis: Like, a developer has set sort of a primary… like, a set of buttons, primary, secondary, and tertiary, and they have sort of a standard…

12:39:39 --> 12:39:45
travis: Um, color set that, like, a designer like me could go in…

12:39:45 --> 12:39:48
travis: Through this form, and sort of, um…

12:39:48 --> 12:39:52
travis: like, customize it. Uh, like, for instance, um…

12:39:52 --> 12:39:56
travis: if we have, like, a Christmas page, and we want to change the buttons from.

12:39:56 --> 12:40:05
travis: dark gray to green. Like, that seems like something a designer could do, or would that require, like, dev support?

12:40:06 --> 12:40:23
Emily McCammon: Um, so we do in our, like, component editing, we do allow manual values to be entered into components. For example, like, here's a button component. Let's say I want to change the background color. Um, let's say right now I just have, like.

12:40:23 --> 12:40:38
Emily McCammon: these tokens. I have like white and secondary and primary. That's just like how I've named my tokens. I can go in here and add manual values like in the form of hex codes, for example.

12:40:39 --> 12:40:46
Emily McCammon: But that does need to exist on your front end as well. It works if it works on the front end too.

12:40:46 --> 12:40:51
travis: Okay, that makes sense. So, if we were going to introduce.

12:40:49 --> 12:40:50
Emily McCammon: Yeah.

12:40:51 --> 12:40:56
travis: Uh, an updated… a completely, like, updated set of buttons with…

12:40:56 --> 12:40:59
travis: I don't know, different… like, a little more…

12:41:00 --> 12:41:04
travis: Like, a different styling, spacing, that sort of thing, that would definitely…

12:41:04 --> 12:41:07
travis: require, like, dev support.

12:41:07 --> 12:41:24
Emily McCammon: Yeah, we're not at a place where we can totally bypass coding components. We'd love to crack that. If you all crack it, let us know. So I think we have, you know, the desire to get there, but we're not there in a scalable, reliable way today.

12:41:13 --> 12:41:14
travis: Okay.

12:41:16 --> 12:41:17
Zachary Yankiver: Okay.

12:41:26 --> 12:41:31
travis: Um, what are, like, some other examples.

12:41:31 --> 12:41:38
travis: Well, maybe I should ask more specific… like, could a designer impact, like, spacing…

12:41:38 --> 12:41:39
travis: Like, um…

12:41:39 --> 12:41:43
travis: Indenting content a little bit more, like, um…

12:41:43 --> 12:41:46
travis: Those sort of things.

12:41:45 --> 12:42:05
Emily McCammon: Absolutely, like, we do expect that, um, tokens that are imported or defined in Contentful would be for things like spacing or for padding, and that you might have, like, small, medium, large, extra large, extra extra large for vertical spacing, or for padding, or any of that kind of token.

12:42:06 --> 12:42:08
travis: And if, like…

12:42:06 --> 12:42:19
Brandon Wimberly: So this is where, in the original setup, we'd work with our development team to identify all of those control elements, tokens as you're calling them, for each component. So that in itself would…

12:42:19 --> 12:42:27
Brandon Wimberly: put us well ahead of where we are today. I know, um, Travis and Alex, but… is that kind of what you're saying? So, if we needed to change that.

12:42:27 --> 12:42:30
Brandon Wimberly: We'd kinda go back through that process to update it.

12:42:29 --> 12:42:32
Emily McCammon: Yeah, yeah, that's exactly right.

12:42:31 --> 12:42:32
Brandon Wimberly: Okay.

12:42:40 --> 12:42:41
Emily McCammon: um…

12:42:41 --> 12:42:45
jessi kamler: Yeah, similar to Travis, I have the same questions around.

12:42:45 --> 12:42:56
jessi kamler: just, like, what we… or what the actual publisher can update in here versus what we need dev to support. And from what I've been hearing so far.

12:42:56 --> 12:43:09
jessi kamler: it does seem like we would need heavy dev involvement to set this up the way we need it to be set up, even from, like, a also previewing perspective, which I know we've talked about previously.

12:43:09 --> 12:43:14
jessi kamler: So I think Brandon, that's just the biggest thing that we would really need to…

12:43:14 --> 12:43:17
jessi kamler: Confirm with Kishore on, in terms of his team's involvement as well.

12:43:19 --> 12:43:21
Brandon Wimberly: Yeah, agree, that's a good call out.

12:43:21 --> 12:43:30
Uriel Reyes: Just a quick question for the Hallmark team. How often do you anticipate having to make those changes? What is the need or appetite for that?

12:43:30 --> 12:43:36
Brandon Wimberly: Yeah, I know from my perspective, I've given it a lot of thought over the last couple of months. I think…

12:43:36 --> 12:43:37
Brandon Wimberly: um…

12:43:37 --> 12:43:53
Brandon Wimberly: some of what's driving our higher need today is because we haven't gone through the process to get our components, you know, they're pretty outdated, we're trying to introduce some new design system elements, so we've just got some push and pull there that's happening. Um, and then we haven't created a…

12:43:53 --> 12:44:04
Brandon Wimberly: a really effective way to… to move smaller updates like this through our product teams. Um, so I think all of that's at play, but I do think if we got our components, like, reset.

12:44:04 --> 12:44:17
Brandon Wimberly: From, you know, initially, and set all of the configuration options up front that we wanted to give the team the flexibility they need. I would anticipate the need to do things like that would be…

12:44:17 --> 12:44:32
Brandon Wimberly: lower, because a lot of what we're asking the team, like, we, you know, we can't, uh, yeah, we can't control the spacing, as Travis was calling out, and it's creating an awkward, you know, mobile layout. So, like, even things like that, just, um, assuming we built it all.

12:44:32 --> 12:44:40
Brandon Wimberly: from the beginning in the right way, I think would equip us and take that number down, but that's just my perspective. Jesse, feel free to…

12:44:42 --> 12:44:44
Brandon Wimberly: have a different perspective than that.

12:44:47 --> 12:45:05
Emily McCammon: I'm also happy to, I have a diagram that gives like a very, very realistic look at what technical setup entails. And let me see if I can full screen this a little bit. But that's the approach we're aiming for is that there is technical setup up front.

12:45:05 --> 12:45:21
Emily McCammon: And it enables freedom downstream, for non-technical folks. So this this is this is pretty granular. So it gives like a lot of the steps. So discover and evaluate design system setup we do anticipate is a technical kind of setup.

12:45:21 --> 12:45:36
Emily McCammon: Content modeling, of course, like figuring out what models you need typically falls to the developer. There is SDK integration and also delivery and preview like in our CMS preview platform setup is.

12:45:36 --> 12:45:51
Emily McCammon: Really just defining your channels and destinations and saying, okay, this type of experience maps to here, that kind of thing. Personalization is, of course, optional, and then any ongoing maintenance.

12:45:51 --> 12:46:04
Emily McCammon: that's a pretty granular look. And then I think this little green block is like, hey, designers are defining, like, what you want to import, and what, you know, what components are important for these experiences, and what those tokens need to be.

12:46:07 --> 12:46:12
Brandon Wimberly: That's good. Taryn, any questions from your point of view on this view?

12:46:25 --> 12:46:26
Brandon Wimberly: Okay, here we go.

12:46:25 --> 12:46:34
Taryn Coleman (Product Mgmt): And I'm still processing all this. I just I'm gonna lean on the experts here as well to.

12:46:26 --> 12:46:27
Brandon Wimberly: Thank you.

12:46:35 --> 12:46:38
Taryn Coleman (Product Mgmt): Um, and we… I don't think we have…

12:46:38 --> 12:46:41
Taryn Coleman (Product Mgmt): So I'll definitely share that they have access.

12:46:41 --> 12:46:46
Taryn Coleman (Product Mgmt): Um, Jesse, I know you had mentioned wanting to be able to get…

12:46:47 --> 12:46:52
Taryn Coleman (Product Mgmt): Um, access to a sandbox environment, if you're still on. Are you still on?

12:46:51 --> 12:47:05
jessi kamler: Yeah, I am. And just to be clear, I don't think I personally need access, but I think the people that will be publishing in the tool, so I don't know, Travis, Alex, maybe a few on Kendra's team, I think that could be beneficial.

12:47:06 --> 12:47:13
travis: Yeah, I'd say I… we… design relies on a staging environment pretty heavily to…

12:47:13 --> 12:47:17
travis: Stage content and preview it before it is published.

12:47:18 --> 12:47:37
Emily McCammon: Yeah, and that's a capability we have in current Contentful. We have customers that have previews set up, and we also have our, you know, concept of live preview, where you're, like, editing content right next to it. So, um, within the context of that experience canvas, you can see the preview in there, and then you can also, like, click out to get.

12:47:37 --> 12:47:40
Emily McCammon: full screen window.

12:47:41 --> 12:47:43
Brandon Wimberly: Can you remind me? Yeah.

12:47:41 --> 12:47:43
Taryn Coleman (Product Mgmt): Yeah, so Ethan, I…

12:47:41 --> 12:47:42
Zachary Yankiver: Right.

12:47:44 --> 12:47:58
Taryn Coleman (Product Mgmt): Oh, sorry. Yeah, so I just put that request, Ethan, in an email to you to see if there would be any way we could… if it's even a possibility to get our teams access to something they can play around in.

12:47:44 --> 12:47:45
Brandon Wimberly: Go ahead, Daniel.

12:47:58 --> 12:48:00
Taryn Coleman (Product Mgmt): Um, so…

12:47:59 --> 12:48:01
Ethan Winger: Yeah, I think…

12:48:00 --> 12:48:02
Taryn Coleman (Product Mgmt): Sandbox type tool.

12:48:02 --> 12:48:19
Ethan Winger: Yeah, we've kind of touched on this in the past. It's certainly something we can do and make a request into product to get access to sort of the core CMS piece, the source sandbox piece. To be clear, it's not going to include this experience orchestration piece.

12:48:19 --> 12:48:40
Ethan Winger: Um, obviously, as we discussed today, as you saw on that last slide, all the registering of components, all the integration of design system, there's a big lift to get all of that, uh, up and running, so we can get you access to a sandbox, um, in the core product. I think as we've, we've talked about, it's, it's a little bit of, like, chicken and egg here, because we, we need to really understand what the requirements are for that sandbox.

12:48:40 --> 12:48:55
Ethan Winger: we need to have a plan, we need to have a timeline, we need to have, like, a process around it. Um, and then, you know, I think we've had some back and forth on what the actual full set of requirements are going to be, and a distilled list of what the requirements you're looking to achieve with that sandbox.

12:48:55 --> 12:49:07
Ethan Winger: So until we really have that in place, and we can get that submitted internally for approval, we're… we're kind of at a, you know, at a standstill, because I… I… like, we can't just give unlimited access to product, yeah.

12:49:02 --> 12:49:03
Taryn Coleman (Product Mgmt): Yeah. Okay.

12:49:04 --> 12:49:05
Taryn Coleman (Product Mgmt): That's helpful.

12:49:07 --> 12:49:13
Taryn Coleman (Product Mgmt): Right, that is very helpful to give some… for us to be able to give more parameters.

12:49:12 --> 12:49:15
Ethan Winger: Yeah. Yeah, and what we would have is…

12:49:13 --> 12:49:15
Taryn Coleman (Product Mgmt): Um, yeah, because we did have…

12:49:15 --> 12:49:30
Ethan Winger: Um, typically, like, an introduction to, like, what are you looking to accomplish? Because there's a couple different flavors and approaches of what we would spin up from a product standpoint. So we could have a session where we talk through that, work through, um, the best options and approach.

12:49:23 --> 12:49:24
Taryn Coleman (Product Mgmt): Mm-hmm.

12:49:30 --> 12:49:42
Ethan Winger: And then, um, we can come, like, Yuri and I can come with our point of view of, like, what we would think is, like, here's a few things that would make sense for the team to target. Um…

12:49:42 --> 12:49:47
Ethan Winger: So that, you know, it's a productive use of everyone's…

12:49:43 --> 12:49:44
Taryn Coleman (Product Mgmt): Yeah.

12:49:47 --> 12:49:49
Ethan Winger: Products, time, et cetera.

12:49:49 --> 12:50:01
Taryn Coleman (Product Mgmt): Right, because there's gonna be… yeah, you'll have to set it up and customize that type of environment, so that's helpful. As we are still finalizing all of our use cases, um, so, like.

12:50:01 --> 12:50:10
Taryn Coleman (Product Mgmt): We had an internal kickoff last week. Our marketing and data teams also are putting together additional use cases.

12:50:10 --> 12:50:14
Taryn Coleman (Product Mgmt): Still more to come on just the overarching.

12:50:15 --> 12:50:21
Taryn Coleman (Product Mgmt): need and, like, the collective use cases document, which I'll be sure to share out with you, Ethan.

12:50:22 --> 12:50:25
Taryn Coleman (Product Mgmt): Um, so that would then inform if we need additional…

12:50:25 --> 12:50:33
Taryn Coleman (Product Mgmt): Deep dives, as well as, like, if we wanted to request some type of customized sandbox to…

12:50:33 --> 12:50:37
Taryn Coleman (Product Mgmt): Make sure we're getting a true feel for the tool.

12:50:38 --> 12:50:39
Ethan Winger: Yep.

12:50:40 --> 12:50:57
Zachary Yankiver: I just had a question. I know we talked a lot about the upfront cost and a lot of the setup required, but I just wanted to make sure it was clear around the payoff and what flexibility you get. I know Emily covered a lot.

12:50:57 --> 12:51:13
Zachary Yankiver: I don't know if you grasped some of that or if you had questions around that, but I want to make sure we can call anything out there and make sure you fully understand the benefits as well. So if I had missed…

12:51:13 --> 12:51:18
Zachary Yankiver: If you misread that, then feel free to let me know, but it'd be great to hear.

12:51:18 --> 12:51:21
Zachary Yankiver: If you didn't fully grasp that.

12:51:23 --> 12:51:26
Brandon Wimberly: Yeah, I think it made sense.

12:51:26 --> 12:51:30
Brandon Wimberly: I think, you know, the one thing we're wrestling with is, like.

12:51:30 --> 12:51:33
Brandon Wimberly: the pendulum of…

12:51:33 --> 12:51:49
Brandon Wimberly: locked down components on one extreme that we're all sort of working to build our experiences on the other extreme, you know, the full freedom drag and drop, you know, experience that, that, you know, is out there.

12:51:49 --> 12:52:03
Brandon Wimberly: Um, and we're trying to kind of find where we land, um, and in particular, and just, like, yeah, 75% of our content developments, you know, fit this scenario, 25% fit this, and we're just trying to, like.

12:52:03 --> 12:52:05
Brandon Wimberly: I think come to a place of like, well.

12:52:05 --> 12:52:07
Brandon Wimberly: um…

12:52:07 --> 12:52:12
Brandon Wimberly: what's different, or what does Contentful bring forward that, um, today we're…

12:52:13 --> 12:52:24
Brandon Wimberly: we're missing. Um, and I think there's some… there's definitely some good things in here, as far as, like, it's integrate… it's integration with, like, the content layer, but… but also being separated. There's some… there's some…

12:52:24 --> 12:52:28
Brandon Wimberly: pieces there, but I also think we're just trying to kind of find where…

12:52:28 --> 12:52:29
Brandon Wimberly: um…

12:52:30 --> 12:52:45
Brandon Wimberly: I don't even know that we want the goal of being able to, like, build something from scratch without having to go through tech, but there are times where we get a request, we're like, well, that's a pretty big request, we're not gonna be able to put that on a, you know, product tech roadmap.

12:52:45 --> 12:52:59
Brandon Wimberly: you know, in the next 6 months, so how would we develop it? So that's kind of a use case question that comes up from time to time that we're just trying to answer. And some of that's based on, you know, looking at your capabilities, some of that's more internally. We've got to answer that question. Does that make sense?

12:53:00 --> 12:53:07
Uriel Reyes: Dan, Brandon, just out of curiosity, would you be able to give us, like, a short summary of what one of those use cases might look like?

12:53:07 --> 12:53:10
Brandon Wimberly: Uh, sure, so…

12:53:10 --> 12:53:11
Brandon Wimberly: Um…

12:53:11 --> 12:53:28
Brandon Wimberly: Well, on… on, like, the… the other… like, the far extreme, we… we've had a project come through, you know, where maybe we want to create an interactive experience, and that… that's one that's pretty easy for us to say. That's… that's a full custom page experience. We… we would need to go through product and tech for that, so we get it.

12:53:28 --> 12:53:40
Brandon Wimberly: Then we've got the others, which is, like, probably 75-80% of our initiatives where, yeah, we're using existing components with the customizations and the configuration options applied to build out these experiences.

12:53:40 --> 12:53:45
Brandon Wimberly: There, I think we're trying to kind of find where that in between is of.

12:53:45 --> 12:53:48
Brandon Wimberly: Um, maybe there's some…

12:53:48 --> 12:54:03
Brandon Wimberly: some UI, the design team wants to, you know, in Figma, kind of dream up something a little bit different from a UI standpoint, not necessarily different from a functionality standpoint, um, that would fall into a gap of where our components.

12:54:04 --> 12:54:17
Brandon Wimberly: sort of end today, right? Um, so just ensuring we understand the process of, like, okay, like, today we do work with the tech team on, like, when we need to do that on some, like, just front-end.

12:54:17 --> 12:54:25
Brandon Wimberly: kind of, like, updates, like a little bit of JavaScript, a little bit of CSA on top of it to extend a component. It's not something we want to do.

12:54:25 --> 12:54:38
Brandon Wimberly: all the time, but there might be, like, a smaller core amount of initiatives where we are wanting to do something that, again, like the original setup of our components maybe doesn't support currently. So, it's almost that.

12:54:38 --> 12:54:40
Brandon Wimberly: that in-between use case. Does that make sense?

12:54:41 --> 12:54:56
Uriel Reyes: Yeah, and one piece, Emily, I saw you raise your hand, so I'll just really quickly, I did wanna call out that one piece that you mentioned there is the front end and that's a pretty big question mark as well because in my experience, things like SFRA.

12:54:56 --> 12:55:06
Uriel Reyes: tend to be a lot more limiting than a front-end framework like Next.js that we know is being evaluated for, uh, something like the blog. So that's another factor to consider there.

12:55:06 --> 12:55:07
Brandon Wimberly: Okay.

12:55:07 --> 12:55:09
Uriel Reyes: Yeah. Emily, go ahead.

12:55:08 --> 12:55:09
Brandon Wimberly: Okay.

12:55:08 --> 12:55:23
Emily McCammon: Um, yeah, just really quick, one capability that I didn't quite emphasize in the demo is this concept of composed components. So in Contentful, if you've got, uh, some atomic or more complex building blocks imported.

12:55:23 --> 12:55:42
Emily McCammon: You can go ahead and create components here and create a composed component. And what this is, is it's like an assembly of your current atomic component. So for example, I created this like person card and I'm using my like image building block and my section building block, etc.

12:55:42 --> 12:55:49
Emily McCammon: And I can kind of add on to that and make different layers of that and make different variations of that. So that is…

12:55:49 --> 12:56:06
Emily McCammon: one way that we do offer flexibility within Contentful. Of course, like this requires, we're delivering these components in the API based on the root coded components. So it does require those root components to exist.

12:56:06 --> 12:56:09
Emily McCammon: But you can assemble them into different configurations.

12:56:08 --> 12:56:15
Brandon Wimberly: Okay, that's helpful. Would there be a scenario in the system to where you could add.

12:56:15 --> 12:56:19
Brandon Wimberly: inline CSEs in certain situations to override.

12:56:22 --> 12:56:27
Emily McCammon: I don't think we enable that if it doesn't exist on your front end.

12:56:24 --> 12:56:26
Brandon Wimberly: Okay.

12:56:26 --> 12:56:29
Brandon Wimberly: Okay, okay, great.

12:56:28 --> 12:56:32
Emily McCammon: That is a good request, though. It is an interesting request.

12:56:31 --> 12:56:46
Brandon Wimberly: Well, yeah, it's one of those things, again, we don't wanna like scale dramatically across our content, but it is something that comes up in these situations where maybe we need to push something a little bit further and maybe it's some slight CSAs the team could add versus having to go through tech.

12:56:46 --> 12:56:47
Brandon Wimberly: OK.

12:56:51 --> 12:57:10
Ethan Winger: Cool. Uh, Taryn, I know, um, we've got a bit to discuss here on the, uh, the request for another deep dive and on the sandbox piece, so I'll follow up with you over email. Um, and then if any other questions come up here on this piece, guys, just, um.

12:57:06 --> 12:57:08
Taryn Coleman (Product Mgmt): Sounds good.

12:57:10 --> 12:57:15
Ethan Winger: you know, shoot them over, and we'll get them to Emily and team, uh, ad hoc.

12:57:17 --> 12:57:19
Taryn Coleman (Product Mgmt): Thank you again for hosting this.

12:57:17 --> 12:57:18
Brandon Wimberly: Great.

12:57:18 --> 12:57:20
Brandon Wimberly: You know.

12:57:20 --> 12:57:27
Ethan Winger: Cool. Hopefully it was helpful, and yeah, again, get the gears turning. If there's any questions, just let us know, okay?

12:57:26 --> 12:57:29
Brandon Wimberly: Sounds good. Very helpful. Thank you.

12:57:29 --> 12:57:30
Ethan Winger: Of course.
