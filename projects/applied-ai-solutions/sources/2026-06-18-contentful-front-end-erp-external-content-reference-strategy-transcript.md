---
title: "Contentful as Front-End ERP: External Content & Reference Strategy"
date: 2026-06-18
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "David", "Alice", "Prashanth Veeranki", "Alex Wake", "Adam", "Manuel", "Tyler Collins"]
customers: []
topics: ["external references", "DAM", "PIM", "system of reference", "knowledge graph", "brand audit", "governance", "claims", "AI context", "front-end ERP"]
status: processed
confidence: medium
---

# Raw Transcript

separate it out where we don't own that aspect of it. And that's something that I think we were also discussing previously of do we want to use it as a and source and replicate things on our side and deliver them also from our side, make them web optimized and so on? Or do we still want to stick to like, we are the context, but delivery comes from elsewhere?

It's a good question. I don't know. I mean, I'll say the things I think are important. I'm not sure. So I would love people's thoughts. I think these are the things that feel like they are, at least certain things that feel like they're important. Number one, we should know about the use of these assets. So think about it from a, or these content in the generalized sense, including assets and other things that we should have, you know, we should, there should be, you know, Did this get used? Where did it get used?

Blah, blah, blah, blah, blah, right? So we all of the, to think about all the, it's not invisible to us in any way. Does that make sense? We can't be the case that it's coming out of band to us and we don't have any idea if it's used or not used, then I think we're clearly not where we need to be. Whether physically every bit of it passes through our system or not, Maybe we can sort of debate. It seems unlikely to be the case that for videos, for example, that we're going to suddenly turn into some kind of transcoding streaming service or something like that that's very specialized. But we certainly wouldn't need to want to know that.

So that's one thing I think we sort of shouldn't compromise on it at all. Like we are the place. Everybody looks to us for this. Ideally, they look to us with the API, but maybe that redirects somehow. I don't know. And then the second one which is maybe a little bit more subtle, but I'm talking about here. I think there's, this is where a lot of the context ends up representing. So if you want to say, so one thing you say is the system of reference, right?

So it's like saying we are the thing, we're the master layer, even if we haven't copied all the data or we have copied, I don't know, but we're certainly not the place where if you said, oh, well, we've, We've we're stopped settling this product you probably update that in your PIM. You don't really update that in Contentful, right? That's not the master place for this, right? Or whatever. If we have a new brand logo, yeah, maybe someday we'll be in a situation where that gets primarily put inside of Contentful, but a lot of people will continue to put that in their DAM.

as the place where that activity happens, right? If there's a new Whatever.

But it should all be just sort of as if it was in contentful with perhaps everything other than editing, although even editing we should think about.

But there's another part of this, and I'm going to stop mumbling here in a second, but there's another part of this. You think about why these become sort of the things within our system, but then we need to bring the context around them. So consider a situation where you have asset, like an image, So what we want to have in our product, we want to have product inside the contentful. All your products are represented.

All of your products Features are represented.

All of your images that are represented.

Right? Now, what does it mean to have context about an image?

Well, among them, it would be like this image.

shows this feature of that product.

Right? Yeah. That's the sort of information we would wanna have because then we'd say like, great, now my AI can say, oh yeah, I need an image that shows this thing, here you go. or whatever, or when I'm serving or I'm figuring out that sort of thing. So, I mean, so by having these different elements inside of these nouns, these things inside of our, inside of our system or represented in our system, then we can bring the context through the knowledge graph as they connect together.

So that's where a lot of the power is going to come by interconnecting these things. And so if we're not in that game, then we can't add that context. And in this theory that says we're the place where all agents want to do stuff, they want to have where it's all the content and there was all the context about that content. what's all the stuff I need to know to create an experience that should all be in contentful.

Again, in doesn't necessarily mean it's the master in some fundamental sense, but it is, You know all representative this make this make sense so maybe Say it back. So that's very well, but or maybe it's not even right, but you know, please beat it up I just want to put out this context. Yeah go for it.

The way I understand it is that so even if your system of record contains all of your assets and you Didn't say that deliveries coming through there the value that we add is that we know that this asset was used with this article on this website with this information with these reviews that So all of the content pieces that are there to give that asset in itself more value and context of what you can do with it.

And that's the information that you would get out of Contentful off the bat of knowing more than from like if I also look at like an LLM for example, they're just looking at this and saying, okay, this is the shampoo, but I know all of this other information that's attached to it and I know it's relevant. Yeah.

I think that's right. I would separate it into maybe two things. One of them is knowing its use. When was it used? Where was it used? Who saw it? What happened? What were the results of it? And all that kind of thing. So we should definitely be in that sense in the delivery path to the degree that we understand fully its use. The other is we want to understand its relationship to other things and what it's about and that sort of thing.

So if it's completely invisible to us, then that's probably going to be a bit of a problem, right? Because we want to be able to say things like, what is it in there? image. Is this image consistent with certain brand guidelines? So if I wanna say, look, I'm trying to present an experience in Switzerland, what is my brand guidelines say about Switzerland? And would it make sense to use this image? I'm trying to promote product Thanks.

