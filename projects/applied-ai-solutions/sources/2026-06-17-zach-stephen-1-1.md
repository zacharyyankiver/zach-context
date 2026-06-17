---
title: "Zach / Stephen 1:1"
date: 2026-06-17
source_type: meeting_transcript
projects: ["Applied AI Solutions"]
people: ["Zachary Yankiver", "Stephen Gormley", "Carl", "Ben", "Michelle", "Prashanth", "Tyler"]
customers: ["Canva", "Microsoft"]
topics: ["Design System Import", "Agents API", "ExO", "Figma Integration", "Google Docs Importer", "Connected Agents", "Agent Observability", "Agent Evals"]
status: processed
confidence: medium
---

# Zach / Stephen 1:1

## Source

- Original file: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Zach - Stephen 1-1 6.17`

## Raw Transcript

11:01:28 --> 11:01:30
Stephen Gormley: Um…

11:01:30 --> 11:01:32
Stephen Gormley: Fresh from…

11:01:32 --> 11:01:35
Stephen Gormley: Setting cars on fire and.

11:01:35 --> 11:01:38
Stephen Gormley: Rioting in New York. How are you, man?

11:01:35 --> 11:01:36
Zachary Yankiver: Good.

11:01:38 --> 11:01:40
Zachary Yankiver: I wish I was there.

11:01:41 --> 11:01:44
Stephen Gormley: Did you, uh, I assume you watched it and stuff, did you?

11:01:44 --> 11:01:47
Zachary Yankiver: Oh, yeah, we, uh, set up…

11:01:47 --> 11:01:52
Zachary Yankiver: For that Game 5 at, like, my local watering hole, and uh…

11:01:51 --> 11:01:52
Stephen Gormley: Nice.

11:01:52 --> 11:01:57
Zachary Yankiver: Few other Knicks fans were there, we were all jumping for…

11:01:57 --> 11:02:05
Zachary Yankiver: joy together, but they were kind of douchey. There was, like, other people there that were just, like, talking to me, and they were like.

11:02:05 --> 11:02:16
Zachary Yankiver: we're only rooting against the Knicks because of those people over there. And, like, there were some Spurs fans talking shit, um, but it was fun.

11:02:10 --> 11:02:11
Stephen Gormley: Good.

11:02:11 --> 11:02:13
Stephen Gormley: the…

11:02:16 --> 11:02:18
Stephen Gormley: Nice.

11:02:17 --> 11:02:28
Zachary Yankiver: And, like, after it all happened, I, like, look over to my wife, and I'm like, what do I care about now? I don't know.

11:02:27 --> 11:02:29
Stephen Gormley: Life.

11:02:28 --> 11:02:30
Zachary Yankiver: Yeah.

11:02:29 --> 11:02:32
Stephen Gormley: Completed.

11:02:31 --> 11:02:43
Zachary Yankiver: Yeah, yeah, well, we just finished booking our trip. I'm bringing the fam out with me to Berlin for the ProdDev Summit, and uh… we're gonna go to Lisbon for a week before that.

11:02:43 --> 11:02:45
Stephen Gormley: Wrong. Yes.

11:02:43 --> 11:02:44
Zachary Yankiver: It's going to be.

11:02:45 --> 11:02:49
Zachary Yankiver: It's gonna be hot as balls, but it'll be worth it.

11:02:48 --> 11:02:56
Stephen Gormley: Um, Lisbon's actually okay, but Portugal is… because it's on the Atlantic coast, it gets a breeze, so while it is hot, like, it's not…

11:02:57 --> 11:03:05
Stephen Gormley: Like, you go to, like, parts of Spain can just feel like… you know what I mean? So yeah, Portugal's nice. Need to get yourself…

11:03:02 --> 11:03:03
Zachary Yankiver: Okay.

11:03:05 --> 11:03:07
Stephen Gormley: So what are they called?

11:03:07 --> 11:03:10
Zachary Yankiver: Those little custard things, the…

11:03:09 --> 11:03:11
Stephen Gormley: Oh, man, yeah.

11:03:10 --> 11:03:16
Zachary Yankiver: Yeah, yeah. I'm gonna eat so many sardines, too. I'm gonna become a sardine.

11:03:17 --> 11:03:20
Stephen Gormley: Pastel de Nata. Oh, my God.

11:03:18 --> 11:03:25
Zachary Yankiver: Yeah, and I get to practice my Portuguese too, which will be nice.

11:03:21 --> 11:03:22
Stephen Gormley: Yep.

11:03:25 --> 11:03:27
Stephen Gormley: I don't know.

11:03:25 --> 11:03:28
Zachary Yankiver: Because of it.

11:03:27 --> 11:03:28
Stephen Gormley: Okay, very cool.

11:03:28 --> 11:03:43
Zachary Yankiver: My wife is Brazilian, but, like, her mom's side of the family is from Lisbon, and she's got family… some family out there that we're gonna see, and we're gonna, like… one of her, like, family friends owns a B&B that we're gonna stay at for a couple days, so…

11:03:33 --> 11:03:35
Stephen Gormley: Cool.

11:03:43 --> 11:03:46
Stephen Gormley: That is class, man.

11:03:46 --> 11:03:49
Zachary Yankiver: Yeah, I'll be nice and fresh.

11:03:46 --> 11:03:48
Stephen Gormley: Very nice.

11:03:49 --> 11:03:56
Zachary Yankiver: And, like, not extremely, uh, jet-lagged for the ProdDev Summit, so that will be nice. Like, I'll have a week to, like…

11:03:56 --> 11:03:57
Stephen Gormley: Hmm.

11:03:56 --> 11:04:07
Zachary Yankiver: settle in to be refreshed and, like, come in ready to work, which will be good, because usually I get there and my brain is at, like, 60% capacity.

11:04:07 --> 11:04:11
Zachary Yankiver: And I'm there for 3 days, and then I'm out.

11:04:12 --> 11:04:13
Stephen Gormley: You know.

11:04:13 --> 11:04:27
Zachary Yankiver: But uh… but getting the flight booking was just, like… it's been a stressful week figuring that out, because I, like, had to book their flights separately from mine, because I had to do it through our thing, and then…

11:04:13 --> 11:04:14
Stephen Gormley: That's true.

11:04:15 --> 11:04:16
Stephen Gormley: I don't know.

11:04:27 --> 11:04:38
Zachary Yankiver: when I booked their flights this morning, mine was, like, still pending approval, and then it got approved, and then it said there was no availability on the flight, and I was like, what do you mean? I know, because I booked them.

11:04:38 --> 11:04:53
Zachary Yankiver: uh, two aisle seats, and I was saving the one in the middle for myself, because nobody's gonna book a middle seat. I was like, there's no way, and it all worked out. Um, I had to, like, speak to support, but it all worked out, and I bugged Carl, which.

11:04:38 --> 11:04:40
Stephen Gormley: Yeah.

11:04:53 --> 11:04:57
Zachary Yankiver: Like, this is the last thing I want to bug Carl about.

11:04:56 --> 11:05:01
Stephen Gormley: Yeah, yeah. And how did you, what's the story then with them?

11:04:58 --> 11:04:59
Zachary Yankiver: Okay.

11:05:01 --> 11:05:12
Stephen Gormley: say, when you're staying in Berlin, are you just kind of… did you book that for yourself, and then said to the hotel, look, I want to bump this to include extra things, or did you just book the…

11:05:12 --> 11:05:16
Stephen Gormley: The three beds, because, like, it's all the same, I guess.

11:05:14 --> 11:05:21
Zachary Yankiver: So, we have… we have options to, like, filter by, like, alternative accommodations.

11:05:20 --> 11:05:22
Stephen Gormley: Mmm.

11:05:21 --> 11:05:31
Zachary Yankiver: So, like, it's hotels and then alternative accommodations, which are more, like, Airbnb-style places, and so I found a two-bedroom that was, like.

11:05:27 --> 11:05:28
Stephen Gormley: And yeah.

11:05:28 --> 11:05:30
Stephen Gormley: Cool.

11:05:31 --> 11:05:41
Zachary Yankiver: $200 above budget, but it was within budget when I, like, found it, and then, like, in the past 3 days, they bumped up the price. Um…

11:05:40 --> 11:05:43
Stephen Gormley: Yeah, yeah, nice.

11:05:41 --> 11:05:52
Zachary Yankiver: But it still got approved, and it's not, like… my overall trip cost still stays within budget, because my flight to Lisbon is, like, half the price of what it would have been to Berlin.

11:05:52 --> 11:05:55
Stephen Gormley: Nice. Cool.

11:05:53 --> 11:05:56
Zachary Yankiver: No. Yeah, so…

11:05:55 --> 11:05:57
Stephen Gormley: Thanks, Bill. That'd be lovely.

11:05:56 --> 11:06:07
Zachary Yankiver: Yeah, it'll… it'll be good. We got, like, a nice little flat with… two-bedroom flat that, uh, looks really clean and accommodating, so we'll figure that out.

11:06:07 --> 11:06:09
Stephen Gormley: Nice. Nice, nice, nice.

11:06:09 --> 11:06:12
Zachary Yankiver: Yeah, yeah, um…

11:06:12 --> 11:06:15
Zachary Yankiver: Is Ireland even in the World Cup this year?

11:06:14 --> 11:06:16
Stephen Gormley: Oh, no, man.

11:06:16 --> 11:06:18
Stephen Gormley: No.

11:06:18 --> 11:06:22
Stephen Gormley: It's like it's the World Cup's an interesting one. Right? Because, like.

11:06:22 --> 11:06:25
Stephen Gormley: The guys who run it are, like.

11:06:25 --> 11:06:34
Stephen Gormley: Corrupt. Corrupt as fuck. So, that is one thing, but there is another thing of, like, should the World Cup be…

11:06:26 --> 11:06:29
Zachary Yankiver: Corrupt. Yeah. Yeah.

11:06:34 --> 11:06:39
Stephen Gormley: the best teams in the world playing against each other, or should the World Cup be…

11:06:39 --> 11:06:40
Stephen Gormley: you know…

11:06:40 --> 11:06:44
Stephen Gormley: a diverse set of lots of data.

11:06:42 --> 11:06:47
Zachary Yankiver: By the region, yeah. Yeah, because it would just be the European Cup if…

11:06:44 --> 11:06:45
Stephen Gormley: Yeah, yeah.

11:06:47 --> 11:06:52
Zachary Yankiver: And, like, with some South American teams, if it was just…

11:06:52 --> 11:06:54
Zachary Yankiver: The best teams, like…

11:06:53 --> 11:07:07
Stephen Gormley: Yeah, yeah, so I think there's… there's a probably a better… there's probably a better balance to be had, but yeah, I'm kind of… I'm okay with it, but it just makes it really hard for Ireland to qualify. Like, you look at… like, who are we talking about? Like, the…

11:07:07 --> 11:07:13
Stephen Gormley: the… the shortest odds in the… like, so the two favorites are Europeans, Spain and France.

11:07:12 --> 11:07:16
Zachary Yankiver: Yeah, Spain, France, England…

11:07:16 --> 11:07:17
Zachary Yankiver: Oh.

11:07:16 --> 11:07:27
Stephen Gormley: we could be close. Portugal are decent, Netherlands are decent, Germany are decent, you know what I mean? Like, it's just, like… yeah, and they're… they're not just, like, they… they're, like.

11:07:18 --> 11:07:20
Zachary Yankiver: Portugal.

11:07:20 --> 11:07:21
Zachary Yankiver: Yeah.

11:07:27 --> 11:07:35
Stephen Gormley: big sides as well, right? So they pretty much qualify for every tournament, you know what I mean? So straight away, you're, like, down to…

11:07:35 --> 11:07:40
Stephen Gormley: You know, however many slots and things like that, you know. So yeah, look, it is.

11:07:40 --> 11:07:43
Stephen Gormley: I like that the way they do the women's is kind of cool where.

11:07:43 --> 11:07:50
Stephen Gormley: the women's qualification, they kind of qualify in your region, right? So, Europe or whatever, but then the playoffs are global.

11:07:50 --> 11:07:52
Zachary Yankiver: Mmm.

11:07:52 --> 11:07:56
Stephen Gormley: So I'd say they should probably do something like that, and maybe…

11:07:56 --> 11:07:59
Stephen Gormley: seed it in a way where…

11:07:59 --> 11:08:05
Stephen Gormley: you know, it's not just, like you said, like, okay, we have the World Playoffs, but the European teams win them all the time.

11:08:05 --> 11:08:12
Stephen Gormley: There's… but there's probably a better way of, like, allowing maybe a few more European teams into it, I don't know.

11:08:12 --> 11:08:15
Zachary Yankiver: Yeah. Is Ireland?

11:08:12 --> 11:08:16
Stephen Gormley: But that is great. Go on.

11:08:15 --> 11:08:21
Zachary Yankiver: Is Ireland's team any good, though? Like, I'm assuming they're better than some of these other teams that qualified, for sure.

11:08:18 --> 11:08:19
Stephen Gormley: Okay.

11:08:20 --> 11:08:29
Stephen Gormley: We'd be there or thereabouts. So we used to be really good, like in the 90s and uh you know, we had a couple of generational good teams, but like.

11:08:29 --> 11:08:40
Stephen Gormley: our, again, our, our organization was run by, like, a fella called John Delaney, who was a joke, like, just a mad corrupt weirdo, and, um…

11:08:40 --> 11:08:51
Stephen Gormley: so what you… what happens with Irish people, like, let's say when I was a kid or whatever, um, English teams would come over with scouts, and they would say, you know, you're good, come over and play for…

11:08:51 --> 11:08:55
Stephen Gormley: you know, whoever. And so we didn't really develop.

11:08:51 --> 11:08:52
Zachary Yankiver: Mm-hmm.

11:08:55 --> 11:08:56
Stephen Gormley: Like a loved one.

11:08:55 --> 11:09:00
Zachary Yankiver: I feel like that's how it is globally, though, like, all these players…

11:09:00 --> 11:09:04
Zachary Yankiver: People are not from these countries originally, like, just, like, the top countries, like…

11:09:04 --> 11:09:11
Zachary Yankiver: pick them out at a young age, and then they live there, and then they become citizens, and then they're just represented.

11:09:09 --> 11:09:28
Stephen Gormley: Yeah, what I mean in terms of like football development, right? So like Irish kids always went to England to play professional football. We didn't have like local professional teams, so I would have gone over for a little bit, a few friends. But what has happened now recently is because the Premier League is such a global league.

11:09:16 --> 11:09:17
Zachary Yankiver: Mm-hmm.

11:09:28 --> 11:09:41
Stephen Gormley: they're hoovering up young kids from all over the world, whereas before, they would just bring Irish kids over because they were close, you know? So now we don't get as many players making it professionally over there, so we've had to…

11:09:39 --> 11:09:41
Zachary Yankiver: Uh…

11:09:41 --> 11:09:47
Stephen Gormley: Yeah, we've had to try and build our talent pipeline like kind of locally in Ireland. So yeah.

11:09:46 --> 11:09:49
Zachary Yankiver: At least you still got rugby, right?

11:09:49 --> 11:09:51
Stephen Gormley: Yeah, yeah, we're not bad at that.

11:09:51 --> 11:09:53
Stephen Gormley: Like a minority sport, but we're good to know.

11:09:54 --> 11:09:56
Stephen Gormley: And, um…

11:09:56 --> 11:10:01
Stephen Gormley: Yeah, so no, apart from that, I'll go to the family to Berlin in August, a good idea.

11:10:01 --> 11:10:03
Stephen Gormley: I might look at that.

11:10:04 --> 11:10:18
Zachary Yankiver: Yeah, yeah, it was like, this is the last… in my mind, the last opportunity, because once we're acquired, I don't know if I'll be able to swing anything like that. So when I came back from Berlin last time, and I told my wife, she was like, alright, we're coming with you.

11:10:19 --> 11:10:21
Stephen Gormley: Nice. Nice.

11:10:20 --> 11:10:26
Zachary Yankiver: Yeah, it's gonna be a pain in the ass bringing a year and a half year old, but…

11:10:21 --> 11:10:23
Stephen Gormley: Yeah, it's fine.

11:10:26 --> 11:10:27
Stephen Gormley: Yeah.

11:10:26 --> 11:10:29
Zachary Yankiver: I've got to do it at some point.

11:10:28 --> 11:10:34
Stephen Gormley: Especially the Portugal bit, that's nice, like, to be able to see relatives and stuff like that always makes it nice.

11:10:33 --> 11:10:48
Zachary Yankiver: Yeah, yeah, I mean… and then also, I'm again glad it's the week before, because then he'll have a chance to, like, shake out his sleep routine, so then by the time I'm working, he's not… hopefully not waking up in the middle of the night.

11:10:49 --> 11:10:50
Stephen Gormley: Meh.

11:10:50 --> 11:10:53
Zachary Yankiver: We'll see how that goes.

11:10:50 --> 11:10:52
Stephen Gormley: Nice.

11:10:53 --> 11:10:56
Zachary Yankiver: All right, should we talk work?

11:10:54 --> 11:11:02
Stephen Gormley: Unfortunately, I suppose, yeah. Anything like top of mind for you or?

11:11:02 --> 11:11:04
Zachary Yankiver: Yeah, uh…

11:11:04 --> 11:11:23
Zachary Yankiver: one thing is, I know, like, for our design system import piece, we're gonna be leveraging Agents API. I think the team is already collaborating and starting to scope out what that looks like, building out an RFC. Um, there were some concerns that I feel like we can mitigate, but…

11:11:15 --> 11:11:16
Stephen Gormley: Hmm?

11:11:23 --> 11:11:25
Zachary Yankiver: Just like.

11:11:25 --> 11:11:27
Zachary Yankiver: Because.

11:11:29 --> 11:11:44
Zachary Yankiver: the agent's API is not, like, fully leveraged in production much besides drive integration, and, uh, that, like, it's not fully productionalized, and, like, from a support perspective, what's gonna happen, and, like, how does…

11:11:42 --> 11:11:43
Stephen Gormley: Hmm?

11:12:02 --> 11:12:04
Zachary Yankiver: 그래서 저는.

11:12:26 --> 11:12:29
Zachary Yankiver: We're going to be doing…

11:12:29 --> 11:12:44
Zachary Yankiver: a… like, the next phase of the design system import. So currently, for M1, it's just this, like, TUI, and the only thing that agents are supporting is, like, taking a component.

11:12:44 --> 11:12:45
Stephen Gormley: Mm-hmm.

11:12:44 --> 11:13:03
Zachary Yankiver: Um, and, like, defining what the component type is, and so it's, like, categorizing it into component types. The next phase… and we're, like, the importer's also bringing in design tokens, but it brings them in separately, and then, like, in Exo, a user has to manually assign design tokens to components.

11:13:03 --> 11:13:12
Zachary Yankiver: So there's no way of knowing what tokens are are like supposed to be assigned to what components via their.

11:13:12 --> 11:13:22
Zachary Yankiver: design library and component library in GitHub, or via that file, because it's all referenced, right? Like, they just… they just…

11:13:22 --> 11:13:30
Zachary Yankiver: And when they have the component structure and array, they just, like, reference a design token that, like, we don't see, right?

11:13:30 --> 11:13:35
Zachary Yankiver: So, what we need to do is be able to, like, scrape their UI.

11:13:35 --> 11:13:51
Zachary Yankiver: or at least scrape the code that powers their UI and say, oh, okay, these components are usually assigned to these tokens, um, and to get the full picture. And so, the next phase would be, like, leveraging an agent to, like, do that in order to.

11:13:52 --> 11:13:57
Zachary Yankiver: Gather the full context of the component with the design token and bind them.

11:13:57 --> 11:14:05
Zachary Yankiver: in XO upon import. And so, what… what we're… what my engineer's calling out is, like.

11:14:05 --> 11:14:19
Zachary Yankiver: because of the way… of the current, like, limitations of how we've productionalized the Agents API, there might be some risk associated with that, and, like, how do we, like, mitigate that?

11:14:19 --> 11:14:20
Stephen Gormley: Hmm.

11:14:20 --> 11:14:25
Stephen Gormley: Yeah, yeah, that makes sense. I think… so we met the guys there on Tuesday as well, um…

11:14:25 --> 11:14:30
Zachary Yankiver: That's right. They all came out of that meeting. I should have joined. I missed that one.

11:14:29 --> 11:14:32
Stephen Gormley: No, no, it's… like, I don't think, like…

11:14:32 --> 11:14:48
Stephen Gormley: We can catch up. I don't. It was originally supposed to be a dev one. I guess I just tend to attend some of the dev things because we're building a platform so they're kind of my customers in some way, right? So it's kind of makes, yeah. So I think there are a few things, right? Like, I guess.

11:14:44 --> 11:14:46
Zachary Yankiver: Mm-hmm.

11:14:48 --> 11:14:56
Stephen Gormley: we clarified a few bits with them, I think that's okay. Um, from an observability standpoint, like, we do… we kind of clarified to them as well that there are…

11:14:56 --> 11:14:59
Stephen Gormley: There are observability…

11:14:59 --> 11:15:02
Stephen Gormley: elements there already, right? Like, it's not…

11:15:02 --> 11:15:18
Stephen Gormley: when we say enterprise grade, like… it's not like you can just… here's a dashboard that shows you everything. Like, we're looking at Datadog to help us with that. Um… you know, but there's definitely stuff there. We do have alerts set up on the agent's API. Um…

11:15:18 --> 11:15:26
Stephen Gormley: you know, from a support standpoint and all things like that is there. So I guess, like, some of the concerns that they flagged.

11:15:26 --> 11:15:28
Stephen Gormley: You know.

11:15:28 --> 11:15:40
Stephen Gormley: I, I, I'm not, I, you know, between me and you, and I, I push back a little bit, and the guys, but you're like, you know, you don't have hammer, it's like, look, there's stuff there for sure. Um, on the evals, I guess.

11:15:40 --> 11:15:43
Stephen Gormley: Like, are canceled, basically, because…

11:15:43 --> 11:15:44
Stephen Gormley: You know.

11:15:43 --> 11:15:48
Zachary Yankiver: We'll get something via the Salesforce acquisition.

11:15:46 --> 11:15:53
Stephen Gormley: Yeah, so that was kind of my push… that's kind of my overall point into them, and I suppose the same to you is, like…

11:15:53 --> 11:15:57
Stephen Gormley: You know, the investment that we put into, like…

11:15:57 --> 11:16:02
Stephen Gormley: you know, real platform stuff now. Like, we're still building a platform, right? But I guess it's just, like…

11:16:02 --> 11:16:18
Stephen Gormley: Will we put 2 weeks of time into, like, a polished observability offering, or will we put, like, a day or 2 into that and spend the other 9 days, you know, working on, like, context or, like, things that we're gonna bring to Salesforce?

11:16:18 --> 11:16:27
Stephen Gormley: you know, as value, you know what I mean? So yeah, that's something to be aware of, so we'll work with you on it. And the one that they did mention as well, like, um…

11:16:21 --> 11:16:23
Zachary Yankiver: Yep.

11:16:27 --> 11:16:32
Stephen Gormley: The scale of the scalability thing, so like the the numbers that.

11:16:32 --> 11:16:40
Stephen Gormley: they were kind of talking, it seemed, like, insane to me in terms of, like, the size of these imports, so it'd be cool, I think, if you can…

11:16:40 --> 11:16:53
Stephen Gormley: you know, maybe help me understand those a little bit, and I did ask them to provide examples and stuff, because they were just like, you know, we might need, like, you know, thousands of agents a second and stuff like this. It was kind of like…

11:16:53 --> 11:16:55
Stephen Gormley: Will we?

11:16:53 --> 11:17:00
Zachary Yankiver: Yeah, I I could give you a little more context, just like on like the word itself, I think.

11:16:56 --> 11:16:58
Stephen Gormley: Yeah, yeah, yeah, for sure.

11:17:00 --> 11:17:15
Zachary Yankiver: the initial import right when you're like just bringing your design system into Exo when you have nothing right now, like it can be upwards of like 300 or more components. Right? And so like, I think.

11:17:15 --> 11:17:27
Zachary Yankiver: that is gonna be the heaviest lift, but then the maintainability after the fact is gonna be minimal. But, like, I don't know if they're talking about thousands of agents per, like.

11:17:28 --> 11:17:33
Zachary Yankiver: you know, are they all doing a separate task, or is, like, I don't understand.

11:17:32 --> 11:17:33
Stephen Gormley: Yes.

11:17:33 --> 11:17:41
Stephen Gormley: Yeah. Yeah. So for sure. I know this is where my head is at. Right? So I think we need to really drill in here because, like, we can for sure.

11:17:41 --> 11:17:48
Stephen Gormley: do things to help this, um, but, like, we have things like Ingest is something that we run some, like.

11:17:48 --> 11:17:53
Stephen Gormley: you know, executions on stuff, like, that's got overages and blah blah blah, but I guess, like…

11:17:51 --> 11:17:53
Zachary Yankiver: Mm-hmm.

11:17:53 --> 11:17:58
Stephen Gormley: So, yeah, so we've got the initial sets of tokens and stuff, which, again.

11:17:58 --> 11:18:04
Stephen Gormley: This seems quite… like, this does seem large to me, I suppose, the design tokens bit, yeah. Um…

11:18:03 --> 11:18:04
Zachary Yankiver: Yeah. Okay.

11:18:04 --> 11:18:08
Stephen Gormley: But one thing that they mentioned was here, where it's like…

11:18:09 --> 11:18:11
Stephen Gormley: And.

11:18:12 --> 11:18:14
Stephen Gormley: Uh…

11:18:14 --> 11:18:22
Stephen Gormley: 100, like, so the space environments, right? So that, effectively, the space environments acts as, like, a multiplier.

11:18:22 --> 11:18:31
Stephen Gormley: You know, for this kind of thing. So, like, this workflow of bringing in design components or changes is on, like, a space environment level.

11:18:31 --> 11:18:48
Stephen Gormley: Which, you know what I mean, so effectively, we're saying this exists at a space environment level, right? And I was kind of like, that seems a bit weird to me, in that usually there's an ad design system, you would process it to get all the things we need, and then you could just.

11:18:47 --> 11:18:59
Zachary Yankiver: Also, sorry, just this onboarding, expect all 400, after expect 105 times per day. I don't think that it'll be that much.

11:18:49 --> 11:18:51
Stephen Gormley: Sorry, go on. No, go on.

11:18:59 --> 11:19:00
Stephen Gormley: Hmm. Okay.

11:19:00 --> 11:19:07
Zachary Yankiver: I think that that's inflated for sure. Like once onboarding is complete.

11:19:00 --> 11:19:02
Stephen Gormley: Yeah.

11:19:07 --> 11:19:08
Stephen Gormley: Mm-hmm.

11:19:07 --> 11:19:15
Zachary Yankiver: like I said, it's the upfront of, like, the average of 100 plus the 300, but afterwards, like.

11:19:13 --> 11:19:14
Stephen Gormley: Okay.

11:19:15 --> 11:19:29
Zachary Yankiver: Design systems change very infrequently, and when they do, it's like adding a component, and maybe adding a token, and it's like onesies, twosies, it's not, like, gonna be that massive.

11:19:29 --> 11:19:30
Stephen Gormley: And then, you know…

11:19:29 --> 11:19:31
Zachary Yankiver: So I could push back on that.

11:19:31 --> 11:19:33
Stephen Gormley: Yeah, and I guess, like, it's just…

11:19:33 --> 11:19:48
Stephen Gormley: ultimately, it doesn't influence anything, like, right now, because, like, we're not gonna, like, when do we get to this point, I guess, but maybe me and you can keep in conversation on it. The other bit is, is definitely that space environment thing. So I said, like.

11:19:48 --> 11:19:54
Stephen Gormley: For me, it's almost like the initial processing of a design system.

11:19:54 --> 11:19:55
Stephen Gormley: And…

11:19:56 --> 11:20:03
Stephen Gormley: Then you have everything you need, and then it's a question of pushing that data into the various space environments.

11:20:03 --> 11:20:18
Stephen Gormley: that exist, you're not doing that agentically, I didn't think, right? So, you know, because you're basically saying that, you know, I'm Microsoft, I've processed this design system, now I need to push it into all my spaces. You know what I mean?

11:20:17 --> 11:20:32
Zachary Yankiver: Yeah, we've already, like, I don't know what the agent agentic workflow is. Like that could just be deterministic. Like we've already, like we've converted their components into JSON and now it's just like handing 'em over to each space. Why does that have to be done by an agent?

11:20:32 --> 11:20:42
Stephen Gormley: Yeah, exactly. Yeah, no, that's okay. That's kind of where my head is at, because, like, he… in his back… and in fairness, it's only back of the envelope calculations, but he basically…

11:20:42 --> 11:20:47
Stephen Gormley: Um, includes that as, like, a multiplier, so it makes things look massive.

11:20:47 --> 11:20:53
Zachary Yankiver: Yeah, but like, what's the, like, what's the risk of it being this massive just cost?

11:20:54 --> 11:21:03
Stephen Gormley: Um… we would need to do some, like, significant load testing, I suppose, yeah, but it would be cost, really, and also, like, I think when you're working at…

11:21:03 --> 11:21:07
Stephen Gormley: This type of scale, there are… there are…

11:21:08 --> 11:21:18
Stephen Gormley: like, network connectivity issues that come up, retry issues that come up, um, queuing issues, right? Like, because we have, like, a certain throughput.

11:21:18 --> 11:21:24
Stephen Gormley: to… to the models that we have access to, you know what I mean? So I guess there's just, um…

11:21:25 --> 11:21:29
Stephen Gormley: Yeah, like, it's just a big jump from one thing to the other, but…

11:21:28 --> 11:21:31
Zachary Yankiver: Now, does like, like.

11:21:31 --> 11:21:37
Zachary Yankiver: what the agent task is have any impact? Like, we're converting…

11:21:37 --> 11:21:52
Zachary Yankiver: we're like, I think the converting the, let's say, React into JSON, that's all being done deterministically. We wrote a script for that. It's mostly, one, it's gonna be the, like, assigning the content.

11:21:52 --> 11:21:56
Zachary Yankiver: content types or component types to each component.

11:21:56 --> 11:22:07
Zachary Yankiver: component, and then two, eventually, maybe that, like, scrape and mapping. But, like, it's all, like, looking through code for the most part. It's not, like, having to, like…

11:22:00 --> 11:22:02
Stephen Gormley: Hmm.

11:22:08 --> 11:22:10
Zachary Yankiver: Do anything by like.

11:22:10 --> 11:22:11
Stephen Gormley: Mmhm.

11:22:10 --> 11:22:18
Zachary Yankiver: Like, scraping the front end of a website, or, like, looking at images, or anything, like…

11:22:14 --> 11:22:16
Stephen Gormley: Okay.

11:22:18 --> 11:22:24
Zachary Yankiver: Or that I would assume takes a lot more power and like token.

11:22:23 --> 11:22:34
Stephen Gormley: Yeah, so it kind of depends. Like latency in these models is like how complex is the thing we're being asked to do and how big is the context we're operating on.

11:22:34 --> 11:22:36
Stephen Gormley: And…

11:22:38 --> 11:22:47
Stephen Gormley: one, like I say, one concern, so he mentions there, like, you know, we get this thing in, and we have 400 things to assess, and we spin up 400 sub-agents.

11:22:47 --> 11:22:50
Stephen Gormley: Right, straight away, you're like…

11:22:48 --> 11:22:54
Zachary Yankiver: And each agent assesses an individual component and token? Like, why?

11:22:52 --> 11:22:53
Stephen Gormley: That's…

11:22:53 --> 11:23:00
Stephen Gormley: Yeah, well, that's why he… now, in fairness, again, it's, like, worst-case scenario stuff, but, like, in my.

11:23:00 --> 11:23:05
Stephen Gormley: You know, the just the management of downs Even like.

11:23:05 --> 11:23:24
Stephen Gormley: Jobs as a lot. Yeah, I four hundred assent. But like if you will got where onboarding like thirty customers When we which which maybe happens that the end of like that closex. Yeah, you know with. Yeah.

11:23:25 --> 11:23:36
Stephen Gormley: With something. We need to keep talking about keep the scosing and keep it. Start really getting build.

11:23:36 --> 11:23:40
Stephen Gormley: But yeah, I just, I, I worry if, if.

11:23:40 --> 11:23:48
Stephen Gormley: If engineers' heads are already in the… we're going to need, like… like, what did he say in the back of the envelope calculation? Uh…

11:23:47 --> 11:23:52
Zachary Yankiver: A hundred thou — or what was it? It was like some thousand.

11:23:50 --> 11:23:52
Stephen Gormley: Two.

11:23:52 --> 11:23:57
Stephen Gormley: 2,604 sub-agents per second.

11:23:58 --> 11:24:02
Stephen Gormley: Which which which is like that's a lot of agents really.

11:24:01 --> 11:24:16
Zachary Yankiver: Yeah, I don't know why a sub-agent needs to be running every single component. That doesn't make sense to me. Like, is… maybe it's to, like, run them in parallel and… and, like, shorten, like, time…

11:24:16 --> 11:24:18
Zachary Yankiver: It spends.

11:24:18 --> 11:24:20
Stephen Gormley: Yep.

11:24:18 --> 11:24:29
Zachary Yankiver: But, like, why can't it just be… if it's, like, let's say it's 2,600, why can't it be, like, 26 agents, and each agent take on, like, 10, you know? And, like…

11:24:28 --> 11:24:29
Stephen Gormley: Okay.

11:24:29 --> 11:24:37
Zachary Yankiver: then maybe we're sacrificing a little bit of time. They have to wait for these components to be ready. But like.

11:24:37 --> 11:24:39
Zachary Yankiver: We're not sacrificing, like…

11:24:40 --> 11:24:41
Stephen Gormley: Hmm.

11:24:40 --> 11:24:42
Zachary Yankiver: Cost, or, like…

11:24:42 --> 11:24:49
Zachary Yankiver: something breaking within the process, um, that, like, because it's overloaded.

11:24:48 --> 11:24:58
Stephen Gormley: Yeah, yeah. No, for sure. And like, like I said, so we will, as we build, we'll iterate on it, but like, yeah, that was just one thing to me is, you know.

11:24:56 --> 11:25:00
Zachary Yankiver: Yeah, I mean, sorry, go ahead.

11:24:59 --> 11:25:06
Stephen Gormley: No, no, no, it was just, like, I guess, so what do we need to do now? I think we just need to… I don't want it to kind of…

11:25:07 --> 11:25:19
Stephen Gormley: because there's definitely things we need to improve on, like observability we just talked about, you know, we've made a decision on evals, so we'll have, like, a hacky approach that'll work. Um, but, like, yeah, it's just…

11:25:15 --> 11:25:16
Zachary Yankiver: Mm-hmm.

11:25:19 --> 11:25:35
Stephen Gormley: you know yourself, it's like, oh yeah, well, they're not able to do this, then it's like, well, why aren't you guys able to do this? It's like, well, no, we're able to do that, like, why, where did that come from? So yeah, it's just a kind of temper expectations, maybe a little bit, and ground it in a bit of reality, um, just.

11:25:35 --> 11:25:36
Stephen Gormley: Yeah.

11:25:35 --> 11:25:37
Zachary Yankiver: Yeah. I mean…

11:25:36 --> 11:25:37
Stephen Gormley: It's fine.

11:25:37 --> 11:25:45
Zachary Yankiver: my thought on all this is that, like, you and your team are the experts on, like, best practices. Like, we should be bringing you, like.

11:25:45 --> 11:25:58
Zachary Yankiver: hey, this is what the, like, workflow looks like. Here's what we think… where we think agents come into play, but, like, maybe we need to lean on you to help, like, architect it and, like, understand, like.

11:25:58 --> 11:26:07
Zachary Yankiver: What, you know, where do… what part of the workflow do we apply subagents, and, like, how much tasks can a subagent handle, and, like…

11:26:07 --> 11:26:08
Stephen Gormley: Yeah, yeah.

11:26:07 --> 11:26:19
Zachary Yankiver: Maybe that's, like, the route we go, where, like, we lean on you and your team to be the experts in that architecture, and we just come to you with the requirements, and you tell us how to build it.

11:26:18 --> 11:26:34
Stephen Gormley: Yeah, I think there's something to that. So I think like if we think about the Google Docs agent and how maybe we can change what happened like, you know, get better at helping you guys out. We're going to set up like a meeting anyway for all agent teams.

11:26:34 --> 11:26:49
Stephen Gormley: where the devs have to attend and present what they're currently working on, and our devs present what our roadmap is, so we have that, like, there'd be, like, a definite checkpoint, so it's a bit more formal. But the other thing I guess we could do is, if we can get, like, a working.

11:26:49 --> 11:26:59
Stephen Gormley: POC… because an awful lot of these questions won't be answered until we see the thing working. Like, it's hard, there is no, you know…

11:26:59 --> 11:27:05
Stephen Gormley: it should be 1 agent per thing, it should be 10 agents per thing. Like, the rough rule of thumb is, like.

11:27:05 --> 11:27:08
Stephen Gormley: If the task is, like…

11:27:08 --> 11:27:13
Stephen Gormley: atomic, and if it's not too complex. So, like, if you give an agent.

11:27:13 --> 11:27:28
Stephen Gormley: components and design, um, what are they called? And design tokens. That might be complicated because it's trying to think about two different things. Yeah, but if you spawn sub-agents and you just give one component and one design token, yeah, but we have to kind of iterate on it to figure it out.

11:27:27 --> 11:27:38
Zachary Yankiver: Yeah, but it should be a sub-agent for every single component. Like, I feel like a sub-agent has its task it's good at, and it can run it for all the components, is my guess.

11:27:31 --> 11:27:33
Stephen Gormley: Yeah. Probably, probably two.

11:27:38 --> 11:27:53
Stephen Gormley: Yeah, and we can figure it out, but I guess the sooner we get, like, a working POC up and running, and we can work with you guys on that, like, the sooner we get that and we start testing it with, like, a real design system, that's when we can help you guys.

11:27:53 --> 11:27:59
Zachary Yankiver: Yeah, I know we're building out the RFC as we speak.

11:27:53 --> 11:27:55
Stephen Gormley: It's been ready.

11:27:58 --> 11:27:59
Stephen Gormley: Cool.

11:27:59 --> 11:28:05
Zachary Yankiver: And so I think with that, we can spin up a proof of concept as well.

11:28:04 --> 11:28:07
Stephen Gormley: Thanks. And can I ask, I'm the…

11:28:08 --> 11:28:12
Stephen Gormley: We're importing a design system. Like, you guys aren't doing the.

11:28:12 --> 11:28:14
Stephen Gormley: you know…

11:28:14 --> 11:28:31
Stephen Gormley: Here's how it should look. So what do I mean? Let me just show if we go into EXO. So within the design system that we set up, I guess you've got the code of components. That's what you guys are importing. You're not doing anything about the creation of composites, are you?

11:28:27 --> 11:28:29
Zachary Yankiver: Mm-hmm.

11:28:31 --> 11:28:39
Zachary Yankiver: Not yet. Um, that will be, like, part of the Figma integration BRD, would be, like…

11:28:39 --> 11:28:46
Zachary Yankiver: Okay, now we've got the, like, the coded components, like the…

11:28:46 --> 11:28:53
Zachary Yankiver: Lego pieces that you could put together to make the composite components.

11:28:52 --> 11:28:54
Stephen Gormley: Yeah, yeah.

11:28:53 --> 11:29:01
Zachary Yankiver: But we also have an integration with Figma, where we can see how… what a composite component looks like. Can we, like, leverage…

11:28:56 --> 11:28:57
Stephen Gormley: Yeah.

11:29:02 --> 11:29:10
Zachary Yankiver: AI to like assume based on these two things, what a composite component should look like in Contentful.

11:29:08 --> 11:29:10
Stephen Gormley: Yeah, I don't know.

11:29:10 --> 11:29:26
Stephen Gormley: Yeah, nice. So, on that one as well, I have prompts that do that now. I don't know how… like, they're reasonably… they seem to be okay. So, I think I might have shared them with Tyler and you before, but yeah, if you… if there are things on that side.

11:29:26 --> 11:29:27
Stephen Gormley: And.

11:29:27 --> 11:29:30
Stephen Gormley: That would be helpful as well.

11:29:30 --> 11:29:32
Stephen Gormley: Um, hit me up and I'm happy to…

11:29:31 --> 11:29:37
Zachary Yankiver: Prompts that do what? That, like, take a Figma component or composite component and can bring it into Exo?

11:29:37 --> 11:29:40
Stephen Gormley: They take us from a screenshot, and…

11:29:40 --> 11:29:42
Zachary Yankiver: Mm.

11:29:40 --> 11:29:45
Stephen Gormley: And so here we go. So.

11:29:46 --> 11:29:50
Stephen Gormley: This is, I pass in a screenshot.

11:29:50 --> 11:29:55
Stephen Gormley: and given a screenshot, I get the agent to extract a bunch of things. One of them is, like.

11:29:55 --> 11:29:57
Stephen Gormley: And.

11:29:57 --> 11:30:02
Stephen Gormley: DXO analysis, right? So this is one angle that I've taken on it, so what you'll see in…

11:30:03 --> 11:30:07
Stephen Gormley: So. In here, actually. Sorry. So if I go down.

11:30:07 --> 11:30:14
Stephen Gormley: Out of the 4,000 web pages I looked at or whatever. Actually, where's the better one?

11:30:16 --> 11:30:19
Stephen Gormley: uh… content bindings component…

11:30:22 --> 11:30:24
Stephen Gormley: Uh, EXO…

11:30:26 --> 11:30:30
Zachary Yankiver: So it could assume components just based on a screenshot?

11:30:30 --> 11:30:47
Stephen Gormley: Yep. And some heuristics or whatever. Like, you know what I mean? Some context. So like here's the, from the however many thousand web pages, I scraped three, six or whatever. Here's the composites I found. So I found about 709 unique ones.

11:30:47 --> 11:30:54
Stephen Gormley: And here's the composites I found, right? So what that does is, yeah, just a screenshot and this prompt.

11:30:55 --> 11:31:00
Stephen Gormley: Along with some rules and context, it's able to kind of.

11:31:00 --> 11:31:06
Stephen Gormley: categorize or classify things, and then the other way that I have of doing it is…

11:31:06 --> 11:31:12
Stephen Gormley: Uh, is it in here or is it in?

11:31:12 --> 11:31:16
Zachary Yankiver: Is this using Claude code behind the scenes?

11:31:15 --> 11:31:25
Stephen Gormley: Uh, no, well, no, this is my own Jupyter notebook, so it just uses LLM calls directly. Um, but you could use the Claude code style approach, for sure.

11:31:22 --> 11:31:24
Zachary Yankiver: Okay.

11:31:25 --> 11:31:28
Zachary Yankiver: No, I'm just wondering…

11:31:28 --> 11:31:31
Zachary Yankiver: If you have, like, if you can…

11:31:31 --> 11:31:34
Zachary Yankiver: Implement, like, some sort of…

11:31:33 --> 11:31:35
Stephen Gormley: Yeah.

11:31:34 --> 11:31:38
Zachary Yankiver: like, Figma MCP, or whatever, and like…

11:31:38 --> 11:31:40
Zachary Yankiver: Grab a…

11:31:40 --> 11:31:46
Zachary Yankiver: you know, a Figma design, and then be able to, like, assume what the composite components are.

11:31:45 --> 11:31:56
Stephen Gormley: Yeah, we can start testing that now. So if you've got like Figma things and basically So let me actually, let me show you this one first and then we'll jump into that. So where's the create?

11:31:56 --> 11:31:59
Stephen Gormley: Eh… uh…

11:32:06 --> 11:32:08
Stephen Gormley: It's really nice.

11:32:08 --> 11:32:12
Zachary Yankiver: The Claude MD? Is that where you're trying to get to?

11:32:11 --> 11:32:15
Stephen Gormley: No, it's one of these IPYMB files.

11:32:15 --> 11:32:17
Stephen Gormley: And.

11:32:19 --> 11:32:25
Stephen Gormley: Oh, sorry, no, it's not. I did do it through Cloud Code in this one. So it is in…

11:32:25 --> 11:32:27
Stephen Gormley: Yeah, in here.

11:32:28 --> 11:32:30
Stephen Gormley: And…

11:32:31 --> 11:32:34
Stephen Gormley: So… doo-doo-doo…

11:32:35 --> 11:32:38
Stephen Gormley: Not the CloudMD docs.

11:32:41 --> 11:32:45
Stephen Gormley: Experience orchestration, Anthony, is this a?

11:32:50 --> 11:32:54
Stephen Gormley: Oh, I can't remember. I have it somewhere, anyway, where it, um…

11:32:54 --> 11:32:58
Stephen Gormley: Is, yeah, basically just context for…

11:32:58 --> 11:33:02
Stephen Gormley: Um, taking a design system, taking, like, um…

11:33:02 --> 11:33:15
Stephen Gormley: coded components and aggregating them into business and family composites as well. Claude ended up calling them. So, yeah.

11:33:14 --> 11:33:17
Zachary Yankiver: Business and family?

11:33:16 --> 11:33:20
Stephen Gormley: Yeah, so where that came from was, like…

11:33:20 --> 11:33:27
Stephen Gormley: That's why I was trying to show you the logic, but the family is like accordions.

11:33:27 --> 11:33:33
Stephen Gormley: So you have, like, an accordion item and then an accordion. Business composite is, like, hero with a CTA.

11:33:33 --> 11:33:35
Zachary Yankiver: Yeah, yeah, yeah, yeah.

11:33:34 --> 11:33:44
Stephen Gormley: They're the kind of differences, but this kind of scaffolding… Yeah, I actually have some of them in code, uh, to generate composites.py.

11:33:44 --> 11:33:53
Zachary Yankiver: Yeah, if I… I'm wondering, I think a good proof of concept that, like, I can ride with, with… for this BRD, for the…

11:33:44 --> 11:33:45
Stephen Gormley: that.

11:33:53 --> 11:34:01
Zachary Yankiver: For the designs, uh, for the Figma integration is like, take Forma 36, um.

11:34:01 --> 11:34:03
Zachary Yankiver: Component library.

11:34:03 --> 11:34:04
Stephen Gormley: Hmm.

11:34:03 --> 11:34:08
Zachary Yankiver: and design tokens, and then take some.

11:34:06 --> 11:34:07
Stephen Gormley: Thank you.

11:34:08 --> 11:34:17
Zachary Yankiver: shit in Figma that was built with Forma36, and it could even be, like, our own marketplace designs, and say, like, based on…

11:34:14 --> 11:34:15
Stephen Gormley: Yep.

11:34:17 --> 11:34:21
Zachary Yankiver: These things give me the composite components.

11:34:20 --> 11:34:32
Stephen Gormley: Yeah. Yeah. We can and we can do it too, I guess. Yeah. So, sorry. This is the this is the prompt. Right? You've got, you know, b to b. You've got family composites, business composites.

11:34:32 --> 11:34:41
Stephen Gormley: And there's the prompts for them. So I guess, like, I've got… we can either go from code to composites, or we can go from screenshot.

11:34:41 --> 11:34:49
Stephen Gormley: to EXO entities, so we can go either way, and I guess how we could test these would be if we had, um…

11:34:50 --> 11:34:53
Stephen Gormley: Yeah, if you had like a, so where's the uh.

11:34:56 --> 11:34:58
Stephen Gormley: So contemptful.

11:34:59 --> 11:35:07
Stephen Gormley: So if we had, say, the Contentful, like, if we had a Contentful Figma file, right, that we could take screenshots from, and say that it looked…

11:35:06 --> 11:35:11
Zachary Yankiver: But I want to do it without screenshots. I just want to feed the Figma file.

11:35:11 --> 11:35:26
Stephen Gormley: Oh, yeah, for sure. But I guess like the feeding the Figma file thing is just like engineering the bit that for me on a data sciencey side that's not sure is like once we have the once we have.

11:35:27 --> 11:35:39
Stephen Gormley: Yeah, maybe the Figma file, yeah, maybe… yeah, so if it's the Figma file, I guess what I'm trying to say is we need a labeled data set to test the accuracy of either of the things I have. Right, so if we are able to go…

11:35:39 --> 11:35:43
Stephen Gormley: Here is… here is the Figma file, and…

11:35:43 --> 11:35:46
Stephen Gormley: And we know that this Figma file was…

11:35:46 --> 11:36:01
Stephen Gormley: was done by a person, and now it lives in EXO as a set of these four composites and these five, blah, blah, blah. Like, if we have that data, then we can use the things I have there to show we can do this with X amount of confidence.

11:36:03 --> 11:36:07
Stephen Gormley: So yeah, I guess I'm coming at it from the…

11:36:04 --> 11:36:05
Zachary Yankiver: Okay, yeah.

11:36:07 --> 11:36:10
Stephen Gormley: How do we test the logic of.

11:36:10 --> 11:36:19
Stephen Gormley: like, that prediction. I guess what you're… maybe what you're looking to prototype is more what does the UI look like, and the flow. I'm thinking more of the…

11:36:19 --> 11:36:26
Stephen Gormley: Um, the data science side of it, like, can we show that we can accurately predict these things given this information?

11:36:27 --> 11:36:33
Zachary Yankiver: Yeah, look, I'm just, like, quickly browsing in Figma now.

11:36:32 --> 11:36:33
Stephen Gormley: Mm-hmm.

11:36:33 --> 11:36:34
Zachary Yankiver: And, like…

11:36:34 --> 11:36:37
Zachary Yankiver: It looks like there's this, like.

11:36:37 --> 11:36:43
Zachary Yankiver: MCP detail here we can maybe leverage, and then.

11:36:43 --> 11:36:44
Zachary Yankiver: We've got like.

11:36:44 --> 11:36:47
Zachary Yankiver: A lot of this code.

11:36:47 --> 11:36:50
Stephen Gormley: Yeah, yeah, yeah.

11:36:50 --> 11:36:55
Stephen Gormley: Yeah, maybe we can connect it and pull it and then if we ran my.

11:36:50 --> 11:36:51
Zachary Yankiver: that I could…

11:36:55 --> 11:37:07
Stephen Gormley: classifier kind of thing, and then we could go, here's the… here's what the pipeline would have spat out, and we can get one of the marketing team or something to… or we can evaluate it, I suppose. But yeah, it's a good idea.

11:37:07 --> 11:37:13
Stephen Gormley: Uh, let me try and wrap up the project for you and send it over and just see if there's a…

11:37:13 --> 11:37:19
Stephen Gormley: you know, here's just a few skill files or context files for you to use in Cloud Code and run these experiments.

11:37:21 --> 11:37:34
Zachary Yankiver: OK. Yeah. Yeah, I think I we still gotta. I still gotta get past the one pager review, but I think so. We've got some time, but I think this will definitely get prioritized and if we can.

11:37:34 --> 11:37:46
Zachary Yankiver: put something together that's just, like, either dropping the URL, or, like, if there's… I believe Figma has a way to, like, convert things into code as well.

11:37:47 --> 11:37:48
Stephen Gormley: Yeah, I…

11:37:47 --> 11:37:51
Zachary Yankiver: There's a dev resource thing. Nope.

11:37:51 --> 11:37:53
Zachary Yankiver: I don't want to do that.

11:37:52 --> 11:37:56
Stephen Gormley: I thought, as well, I thought there was a way in it to…

11:37:56 --> 11:38:00
Stephen Gormley: Take, like, a thing you were working on and convert it to.

11:37:58 --> 11:38:01
Zachary Yankiver: Oh, Code Connect.

11:38:05 --> 11:38:07
Stephen Gormley: Okay, so.

11:38:07 --> 11:38:09
Zachary Yankiver: I don't know.

11:38:10 --> 11:38:24
Stephen Gormley: But yeah, I think so. Sorry, I totally sidetracked you. I guess I think there's something we could do here, like in terms of, I think there's existing things that we've written that might be useful for you, but they're more useful in the.

11:38:24 --> 11:38:31
Stephen Gormley: When it comes to building this out. So, you know, do what you need to do with one pager and stuff. But when it comes to.

11:38:27 --> 11:38:29
Zachary Yankiver: Yeah.

11:38:31 --> 11:38:39
Stephen Gormley: like, solutioning this with the engineers, give us a shout, because, like I said, there's code I already have, and prompts I already have, that I think…

11:38:39 --> 11:38:43
Stephen Gormley: You know, we could… we could use as a starting…

11:38:41 --> 11:38:45
Zachary Yankiver: Yeah, I think you'll, you'll, now that we're, like.

11:38:45 --> 11:38:51
Zachary Yankiver: On the same team, and we're going… we'll have, like, our every other week.

11:38:51 --> 11:38:57
Zachary Yankiver: you know, status updates and, like, ongoing projects and all that. Um…

11:38:55 --> 11:38:56
Stephen Gormley: Mmhm.

11:38:57 --> 11:39:12
Zachary Yankiver: I think you know, in those meetings, if, like. you know, if I'm talking about something that the team is doing or thinking about it, you already have prompts, for have some context for bring it up, and I'll try and be more proactive myself, and like.

11:39:12 --> 11:39:22
Zachary Yankiver: See, as the team is trying to build things, I'll, I'll reach out to you and say, Hey, I think our team is doing something that you might have a prompt for.

11:39:20 --> 11:39:28
Stephen Gormley: Yeah, or even if it's just like, oh, here's a new, like, ask me to have a look at the prompts and stuff, because I do find…

11:39:28 --> 11:39:41
Stephen Gormley: Yeah, things can be just like… there'd be things that devs are… that they miss, you know what I mean? I've… and it's not just our devs, it's, like, devs in the last company and things like that. That's why we had the prompts.

11:39:41 --> 11:39:46
Stephen Gormley: Like, do we have data scientists writing our prompts, right? Because for that reason, budget.

11:39:46 --> 11:40:03
Zachary Yankiver: Okay, will do. Also, I know we're over time, but another topic we didn't get a chance to get to was, like, last time we spoke, you were gonna, like, do a little bit of digging in, like, the Drive integration app, like, mapping consistency or accuracy.

11:40:03 --> 11:40:10
Zachary Yankiver: I don't know if you were able to do any of that or looked into it, but just wanted to check in on that.

11:40:03 --> 11:40:04
Stephen Gormley: Yep.

11:40:09 --> 11:40:21
Stephen Gormley: Yeah, testing it a couple of times now today, and I got a bunch of failures, and got a few through, and I definitely have some suggestions and things like that. Um, right now, they're, like.

11:40:21 --> 11:40:23
Stephen Gormley: You know.

11:40:23 --> 11:40:26
Stephen Gormley: Say one of them is when it can't.

11:40:26 --> 11:40:27
Stephen Gormley: Hmmm.

11:40:27 --> 11:40:28
Stephen Gormley: Well, I can't.

11:40:28 --> 11:40:36
Stephen Gormley: do something, so I gave it something, like, where I knew the mapping would be a bit, you know, questionable. Um…

11:40:37 --> 11:40:46
Stephen Gormley: It just presents you with, you know, I can't do this one. But it's like an important data capture piece there for me would be like.

11:40:46 --> 11:40:47
Stephen Gormley: Well, yeah.

11:40:47 --> 11:41:04
Stephen Gormley: Put the entries fields there and maybe let the user highlight the text that should go where it should go and things like that. Maybe the user can do it manually and then when they hit create, they still get what they need. So I needed to create two entries, like a blog post and then a blog card for that blog post.

11:41:04 --> 11:41:05
Stephen Gormley: And.

11:41:05 --> 11:41:06
Zachary Yankiver: Mm-hmm.

11:41:06 --> 11:41:21
Stephen Gormley: You know, so I was kind of thinking, because then we can, that's like data capture, then it's like, okay, now we know what should have gone in there, right? Like, and that that data, once that data we store that somewhere, I guess, right? Like the user did this bit, then we can.

11:41:21 --> 11:41:37
Stephen Gormley: Run an eval or a suggestions workflow on it that that, you know, gives us insight into how we might change things. So I have feedback on like UI and UX elements and things like that. And then I haven't had a chance to look into the individual runs that I ran today.

11:41:37 --> 11:41:43
Stephen Gormley: But once I do, I'll come back to you with more of that, but I guess it's just… do you want me to just write up a doc on this one.

11:41:44 --> 11:41:46
Stephen Gormley: How is it? Yep.

11:41:44 --> 11:41:52
Zachary Yankiver: Yeah, whatever, however you can share the feedback would be super helpful. Also, Canva, um, recently…

11:41:52 --> 11:42:07
Zachary Yankiver: Um, gave some feedback that I can… I'll drop it in Slack for you. Maybe you have some overlapping thoughts, but thought it'd be interesting. Some of them are UI stuff, and some of them are just, like, crashing and failure. Um, but just figure…

11:42:06 --> 11:42:08
Stephen Gormley: Mm-hmm.

11:42:07 --> 11:42:12
Zachary Yankiver: I could share it, and you can have that context as well.

11:42:11 --> 11:42:24
Stephen Gormley: Yeah, great. And then let me just, I have to get my one pager kind of thing done. So that's thing, but let me, I am running the tests in the background and I'll write up that doc.

11:42:23 --> 11:42:29
Zachary Yankiver: Have you used any of my skills or anything that I've built to get that put together for you?

11:42:29 --> 11:42:36
Stephen Gormley: Oh, yeah. I've been using it all the time. The pipeline. The pipeline manager thing. Yeah, yeah.

11:42:32 --> 11:42:33
Zachary Yankiver: Oh, okay.

11:42:34 --> 11:42:36
Zachary Yankiver: Yeah.

11:42:36 --> 11:42:38
Stephen Gormley: Where we.

11:42:36 --> 11:42:41
Zachary Yankiver: Yeah, because I have a skill for the one pager.

11:42:41 --> 11:42:46
Zachary Yankiver: That should should like produce.

11:42:42 --> 11:42:43
Stephen Gormley: Okay.

11:42:46 --> 11:42:52
Zachary Yankiver: What if things should go in it for you, based on, like, the stuff we talked about in our last meeting, and then…

11:42:49 --> 11:42:50
Stephen Gormley: Nope.

11:42:52 --> 11:42:56
Zachary Yankiver: The hardest part is, like, truly getting it into one page.

11:42:52 --> 11:42:53
Stephen Gormley: Okay.

11:42:56 --> 11:43:04
Stephen Gormley: Yeah, yeah. One bit I really liked about it, like, just to give you, you know, positive feedback or whatever, if you want to take it and push it to…

11:43:04 --> 11:43:10
Stephen Gormley: To ban or whatever, back here. So I originally framed it in one way.

11:43:10 --> 11:43:25
Stephen Gormley: And I was, I was like really struggling with it and I wrote up a doc, I wasn't really happy with it. And I was, so then I had a conversation with Claude. I was like, look, I'm really unsure for this reason, like interrogate me a little bit on this thing and, you know, help me kind of structure things a little better.

11:43:25 --> 11:43:27
Stephen Gormley: And so you can see here.

11:43:28 --> 11:43:31
Stephen Gormley: It was able to kind of spit out.

11:43:32 --> 11:43:37
Stephen Gormley: that thinking of me, right? Like, as we had that conversation, at the end of it, I said, look, you know.

11:43:37 --> 11:43:41
Stephen Gormley: Wrap up this for me, right? So.

11:43:41 --> 11:43:54
Stephen Gormley: yeah, it was able to come, like, these are the, kind of, say, six problems that I, kind of, was really struggling with, or whatever, um, why it matters going forward, risk logs, and then it rewrote the…

11:43:54 --> 11:44:05
Stephen Gormley: The watch a call. The active research thing for me. Yeah, so it was like cool so i can show i still have the chat history here i think So yeah, you can see here.

11:43:55 --> 11:43:57
Zachary Yankiver: Opportunity.

11:44:05 --> 11:44:09
Stephen Gormley: Where did I I put it into plan mode.

11:44:09 --> 11:44:11
Stephen Gormley: And.

11:44:12 --> 11:44:14
Stephen Gormley: Oh yeah, it's kind of maybe back up a good bit.

11:44:15 --> 11:44:16
Stephen Gormley: Yeah.

11:44:16 --> 11:44:18
Stephen Gormley: uh…

11:44:20 --> 11:44:38
Stephen Gormley: Yeah, yeah, I kind of got these. So it was cool to be able to use the power of like the of cloud code and LLMs to interrogate my thinking and the The other bit as well is like, I didn't then have to translate that into the Fuck, how do I, what am I doing with the existing thing that lives there? Like your skill took.

11:44:20 --> 11:44:21
Zachary Yankiver: Mm-hmm.

11:44:38 --> 11:44:51
Stephen Gormley: that and put that up there, and then the… the way you've it set up with the workspaces, it was able to record my notes and thoughts in there as well. So, like, you know, when we come to writing the BRD or the one-pager, it's got way more…

11:44:50 --> 11:44:53
Zachary Yankiver: All the context it needs, yeah.

11:44:52 --> 11:44:57
Stephen Gormley: Yeah. Yeah, really cool. Yeah, it's good.

11:44:56 --> 11:45:02
Zachary Yankiver: I'm glad, because I had no idea if anyone was actually using it, or if they were just, like…

11:45:00 --> 11:45:01
Stephen Gormley: Mm-hmm.

11:45:01 --> 11:45:07
Stephen Gormley: Yeah, we got the score. Scoring went in as well, so I'm using that, yeah. So yeah, it's good.

11:45:02 --> 11:45:03
Zachary Yankiver: Putting things.

11:45:06 --> 11:45:26
Zachary Yankiver: I mean, I don't know, the scoring is probably, like, the least valuable thing right now, because we haven't really agreed on it, but I'm glad it's doing the rest, and, like, feel free to, like, contribute to the skill if you, like, realize it can't do something you wanted to do, or if you need to add another skill in the repo, like, feel free, I think.

11:45:26 --> 11:45:30
Zachary Yankiver: It should be collaborative, I don't want to own everything myself.

11:45:29 --> 11:45:38
Stephen Gormley: Yay. No, it's a good… I think it's one thing for us to maybe talk on as a team when we have that session is… I found that bit of the workflow really useful, like…

11:45:38 --> 11:45:52
Stephen Gormley: inter… like, interrogate me on this, here's my fears, like, play things back to me, capture it all, and then sum it up into the… like, so maybe there's a skill around doing that a little bit, like, you know.

11:45:51 --> 11:45:53
Zachary Yankiver: 100%.

11:45:52 --> 11:46:02
Stephen Gormley: But I'd have to think about it. But yeah, I thought… I just like the fact that I can go, I can chat there, it pushes it to a place, I have it. I'm not like…

11:46:08 --> 11:46:14
Zachary Yankiver: Yeah, also, if you haven't yet, I don't think you were on the call this morning.

11:46:14 --> 11:46:18
Zachary Yankiver: Uh, with, like, what was it, though, like, product…

11:46:18 --> 11:46:32
Zachary Yankiver: PNM enablement for AI software development lifecycle, but another thing I did was, um, Michelle and team did this, like, built this product research agent in Glean, and basically…

11:46:32 --> 11:46:36
Zachary Yankiver: I just went to Claude Code, and I said, hey.

11:46:36 --> 11:46:51
Zachary Yankiver: that… I, like, linked to the agent. I said, can you… can you just, like, use this agent? And it said, I can read it, I understand it, but I can't… you can't use it from here. So I was like, okay, write the prompt for me regarding this opportunity to do the research, and then I…

11:46:50 --> 11:46:52
Stephen Gormley: 아니야?

11:46:51 --> 11:47:03
Zachary Yankiver: dropped the prompt in Glean. It gave me, like, everything I needed from a research perspective. I just copied it all, dropped it back, and then I said, add this to my context, and now it's just, like.

11:47:03 --> 11:47:05
Zachary Yankiver: compiling more and more context.

11:47:05 --> 11:47:10
Stephen Gormley: 나이스 mcp.

11:47:09 --> 11:47:25
Zachary Yankiver: That's what I was telling them, so then we had a call afterwards with that team that's working on all this stuff, and I was like, it's a big bit of a pain point, like, I'd rather just be able to go in Cloud Code or Codex and say, hey, use this Glean agent, and it could… should just, like, run through the agent workflow via.

11:47:25 --> 11:47:29
Zachary Yankiver: That, you know, that desktop app.

11:47:29 --> 11:47:40
Zachary Yankiver: Um, so I had to, like, manually go back and forth a bit, but still, like, way less time than me going and doing all the research and compiling it all myself, so…

11:47:40 --> 11:47:41
Zachary Yankiver: So.

11:48:01 --> 11:48:05
Zachary Yankiver: What are you… are you building something for the connected agents? Is that what it is?

11:48:04 --> 11:48:18
Stephen Gormley: Yeah, yeah. And really, so that's where my position, I was like trying to make it user face. And then I was like, this is really just a platform thing. And then it's like, how much of a platform thing? And yeah, so I got into a whole hot mess with that.

11:48:18 --> 11:48:23
Stephen Gormley: Yeah, so maybe, maybe there's, like, you know, a platform.

11:48:23 --> 11:48:31
Stephen Gormley: BRD skill set, but I think we need as a business to agree if we're going to do platform BRDs before we get into that. The other thing as well is…

11:48:29 --> 11:48:36
Zachary Yankiver: Yeah, I doubt it. Because I put my Ben hat on and he's going to be like, but what's like…

11:48:31 --> 11:48:32
Stephen Gormley: Yes.

11:48:36 --> 11:48:46
Zachary Yankiver: what's the… what's the business impact? What's the customer value? If you can justify that in a BRD, maybe there's a… there's a point to it. I think connected agents…

11:48:46 --> 11:48:56
Zachary Yankiver: is one of the few that you can do from a platform perspective, but… but, like, if we could tie it to existing agent BRDs.

11:48:49 --> 11:48:51
Stephen Gormley: Mmhm.

11:48:56 --> 11:48:57
Zachary Yankiver: Then.

11:48:57 --> 11:49:02
Zachary Yankiver: It's just doing it to support those things.

11:49:01 --> 11:49:16
Stephen Gormley: Yeah, true. Yeah, it's always the… it's like the… yeah, it's the catch-22. It's like… that's what I was saying to Ben, it's like, I know we'll need to connect these agents, and it's like, we should do it earlier rather than later, so as we're not, like…

11:49:16 --> 11:49:29
Stephen Gormley: scrambling to catch up. So, you know, so if I was waiting for someone to be like, I want this to work with this, it's like, okay, well, now we'll do it as a PRD, but we're a bit late, because it's complicated.

11:49:18 --> 11:49:20
Zachary Yankiver: Yeah, um…

11:49:28 --> 11:49:35
Zachary Yankiver: Yeah, I'm just pulling up the pipeline manager now and looking at the opportunities that we have.

11:49:35 --> 11:49:41
Zachary Yankiver: For the Figma integration, maybe there's some way that, like.

11:49:42 --> 11:49:58
Zachary Yankiver: you need to be able to connect to the agents working with Figma in order to, like, capture the context that is needed, um, that would be… would help brand guidelines. So, like, those are all interconnected in a way, and maybe having those agents speaking to each other is really valuable to capture the…

11:50:37 --> 11:50:40
Stephen Gormley: Yeah, yeah, actually, that's an interesting one. There is a…

11:50:41 --> 11:50:54
Stephen Gormley: Like, when you're importing Figma, there's the… nothing exists yet, so you have a blank canvas thing, which is easy, right? Like, I have nothing there, go grab the stuff, pop it in. I suppose where it becomes complex is, like.

11:50:43 --> 11:50:45
Zachary Yankiver: Okay.

11:50:49 --> 11:50:50
Zachary Yankiver: Thank you.

11:50:54 --> 11:50:59
Stephen Gormley: You know, there's already existing things, and you want to import something new.

11:50:59 --> 11:51:14
Stephen Gormley: you know, we need the ability to be able to see what's already in there, and not create duplicates, and maybe make updates in a sensible way. But if you make updates, you need to be able to determine what the impact of that update will be on.

11:51:14 --> 11:51:24
Zachary Yankiver: Yeah, that's Prashanth is working on a stage and merge for EXO in general. And so, so we should probably, we would like, I would say that could live within that workflow.

11:51:21 --> 11:51:22
Stephen Gormley: Yeah, right.

11:51:24 --> 11:51:32
Zachary Yankiver: workflow, if you're, like, using agents to handle some of that. And then, the other piece I would say is, like.

11:51:32 --> 11:51:39
Zachary Yankiver: compliance and regulatory audit and brand guideline audit need to speak to each other? Because, like, what if…

11:51:39 --> 11:51:44
Zachary Yankiver: Something meets brand requirements but doesn't meet compliance.

11:51:44 --> 11:51:48
Zachary Yankiver: Requirements like how did the how does how did they know?

11:51:48 --> 11:52:00
Zachary Yankiver: Right, and so it needs to be able… you at least need to, like, feed from the compiled context, but, like, those agents, if they spoke to each other and worked together, I think would, like…

11:51:48 --> 11:51:49
Stephen Gormley: Hmm.

11:52:00 --> 11:52:09
Zachary Yankiver: it would make a lot of sense to, like, feed up some sort of simpler interface. I don't know, I'm just spitballing here, but I think there's a lot of overlap that.

11:52:04 --> 11:52:06
Stephen Gormley: Mmhm.

11:52:06 --> 11:52:07
Stephen Gormley: Yeah, no, it's…

11:52:09 --> 11:52:11
Zachary Yankiver: I would say, like…

11:52:11 --> 11:52:15
Zachary Yankiver: Agent to agent connection would make a lot of sense.

11:52:14 --> 11:52:26
Stephen Gormley: Yeah, yeah, I like, I, I'm, yeah, I, I, you don't need to win me over, and they're actually good use cases I didn't think of, which I'll include, but it's just like Carl always asks, like.

11:52:26 --> 11:52:41
Stephen Gormley: He's like, well, who's asking for this and what's the business? I'm like, ultimately, none of these agents exist in production yet. So the value is like, you know, but like it intuitively, it makes loads of sense, right? Like we shouldn't have one agent to do brand stuff in there.

11:52:30 --> 11:52:32
Zachary Yankiver: Yeah.

11:52:33 --> 11:52:34
Zachary Yankiver: I mean…

11:52:39 --> 11:52:41
Zachary Yankiver: But, like…

11:52:41 --> 11:52:49
Zachary Yankiver: If you look at every single thing in this review, like, that's, like, in the one-pager review, all these things need to speak to each other.

11:52:48 --> 11:52:50
Stephen Gormley: Yeah, yeah.

11:52:52 --> 11:53:04
Zachary Yankiver: I mean, context storage for agent action, like, that's also platform-y, but, like, the three front, you know, customer-facing ones all need to speak to each other.

11:53:04 --> 11:53:08
Zachary Yankiver: Even localization has, like, regulatory…

11:53:08 --> 11:53:31
Zachary Yankiver: pieces to it that you would need to be considered, like, they have to have the context of each other, and I don't know if speaking to each other is just, like, still within that context layer, and then, like, each agent individually going and grabbing that context across the board, or is it, do they actually interact? I don't, I don't know what that looks like, that's, that's more your realm, but, like.

11:53:28 --> 11:53:30
Stephen Gormley: Yeah, that's better.

11:53:31 --> 11:53:32
Zachary Yankiver: It seems like…

11:53:32 --> 11:53:47
Zachary Yankiver: if they don't play nicely, then… then… which one takes priority? Which one is gonna step on the other, and, like, you're gonna be compliant in one way, but not in another way, and, like, then massive customer pains, right?

11:53:46 --> 11:53:57
Stephen Gormley: Yeah, yeah, like I said, I've always… that's always been intuitive to me, it just… anytime you present that to leadership, it just… it falls flat in its face. It's like…

11:53:56 --> 11:54:09
Zachary Yankiver: But if we… if every single one of these BRDs as, like, a solution dependency we call out, we need to get context from these other agents or other, you know, these other.

11:54:03 --> 11:54:04
Stephen Gormley: Mmhm.

11:54:09 --> 11:54:11
Stephen Gormley: Yeah.

11:54:09 --> 11:54:15
Zachary Yankiver: BRDs that are, um, being built out, then now it's, like.

11:54:15 --> 11:54:24
Zachary Yankiver: across all of those BRDs, and therefore, like, needs to get prioritized. That's what, like, I'm trying to help you come up with the pitch.

11:54:22 --> 11:54:29
Stephen Gormley: No, it makes sense. Actually, that's a nice one in the sense that maybe I can frame the BRD I'm working on as a…

11:54:29 --> 11:54:36
Stephen Gormley: we're gonna do this for this one use case for the, like, EXO analytics and…

11:54:36 --> 11:54:39
Stephen Gormley: Um, content ops agent.

11:54:39 --> 11:54:46
Stephen Gormley: But then… so we're gonna have a solution in place that by the time all these other agents land.

11:54:46 --> 11:55:02
Stephen Gormley: it's very easy for them to say… they… we're not create… like, those dependencies are essentially non-existent, because we do this bit first, and we do it correctly, then when you build your brand and compliance agent, or whatever, you deploy it, or your Figma agent, you're like, actually, I wanted to be able to talk to this guy.

11:55:02 --> 11:55:05
Stephen Gormley: That's easy for you to do.

11:55:05 --> 11:55:06
Zachary Yankiver: Yep.

11:55:05 --> 11:55:06
Stephen Gormley: Yeah, I…

11:55:06 --> 11:55:08
Stephen Gormley: Yeah, that's another good angle.

11:55:08 --> 11:55:10
Stephen Gormley: Alright, my man.

11:55:10 --> 11:55:15
Zachary Yankiver: Yeah, well, let me know if you want to spitball a little bit more, happy to chat, but…

11:55:15 --> 11:55:19
Zachary Yankiver: I think we've got a lot to think about now.

11:55:18 --> 11:55:35
Stephen Gormley: Yeah, yeah. Let me write up the Google Drive stuff, like I said, maybe end of this week, early next week. I'll try and get it this week, because I know I owe it to you for a while, so… Yeah, and then let's just keep on top of the… the design system import stuff, because, yeah…

11:55:30 --> 11:55:32
Zachary Yankiver: No worries.

11:55:35 --> 11:55:37
Stephen Gormley: I think we can do…

11:55:36 --> 11:55:52
Zachary Yankiver: Yeah, let me know if you need me to kind of lay the hammer, uh, but I think if we come in to that group with, like, a, hey, we understand this is the ask, and these are the requirements, and here's what I think is the proposed solution, I think that that'll be a better take, and I'll make sure you're looped in on the RFC.

11:55:50 --> 11:55:51
Stephen Gormley: Mm-hmm.

11:55:52 --> 11:55:55
Stephen Gormley: Yeah, cool. Thanks, man.

11:55:54 --> 11:55:56
Zachary Yankiver: Alright, man.

11:55:56 --> 11:55:57
Stephen Gormley: No.

11:55:56 --> 11:55:59
Zachary Yankiver: Well, have a good evening. We'll chat later.

11:55:57 --> 11:55:58
Stephen Gormley: Yeah. Okay.