I think that Feature A or benefit B would be the things I really want to push on. Here's an image that has that, but is it consistent with the brand I really want to present in Switzerland? we need to be able to answer those that's the context right that's the whole piece all together so then you say well we should be able to say, no, it isn't. So therefore, this isn't the right image to use for this experience for people in Switzerland or whatever.

So that's it's both that you that can happen before it was ever used anywhere, right? That sort of thing. But anyway, that's why we want to have this in our, one of the reasons we want to have this in our system is so we can be the, all questions that you could be able to decide, is this the right image to use here? We want to be able to have all the full information about that available within Contentful.

So that means how it aligns the brand, how it aligns, what's it about, what's it good use for. And then we can have in the, and then the data part of it saying, and every time we use it, It goes well, in fact, even better than that. Every time we emphasize this benefit of this feature of that product, we seem to do better based on my observational data. Therefore, when I want to present this product, I should look for images that focus on that benefit of that feature.

And that's where the data will circle back and help. Again, I'm getting a little bit down a certain alley here, but I I think that you're asking the question of do we need to do delivery? And I'm like, I don't really, the physical delivery, I don't really care about, but I do care about these things in the sense that I care about that we know its use. We know everything about its use. And we know about it such that we can put it into the larger context or knowledge graph.

which is about interconnections, I think, among these various things that we have in our system and then aspects of them like their Here's another example let me talk about. So I think there's even some work on this. Consider the notion of a claim.

Yeah, the way I... Yeah, the way I-Yeah, let me...

A claim would be something like, 60% of people who take this medicine see a significant reduction of symptoms within seven days. Or something.

No. I would need to know. I would like to have a system such that I know what are the claims that I'm making and I would know all of the different things that are making those claims. Because then I need to be able to offer features like, you know what? We've just been told by regulators that we can't make that claim anymore. So... take everything down that makes that claim. Okay, well, what is that? So that's context.

So the context would be this image. Who makes this claim? So again, we need to be able to be the one that has that sort of information. Whether that means when somebody actually gets that image, the bits flow through Contentful servers or something.

I see your point there of what you also meant on the PIM side of it. I see three pieces of information that probably live. One is where is it used and how is it used and so on. I think what you mentioned, that would come from the context of where the content is placed and that's currently what isn't contentful that you can provide. Information about the assets themselves are different metadata that you would store in some sort of DAB.

But then there's the PIMs themselves which then have further information, whether it's like allergen information for like a product or like things like you said, like those are again like a third dimension of things that come from another source.

They come from other sources and they also might be things that we We also, you know, pull out.

Like somebody writes a blog, we should be able to, we should have some AI that looks at it and says, hmm, this blog seems to be making some claims. Let's make sure that those claims are captured in some formal system so that we don't, I mean, I don't want to go down this whole claims path. But I think there's a whole bunch of these kinds of things where you're saying by having these things in our system, we represent them, that allows us to understand their use, capture data about their use, understand their performance and so on and so on, as well as or that they meet whatever guidelines are needed because we can sort of look at that or understand their inner relationships so that, again, those contextual pieces become available for thinking about what to do in the future, what to do, regulatory things, you know, boundaries around which, you know, AI and other things can operate and so on.

So I think where we started, is we want these external, We want external stuff, be it assets, products, Um, other content from other systems or whatever to be represented or to be able to represent our system that needs to be real enough that we can do with it the kinds of things we do with other stuff that's incontentful like track its use, make decisions about whether it's appropriate to be used and so on.

Whether that means we actually do the delivery or not is a question I truly don't know. I think it's a good one. Zach?

Yeah, I feel like it might be helpful to give a little additional context around what the Applied AI Solutions team is planning and has down the pipeline for what we're proposing for BRDs that will be...

Okay.

Yeah, that will help support.

It would be good to hear. I'd love to hear it.

So one BRD I'm going to be working on is like a brand audit.

some kind of piggybacking on what Alex Wake proposed last year, but more building on top of that with like, how do we capture brand for AI to leverage and how do we build that context? Another one, I believe Alex Wake is actually building out is one for like governance and compliance and regulatory industry. So I think all of these need to speak to each other and play well with each other so that we can, these capabilities to structure what that context looks like when we're pulling in DAM or PIM integrations.

Mm-hmm.

And so then that leads me to my other thought that I've been kind of mulling on a bit, which is like this reactive versus proactive version of context, which is, you know, we have everything interconnected through current integrations and we can learn from how How all these, let's say, assets get represented on the front end for our customers and what entries they all live in. And so we can start to assume certain things, whereas we also have the proactive approach where like as we are leveraging some of these integrations, do we start like...

pushing out some sort of ability to like capture, hey, you are like for the Figma integration that we're looking at in the future, We see that you want to pull in these templates that you've built in Figma. Now, do these templates, are these part of your brand? And are these going to be the brand guidelines we want to follow? Yeah. say yes, store this in your brand guideline and audit context, and it will be used for the future.

Mm-hmm.

Mm-hmm. Mm-hmm.

So you've got those kind of two paths. And I think that layers over nicely with how we will pull in assets or how we pull in context.

Right.

Brilliant.

Okay, terrific. So that all sounds awesome and I think is building on, you know, basically that sort of unless we actually have the basic concepts represented, we can't add context around them and then use the context in the ways you're describing and so on and so forth.

So if I don't know anything about... about an asset, I can't make any, I have no point of view about it, whether it's brand aligned or whatever. I mean, that's like totally, you know, it's sort of obvious. So I think somehow the ground floor here is starting with the idea that it says we should be able to represent these various things within Contentful, like products. obviously assets, which we actually have a very weak system today. That's something you got figured out a lot, Prashant.

And we should be able to do it in a way that we aren't necessarily your PIM or necessarily your DAM. We might be in some cases your PIM or your DAM, but... You know, that's certainly not something we should assume is always the case. So somehow the first step of this or one step of this is to simply represent those those systems in Contentful or those things in Contentful, then we make sure they get decorated with the right context in the various ways we're talking about. And then we can have all these sort of value adds that we have based on that.

But if we don't have the things in there at all, we don't have the product represented inside of Contentful, then how do we imagine somebody is going to decide what product to show in a certain place. It's not sort of possible, right? So we have to start. And we have this idea of external references, which feels like a good starting point, but probably isn't enough.

I think.

um, maybe I'll pause on that point, is where do we think we are in terms of, if we said tomorrow, what we really need is we really need to represent Um, PM, we need to have the products mapped in from PIMS in some very easy way that is, you know, sustainable and works so that I can work with products within Contentful in in all the ways that we might want to work with products in Contentful. Is that how far off?

That's something where I don't know, like how far off are we? Just like with Dan, like, okay, we could have this theory that says we can have the external content be as if it's native, you know, what actually has to happen to make that happen. Or are those even the same problems?

Maybe we should ask that question. Is it like... PAM integration and DAM integration, are they, am I right to think of them as more or less the same thing, more parallel things or are they very different?

I...

I think with what Prashanth put together, I think we understood a little bit more about the problems set behind where we are with assets and where we need to be with PIM.

I think of them conceptually differently.

I don't know if we've given a lot of thought into what that could look like and how we'd want to store and structure that. That's truly just via integration. And I don't think we have much of a home with that. within entries so we'd probably have to give that a little bit more thought not sure about external reference within entries so we'd probably have to give that a little bit more thought not sure about external reference Thank you.

Mm-hmm.

We have a definition for a primitive of an asset and that is what we kind of relate into what are represented in a dam and like how we connect those and the references that kind of sits together in terms of products like i think that's it's not really a a concept, right?

Product information is within content, but the product itself is not really represented in any way.

Suppose I built a product, just suppose I, I mean, there's one question is should I have a, I'm using product a little bit as an example, 'cause there can be other things besides assets and products. I think products is an easy one to think about. Let's say there's another CMS. Let's take another example. I have knowledge base. Let's just imagine, consider the possibility that we are part of a company that has a major support system. product.

that has a large knowledge base.

Now, it would be kind of handy if that knowledge base content was all in Contentful.

Because now I can answer, say, things like, okay, what is the You know, I can refer to that when thinking about my you know, what is all the content that makes certain claims? Well, you say oh actually there's some kind of over here in the knowledge base that's making that claim or whatever and Or is that useful context in thinking about generating or selecting certain other kind of content or something like that?

So we say, oh, great, let's have knowledge-based content within Contentful.

my But we're not going to master that, David. That's going to be in some knowledge. I mean, maybe someday, but initially that's all in some some knowledge-based system somewhere, and somehow mapped into Contentful so that now that if you have a more complete, go back to what we were talking about in this vision. We want to have a common content layer across everything. Okay, well, how is that exactly working? It means like you have to not store your content in the knowledge base anymore. That's a long way off.

But you could still have that knowledge base content also be in Contentful.

That's this sort of reference or whatever the system is, right? So now I can bring that knowledge base content to an agent or something who wants to know what is all content available. So anyway, that's just another example, right? Of external to contentful content that we could imagine being part of our system. Again, maybe this is getting obscure.

No, makes sense to Alice. Prashant, are you?

Yeah, I mean, I think as of today, from the way I see it, like regardless of like what it is, we are able to represent it with references and that kind of maps back to it. I think like I remember when it came to the asset side of it, like one of the fundamental questions was we did have two types of like external references that we operate with and they come with their own and one thing is like, Even though it's external, can I still search for it? Can I index on it? Can I operate on it as if it was my data, even though it's still referencing outside? And I think right now, like most of our references, the way we operate is not the case.

Okay. So that's exactly the sort of thing we should be thinking about, right?

I mean, and again, is it like, there's maybe levels of this and can you, but search is a perfect example.

If And to wrap it up.

If we can't find the content, If we have this knowledge-based content, but it's not findable, then How is an agent who's trying to understand all the different things or some policy level thing or who knows what, how is that going to possibly operate?

So same with assets. Go ahead.

To wrap my head around that example, like say we've got our binder integration to get to pulling the assets.

Ooh.

If I have not used the integration to actually identify what asset I want to apply to what or content. Do I still want to be able to index across the whole asset library that lives in Binder, even though I haven't pulled that into Contentful?

No, I don't.

I mean, I don't know. You tell me. I don't know. But I don't think... The first one is suppose I have just maybe if it's just by reference, then I don't have any, I just, it's just a, it's a URL or something and it doesn't give me any information about what's there. So that's an important question. I think there's a bunch of other ones too. Like for example, Maybe this is something we've thought about in the case of assets.

I have an asset in in a dam somewhere that I've now referenced in or pulled in whatever the language is that we use. I now have a representation of that asset somehow, something within Contentful. Okay, great. And now I can... do various things with it. Now somebody deletes that asset in the dam. What happens?

Yeah.

Yeah, so there's a question there as well. Do we get notified? Is there some kind of callback? Is there some way that we figure that out? Okay, yeah, I mean, I think that that is a good example, but I mean, I don't think today there's any, I mean, somebody correct me, but any, any sort of basic system, even in what we have for external references.

Yeah, that's the kind of thing, use cases we've been thinking about with the like binder integration and set and like...

that clearly you can't edit the thing, Well, you could have a one-off editing capability, I suppose, if you then had some sophistication in the integration that called back into it. Putting editing aside, if it's edited at the other end, maybe it doesn't matter or maybe it does matter.

Or.

If it's like no longer allowed to be used based on regulatory or brand guidelines.

Certainly if it's deleted, it feels like it matters, right? Do you? Yes. Right, right, right, right.

Something's been, it's expired or something. Yeah, exactly.

Prashant, on the asset side, do you have a point of view on what's supposed to happen if some... Something like a deletion occurs in the dam.

Yeah, I mean, on that, like, as of today, as well, like, we're very much we open like the first level of you can access your data from there, but that's about it. Like we have no real control beyond it of like, or nor do we take the responsibility of operating that way or keeping these things in sync and keeping this information in sync. And I think that was definitely a big question of, how much do we want to play that part?

As well as there's a lot of, there are a lot of, I think from what Zach said before as well, there are a lot of assets in this dam and maybe only a certain amount of them are currently relevant for us or that are being used within Contentful for that content. And like, where do we draw that line of, is our, like from the way you were pointing it out, like do we, when we connect to a dam, do we want to be aware of all of the information that comes from there?

I want to be aware of the the little bubble within which is actually relevant for content.

Yeah, I mean, presumably the stuff that's relevant. I mean, if there's stuff that's just truly not relevant, I think it would just be confusing to have it there. I think it's a question of how you define relevant, but... I don't think you want to necessarily be in-I mean, I don't know. But it seems to me that you shouldn't just sort of say, somebody wrote something somewhere once in their Google Drive, and we're supposed to be the content layer.

And therefore, that has to be somehow represented. It seems like, eh.

Yeah, because we have no real native operations on top of external referenced objects. So even in the case of the binder part of it, it's an iframe of binder that's opening and everything that's happening is within binder, actually, not even to us.

Well, that's today, but not in the future, right? Not in the future, right?

That would be the aspect that we would want to probably shift over. And basically, we look at a flow where we want to let users decide what is relevant to them, and be able to like operate on them a bit more.

Yeah, 100%. I think that totally resonates.

I mean, at the end of the day, it shouldn't just be, in one way, that's sort of the service you have, which is like, we're the place that has properly curated stuff, not just crap. Yeah.

You shouldn't just be crapping there, right? If you think about the end state where you sort of say, okay, there's some agent who is saying, hey, for some reason I want some content or assets and so on and so on, I want these kinds of things.

where do i go all you have to do is go to contentful it's got everything you need or at least everything that is relevant in the context of of experiences, of things that matter for external, for customers and so on. um And So that includes what's there and some of it also includes what's not there. If there's something which is not relevant, then don't have it there. But you should also have-and also, you want to have a context. And this is where it's OK to use it. This is where it's not OK to use it.

This is where it's effective. This is where it's not effective. This is how it relates to these other things.

If you're looking for something that is tied into certain products or shows certain benefits or is consistent with certain brand guidelines or whatever, this is the one for you, then those are all the kinds of things that we should be able to to be helpful with. but we wouldn't want to be like, oh yes, we have a bunch of crappy expired content in here. Go for it. We'll be like, well, that kind of It's not so good.

I think my other concern, maybe not so much from a PIM perspective, since Salesforce has their version of that, but what I understand they don't have a DAM is like the partnership reliability there.

Like if we're gonna say we're gonna be doing all these things, there might be some fear aroundThe... you know, us going into their space and like having to navigate that might be a little bit difficult.

Mm-hmm. Hmm. Mm-hmm. You mean like a binder type of procedure?

Yeah.

Yeah, I mean, that's always going to be the case. I wouldn't think I would think of it from the perspective of an enterprise, though.

It seems to be sort of like, what do you want? I want to be able to have my experiences draw from the widest set of things that I want, and I use this particular dam, so please integrate with it.

Yeah.

Um, or whatever. And Yeah, I mean, believe me, Binder is going to want to work with us more than ever after the Salesforce deal comes through. It'd be like, yeah, let's do some of that.

Yeah.

They were already doing that before this.

You know, you can use a dam.

laughsYeah.

Yeah.

Really, you could. Believe me. I'm seeing a dam in your future.

So, that's not my worry. Yeah, I mean, SAP, yes, maybe a little different.

I'm hopeful there as well. But yeah, oh man, those guys are going to be like Really?

-

Prashant, when you find out that you're the assets guy, There's going to be a lot.

your mailbox will start to get... Anyway, Alice, I want to hear from you. You've been thinking about these reference things. Of course, you're handling, I don't know, 50% of everything we're doing in Contentful at the moment. So I'm a busy person, but where is your head in all this? Make sense, crazy, weird, like the issues or your own sort of thoughts or perspectives?

Yeah, I mean, it makes sense to me. Truthfully, really trying to position referencing as a platform capability that unlocks pretty much everything that we're talking about. The system of reference, that doesn't work without solid referencing. And the idea that we could approach more agnostic integration patterns by making referencing essentially created equal, right? An external reference should ideally give me the same output that I would get from the same space reference, which is what not what I get right now, right?

I can't properly If you anything with an extended external reference right now, and then if it was in the same space, I could write. And I think that's just a complete blocker to this orchestration idea that we're going towards. As I connect more things, right, I have more things connected to Contentful. I need to be able to see those references as creating equal rather than having to directly import those into, say, the space that I'm working in, or maybe a cross space.

I think as we go along references, you know, the capabilities of each degrades a little bit more as you get out of your space and it should not be that way, right? Especially if we're thinking about automation orchestration as the future.

Okay, brilliant. So that sounds great. And I think you're so obviously on top of what works and doesn't and how we make it better and so on. So terrific.

All reminds me.

I'll throw out maybe just something for thinking about which is, I'm not sure there's any technical difference here necessarily, but I think as a conceptual question, do we want to...

to look at this stuff as referencing in the way we've had before or as external content.

or some flavor or content that is sort of mastered elsewhere or something.

And I mean, maybe that is the same thing as referencing. I don't entirely know, but... There's a certain like maybe just back on the asset side of things. I mean, the idea of this is supposed to be, Tell me if I got the wrong persona. You sort of don't need to ever think about the difference between an asset within Contentful and an asset that's in Binder, except if you go to edit it or something like that, where you're like, you know, I can't delete this thing because it's not mastered here.

But in terms of the use of it and the way it shows up and operates and everything should be just the same.

And so then I don't know if we think about that then as a reference, although I suppose on some level technically it is, or you just say this is an asset that is master of the works, but it's also here or something like that.

So anyway, I don't know if there's any difference in what I'm getting at there, but... I just maybe we use the term and concept of referencing and I even talk about system of reference and all that.

So, you know, there you go. But maybe we should just challenge ourselves on that and make sure that we're that's the mental model we want to have versus maybe an alternative like an external entity or a something else. I don't know the right answer, but worth thinking about at least.

No, I mean, I think that's an interesting concept. I think, truthfully, external content referencing, that shouldn't mean anything to the user, right? Right, exactly. That unifying experience, it means something to us. But like, yeah, referencing is a platform capability, but ultimately the user experience being something where it's seamless to the point where you can't really tell where Contentful ends and something else begins, right?

Okay, got it.

Okay, yeah, brilliant, brilliant, brilliant. I think that's right.

Whatever the technical point is to make these things possible and then however it is presented in hopefully a seamless way.

Yeah, I think that makes a lot of sense. Uh... Right. And it is always a reference of some flavor because of the fact that we're not we're not actually mastering that content.

Therefore it's, you know, It's mastered somewhere else.

Okay, yeah.

At one point I got a big lecture from Alex B about how we shouldn't think of references, we should think of external entities.

He seemed very persuasive at the time. So I will... I'll pass that one on.

This is cool. This is exciting. I do think there's going to be, you know, how does this relate to our integration strategy? Right now, we tend to think of these things as apps, which is, I think, pretty cool, right? Which is a nice way to do it. So you're like saying, great, there's an app. that does this, that is the connective tissue? I don't know if we can beat that up. Is that the right thing? Is that how we go?

Are there things we need within our app framework to support this? For example, do we need to be able to have callbacks?

Yeah.

Which I don't think we have today. This was a thread I had with somebody recently about, you know, Well, yeah, I mean, I think that's a great question.

Yeah, it's not two-way at the moment, at least with some of our dams.

But yeah, definitely have to expand our existing apps. And then also, like... It's very clear with our integration partners that own their app that like, it is owned by them when you look at the user experience in Contentful. And so like, do we need to rethink that too with our existing DAM integrations where it's like, Spend the ownership on us as opposed to them once they land into contentful because right now they.

It's pretty clearly laid out, I think, in our damn approach, unless there's been some change, which is you shouldn't know that this is from Binder or wherever. Right. Is that right, Prashant?

Well, maybe, but it depends on if we put the framework in.

I mean, here's how it works. Like this is how a VAM integration works and you just do this, this, this, and we don't necessarily give you the...

I don't know. Remind me how that actually works in your proposal, Prashant. You don't see Binder or whoever.

So at least in the PRD, you still do in terms of the... Uhhhh... What is this? You get a picker that is from Binder where you can search for your content. However, it's kind of blended in together with Contentful's assets as well. As of today, it's very much separated out that you have to have like a content type that's either Binder or a content type that's an asset. And then based on the decision you make way down that tree, then when you're managing your content, you can decide whether you're going to get it from Binder or from Contentful.

They have an asset, and in this asset, you get a picker. In this picker, you can see all of your assets within Contentful, but then you'd have a tab to switch to, like, these are the assets from Binder, and then you would search within there. But there as well, I think we have this aspect of we are still limited by the point that we can't search on those references just yet. That's why we're switching into a tab rather than being able to search across Contentful assets and Binder assets together.

You Yeah, there.

I think this is the kind of thing we just need to solve for.

I get the first part of that where you're like, look, I have a binder integration, and at some point I need to actually create those connections to binders. So yes, there's a piece of this where you see everything in binder and it's binder specific because otherwise, how do you specify those things you want and so on and so forth. But once you've done that, that's sort of a one-time activity or a heavy admin.

Once you're actually in there using this thing, you don't have any idea that it's different.

Ciao. Except maybe when you go to delete it or something and you're not allowed to do that. Yeah.

Right.

There was the concept as well as like enabling their digital asset transformation tooling within the app too. And so like that, then like, if there's no distinguishable, uh, understanding for the end user of like, which one is a binder asset versus which one is just like natively and contentful, then like they get confused as to like which one they can actually use.

So that's a really, that is another really interesting one is like, can you do transformations?

Of course, in the case of assets, it's important to do that. I don't know in the case of generally other things how often that would be the case that you actually make changes to it. No, no.

Yeah, I think there, at least in the PRD that we had as well, our first step was at least unifying that aspect of you don't need to decide way before whether it's going to be a binder asset or a contentful asset, or create separate fields for these. We did have some discussions about these native external references versus custom external references. If I'm not wrong, I think those are the two types that were there, but we paused on at least the scope there, because as it is, I think fundamentally our asset model needs revamp before we go into any of these other steps.

So that's why we left that there as that was our first decision of cleaning up that kind of user experience and then revisiting the reference part afterwards.

Well, it's true. I mean, if you sort of said, hey, I want to have external assets be just like internal assets, but my internal assets are really stupid. Then you're like, well, I haven't really moved the ball that far down the field.

So we want to make that, you know, obviously there's a whole piece here about cleaning up the way we do assets, you know, kind of natively, so to speak, you know, within our own system. and connect these things together. 100%, we absolutely need to do that. There's a whole... That's a crucial part of this, but of course then the external part layers in there, which I guess maybe we're mostly looking at here. Yeah.

Fidan, where is your head in all this? You've been looking at some of these things for a while and thinking about stuff.

What is your reaction?

Well, we'll need to review definitely the new vision, including your comments to what we have created for the PRD. Because, yeah, as we were discussing, I also checked and refreshed myself on what I did for the PRD. And indeed, we will have this split between uploading binder asset or contentful assets. But what we already had is to introduce and We didn't discuss it, I guess. We didn't discuss the possibility The opportunity for that PRD was to create asset types as separate? Is it still in the picture?

Do we still want it or...

I would ask you why not. Yeah, I mean, I think that's a, to me, that's a thing that's just about how we model things.

And it seems reasonable to me that we should have the distinction between a logo type and a, you know, whatever, a... Yeah. Yeah, whatever, a cartoon or this. I don't know what those would be, but yes, you'd probably... you'd probably want to be able to do that. But then I think it's like almost separate thing, right? So that's sort of the, what is that? How do we model assets in our system? And the question is, where do these assets come from?

Yeah. Sort of the two pieces. So yeah, 100%. Just to be clear, I understand that you have to have something specific to Binder if you have to select which of the things in Binder should be represented in Contentful. There's sort of no, obviously you have to get it. But of course, once you've done that, the question is, is it seamless?

Mm-hmm.

And I think on that one, just to sort of throw this back, this question about search is a really, really good one. And I think there's this question of how do you, How do you do that? I mean, if you think about product content, if we have a product description, and I'm going to come back to this in a second, but just to where we're explicit on this, if what we have is one of our, if I have a product entity that is, you know, either out of the box or somebody just builds one within Contentful and say, great, here's my info from my PIM and I want to populate that. Maybe there's some additional context that we bring in, whatever.

But one of those would be like the official product description. Yeah, this is something that we may... You've been team searching.

Yeah, this is something that might connect to the work that Team Discoverability and Search are working on. I remember a while back they had some projects about semantic search. I don't remember if it's still something ongoing, but this is definitely an opportunity for us.

Yeah, definitely an opportunity. The question is, do they might as well, I don't have access to this, it's somewhere else. Back to your early comment, Prashant, are we actually hosting that asset in Some form, is it a cash?

Do we cash it sort of if we're putting it into a, you know, Yeah, whatever.

I don't know. It's a little bit of a technical level.

I don't really care, but I do care that we can search for it, I think.

I think the delivery concerns for me there came a lot from, I think, what Zach brought up of, like, do I want to be able to do certain transformations on it? Am I just saying, okay, now I have the asset and then all of these other operations that happen, like, you could have let that happen through Contentful. I think, interestingly enough, there are use cases where this is happening with Binder as well, because I think the price tiers are a bit different.

You get web transformation delivery through Contentful at a much lower price point than you would through Binder with the digital asset transformation. So people manually download things from Binder and upload them as native first-party assets because they want to use delivery, for example. That exists as well.

Really? Our delivery is cheaper? I didn't know that. I thought we were really expensive. How funny.

I mean, we have an asset bandwidth and such, but it comes out of the box and then you have to see what's there. Best example is Contentful. ourselves, we don't have the digital asset transformation with Binder, even though we use Binder as a as a dam. So the marketing team like physically uploads the assets that they want to put on the websites into our content for asset management so that they can use the web up to a delivery.

So And at first I thought it was like a product gap, but it's just a pricing gap.

Well, Hey, you know what? Exploit it, whatever. I don't know. I think that is a very specific issue. That is a very specific issue. Obviously, assets are of complexity.

Like I said, I think as we get into video, it's like a very its own world and we have to think about how to do there.

On the other hand, I mean, at the very least, we would need to know, we want to know things like, Is this video... first of all, who used it? Who saw it? Did it happen? Whatever. We have to figure out some of those ways and also, is this video appropriate?

Can I use it? in a certain geography no, that's not, that's not going to work in certain country or whatever, you know, that sort of thing. Because we're the one, you know, we're supposed to be there to assemble these experiences that certainly could include a video. So how does that work for us somehow?

Do we what the actual mechanical delivery of video feels like it's it's a specialized thing that But I don't know, maybe. Who knows? Okay, I sort of cut you off there a little bit. Was there other thoughts that you had that apologies that I sort of...

sort of took us in another place. No, no, all good. Although what I found interesting is what Alice is working on. Do we consider it as a reference or something else? Because the way we mapped it for the PRD was still about referencing assets just the way we reference content or fragments or any other entities. So it will be interesting to have this new input development on from Alice. Yeah.

Yeah, well, it sounds like we want to think about this in multiple levels.

There's a mechanics of how this actually works, and then there's the experience of how it works, maybe, which, as you point out, Alice, don't sort of have to be exactly the same.

At the end of the day, you are referencing something from another system.

I mean, that's sort of the point here. Or maybe... you know, maybe you're even if you're making a copy of it, you're still keeping a reference, right? So whatever, it's got to be true.

Again, how you experience that once it's there, it's not. altogether obvious. Cool. Cool. Alice, any other thoughts from you on all of this?

It sounds like you've been thinking about this a bit and nothing really too surprising, but let's see what else you got there.

No, this is things that I kind of had thought about somewhat shallowly when thinking about, like, right, is this a platform capability that we should be focusing on, but just based on the conversations that we've had, like everything everyone has mentioned has eventually come back to down to, I want to use a native external reference array. Like, I want the same kind of functionality, I would expect that was something in the same space, right?

And I think to the earlier point, the user should have a seamless experience, like no matter where that's coming from. And I think that really does boil down to our references do they have the capabilities that they need to have for that to happen? I think the answer right now is no, right? And it's worth investing the time to make efforts to make references more equally created so that things like assets, a PIM, or just even agnostic integration patterns are something that's actually within scope in the near future versus having to essentially revisit references every single time for every single one of those kind of objectives, right?

Yeah, that makes sense. And so you're sort of like, let's solve this once and for all kind of thing.

Yeah, that sounds good. If we, let's suppose we go to just to, just to kind of push on in one way, let's suppose we go down that path and let's just, for example, use.

the example of asset for now.

I want to have a situation where I say I have two asset entries.

whatever asset type it is, whatever, I don't know, whatever. So we have two things. One of them is sort of mastered inside of Contentful.

and the other is mastered inside of Binder.

Let's just say.

you And then in the case of the thing mastered inside of Binder, it's a reference, or there is a reference, or a reference there somewhere.

And in the case of contentful, it isn't a reference. It's just there. Is that a difference? Is that a problem? Does that matter? The fact that one is a reference, does that even show up for us? Do I have to think in terms of references? Or is it that the whole thing has to be references and it doesn't matter whether it's an external reference or an internal reference? Or is it, no, this isn't a reference at all, this is an actual field. In this one, it's referring to something.

Um, Is that a problem or not a problem?

Well, I would be interested what the other two have to say, but from my point of view, I consider that to be a problem because the external reference, I can't necessarily preview that within Contentful, whereas the internal reference, I would be able to preview that, right? So that immediately is two things that are not created equal because of the different kind of references.

Right, okay, so that we're going to fix is the point. That's one of the things we want to fix, yeah.

And then even the idea of like, yeah, those... Does that matter to the user that it's two separate kind of references? Those right now would be two separate fields within Contentful, and I don't think that matters.

That can't be right.

Right?

Could we use the vision to have one where it's a reference and one where it's actually stored locally?

There's no reference at all. So I have a field called I don't know, expiration date.

on my asset. Objective. And if the image is natively and contentful, I just type it in. That's it. And if the image is in, in, in, that may be a piece of metadata on that thing, which is now referenced.

I can't edit that.

at that point, like it might be I can edit the other one, maybe with some permission or something. So there's a difference there.

But Suppose I didn't have permissions to edit anyway. Is there a difference here? Would I have to create two fields? One field for the one that's for the native one because it's not a reference and the other that it is a reference and therefore it's a different field? That would be weird.

Yeah, that would be weird. And truthfully, I think, right, if you can't access anything, my personal opinion in an ideal world, like that would be the same field for both. And it would just be read only, right? And I would be able to take the metadata from that external reference and surface, you know, that expiration date in the same way that it would be surfaced on an internal asset because I wouldn't want to have to dig around for that as a user, right?

Like internal asset, I can easily see that field and for an external one, I might not, I might have to go into the other one. And that also begs the question, why even know to go into the external system to look, right? So like, I mean, I think ideally, like those references, or whatever we want to really like call that, maybe they're two assets, right? Like those things would be created equal in terms of being able to see essentially critical information like that within the same spot of the user experience for both. Yeah.

Okay. Yes, I think that's right. So that's, in a way, this is why I think I get slightly, why I react a little bit when we talk about this as unifying all kinds of references. 100% we need to unify all kinds of references. It seems like we may even go even further and unify a reference and a reference.

just a straight up field in some cases, whether the value of that field is just there or the value of that field is through a reference, does it even, who cares? Like it's just, it's pulling from somewhere. I mean, yes, we care in some scenarios, but so that would be where we maybe go even further here and say that there is that sort of uniformity, at least vision wise.

I don't know, does that scenario sort of, you know where I'm getting at that thing? So that I want to be, yes, we want to unify all types of references, but if I just have a simple asset object, I'm not referencing all these different fields, I just have the different fields.

Yeah, one other.

uh So anyway.

something. This is good. We're going down and up and down and up in terms of detail, but go ahead.

Thank you. AndOne other gap in that scenario I can imagine too is just the cross space references, right? So if you, I'm assuming, If you have the one asset that is not in Binder that lives in a space or in an organization and then you want to like Then you have another asset that lives in Binder. The one that lives in Binder, you can reference across those multiple spaces easily through the integration where I would assume the cross-space reference doesn't exist today.

That sounds broken.

Yes.

So more to work on.

Okay. So, yeah. All right.

This way.

I think we've concluded that Alice is going to solve all our problems. Don't let it get bad. It's all become clear.

It's very straightforward.

Well, actually, you solved 80% of our problems. Zach solves the other 20%. And then roll the rest of us. We have a holiday. All good. The Listen, this is, I mean, this is, I think this is great. And we have a lot of thinking. Clearly we've gone quite deep on the asset side. We've been thinking about these references and how that all sort of plays together. We've been looking at the, again, the experience particularly on the asset side, which we can probably learn from for other kinds of things we're doing.

We know some things we can do with our integration approach and where there's some limitations to that that we may need to work on. So we've been thinking a lot of these things. This is not something that we're all just going to be like, oh, okay, great. We got it now and it's all completely done and everything's here for it. This is a journey. We kind of want to go down. We're on this journey already. We've been doing it. We built this external references construct.

So that's a step. We've been... We've been obviously doing a lot of thinking on the asset side in particular. We're sort of going this path, but they just want us to go to a path in some kind of coherent way that sort of pulls these different pieces together, is motivated in different things. It's not that we're all going to get to the full end state within necessarily one step. Each step down this path is relevant.

I just want us to make sure that we're number 1, thinking in terms of this direction, we want to be able to be the place that unifies all of the content in the general sense.

Maybe I'll quote Paulo on this. He's like, "We should think of ourselves as the Front-end ERP.

Just like absolutely everything about your backend system should be represented in your ERP. all your suppliers, all your inventories, all your back, you know, all of your bills and materials, all these things are there in your ERP.

So you can answer any kind of question if, about that whole system, right?

And so that's where it's represented. If there's another system, it has to sort of be mapped into your ERP because that's where all these questions have to be answered.

Everything that's relevant to a consumer experience, should be represented if not necessarily mastered inside of Contentful.

And then we want to be the context across that and do all these kind of things.

So this is the direction sort of that we would love to take here.

with sort of incremental steps as we go down and we need to do it in a way that's sort of coherent across the different, you know, what we're doing around integrations, what we're doing around the core platform entities, what we're doing around very specific but important use cases like assets. Cool. More discussions to be had here. This has been It's a great way to kick off my day. So thanks, everybody. Appreciate it. Getting early for you, Zach, and towards the afternoon for the rest of you. Thank you. And we'll talk more about this. Good session. Thanks all.
