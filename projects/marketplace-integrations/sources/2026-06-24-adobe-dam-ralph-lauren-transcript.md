---
title: "Adobe DAM / Ralph Lauren Connector Request Transcript"
date: 2026-06-24
source_type: meeting_transcript
projects: ["marketplace-integrations"]
people: ["Zachary Yankiver", "Nika Karliuchenko", "Mike Reynolds"]
customers: ["Ralph Lauren"]
topics: ["Adobe Asset Manager", "Adobe DAM", "Marketplace app", "DAM Integration", "Merkle", "Cloudinary parity"]
status: processed
confidence: high
---

# Adobe DAM / Ralph Lauren Connector Request Transcript

Source file: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Adobe DAM Integration.txt`

```text
13:20:40 --> 13:20:50
Nika Karliuchenko: Not too bad, I have a feeling that, uh, you will say, oh my god, it's not a big deal. Um, okay, so you know we have a customer, Ralph Lauren.

13:20:49 --> 13:20:51
Zachary Yankiver: Mm-hmm.

13:20:51 --> 13:21:01
Nika Karliuchenko: And during the negotiation last year, when our sales team were negotiating with Ralph Lauren, we were doing this through our partner, Merkle.

13:21:01 --> 13:21:02
Zachary Yankiver: Mm-hmm.

13:21:01 --> 13:21:16
Nika Karliuchenko: And Merkle were with us on the call, and they're like, guys, we will do all the deliveries, we know exactly what we're doing. However, this customer wants to have Adobe Asset Manager integration. Similar, like, Cloudinary, but Adobe Asset Manager.

13:21:16 --> 13:21:24
Nika Karliuchenko: And we don't want to do it, and we know that your competitors have this whole integration, so unless you deliver this for us.

13:21:25 --> 13:21:33
Nika Karliuchenko: Um, we're not gonna recommend. So basically, we would potentially lose the deal with Ralph Lauren, because it was partner-driven. So we were like.

13:21:33 --> 13:21:42
Nika Karliuchenko: Okay, not a problem. You guys give us access to Adobe Asset Manager, and we will do the similar integration how we do through the Marketplace.

13:21:42 --> 13:21:48
Nika Karliuchenko: And everybody's like, fine. And, like, who's gonna deliver this? Product team, they're like...

13:21:48 --> 13:22:05
Nika Karliuchenko: We are busy. And then at this time, in my team, which is CIA, Customer Insight and Adoption, I had Mike Reynolds, who was specialized on delivering integrations with other things. He created with SAP, he wanted to do with Salesforce, and he wanted to do with Adobe.

13:22:05 --> 13:22:09
Nika Karliuchenko: So, like, let Mike do this. Everything is fine. Now...

13:22:09 --> 13:22:26
Nika Karliuchenko: It's been last September. Now Mike no longer has capacity to do this because he's now focusing on other things completely. But we have contractual obligation with the client that we will deliver this marketplace connector to Adobe Asset Manager.

13:22:26 --> 13:22:28
Zachary Yankiver: Okay.

13:22:27 --> 13:22:29
Nika Karliuchenko: Okay.

13:22:29 --> 13:22:39
Nika Karliuchenko: So then I'm like, this is the only way I can now, I feel like, solve this is to ask you guys as product to help us build this connector.

13:22:39 --> 13:22:44
Nika Karliuchenko: And we will give you the access to Adobe Asset Manager, we just need your help building this app.

13:22:45 --> 13:22:48
Zachary Yankiver: Yeah, yeah, and uh...

13:22:48 --> 13:22:55
Zachary Yankiver: Since it's been almost a year now, I'm assuming it's very urgent and we need it like yesterday.

13:22:54 --> 13:23:01
Nika Karliuchenko: I don't know the... I don't think so. I'm... I just got... I just got this whole situation, I feel like, pretty early.

13:23:01 --> 13:23:11
Nika Karliuchenko: Customer just literally starting this implementation. Our professional services will catch up with the customer tomorrow to find out the timelines and what's going on.

13:23:10 --> 13:23:12
Zachary Yankiver: Okay.

13:23:11 --> 13:23:21
Nika Karliuchenko: And I'm catching up with Merkle. Guys, give us the access to Asset Manager so we can actually build this connector. Now I just need someone at Contentful to help me with this.

13:23:20 --> 13:23:28
Zachary Yankiver: build it. Yeah, so are they expecting it to kind of work the same way Binder and Cloudinary do?

13:23:21 --> 13:23:22
Nika Karliuchenko: Yeah.

13:23:27 --> 13:23:40
Nika Karliuchenko: Sort of, though. This is the requirement I have, which is very, like, literal. You can read those two lines, literally. Uh, this is what's in the contract. I just sent you that screenshot from the contract.

13:23:41 --> 13:23:42
Zachary Yankiver: Okay.

13:24:01 --> 13:24:03
Zachary Yankiver: Okay. Um...

13:24:02 --> 13:24:05
Nika Karliuchenko: So it's like Cloudinary, really.

13:24:07 --> 13:24:16
Zachary Yankiver: Yeah, yeah, uh, and via their Adobe Assets Connector, or basically...

13:24:16 --> 13:24:22
Zachary Yankiver: getting access to Adobe will have access to those APIs as well.

13:24:21 --> 13:24:28
Nika Karliuchenko: Yeah, yeah, yeah, yeah, I'm gonna get it from the partner, because that's the agreement from the partner side, that they're gonna give it to us.

13:24:28 --> 13:24:35
Zachary Yankiver: Okay, so if you can compile all those details, I'll put it into our...

13:24:35 --> 13:24:39
Zachary Yankiver: Proposals for, um...

13:24:39 --> 13:24:45
Zachary Yankiver: for upcoming apps we want to build, and I'll try and get it prioritized and get it built.

13:24:45 --> 13:24:49
Zachary Yankiver: And if I have to, I'll build it myself.

13:24:46 --> 13:24:47
Nika Karliuchenko: Thank you.

13:24:48 --> 13:24:57
Nika Karliuchenko: Thank you so much. I was in desperate situation. I'm like, should I also build this myself? But then I feel like...

13:24:57 --> 13:25:09
Nika Karliuchenko: I never did this before, so I'm gonna fail multiple times, and I'm gonna bother people, so thank you so much. Alright, I'm gonna work on A timelines. I don't think it's urgent, I'm just thinking ahead.

13:25:00 --> 13:25:02
Zachary Yankiver: Yeah.

13:25:09 --> 13:25:10
Zachary Yankiver: Mm-hmm.

13:25:09 --> 13:25:17
Nika Karliuchenko: And I'm gonna get us access to Adobe, which still will be a useful connector for everyone, you know? A lot of customers...

13:25:14 --> 13:25:17
Zachary Yankiver: Yeah, yeah, I don't know...

13:25:17 --> 13:25:19
Zachary Yankiver: I don't know...

13:25:19 --> 13:25:30
Zachary Yankiver: if there's any, like, ramifications on, like, making it a public app and, like, putting it on the marketplace, I need to, like, especially now with the acquisition, I don't know if, like, there's more...

13:25:30 --> 13:25:32
Zachary Yankiver: Um...

13:25:32 --> 13:25:39
Zachary Yankiver: Uh, it's on us, but we've already built the Adobe Marketo Form Connector app, so I don't think it'll be...

13:25:37 --> 13:25:39
Nika Karliuchenko: Great for that.

13:25:39 --> 13:25:50
Zachary Yankiver: I don't think it'll be a big problem, but just to make sure to cover my... my ass, I'll... I'll double check. Uh, but I don't think it will be an issue, um, and yeah, we'll...

13:25:46 --> 13:25:47
Nika Karliuchenko: Okay.

13:25:49 --> 13:25:56
Nika Karliuchenko: If not public, it's fine. If not... if... you know, I feel like it's beneficial, because a lot of customers want it, but...

13:25:55 --> 13:26:01
Zachary Yankiver: Yeah, exactly. And I've seen signals for similar things.

13:25:57 --> 13:25:58
Nika Karliuchenko: Any work?

13:26:01 --> 13:26:07
Zachary Yankiver: like with that, as well as like adobe's like project management tool. I forget the name like work.

13:26:07 --> 13:26:10
Zachary Yankiver: flows or something like that. Um...

13:26:10 --> 13:26:22
Zachary Yankiver: But uh... but because we don't have access to Adobe, we can't build anything. But if you give us access, if we're... if we're able to, you know, get in and validate that...

13:26:22 --> 13:26:34
Zachary Yankiver: like, assets are coming over from there and going into Contentful, then we shouldn't have an issue. So we'll just need all the, you know, all the credentials, everything to get access, um...

13:26:29 --> 13:26:30
Nika Karliuchenko: Perfect.

13:26:33 --> 13:26:35
Nika Karliuchenko: Perfect.

13:26:34 --> 13:26:42
Zachary Yankiver: and all the API details, and we should be able to make it happen, and just keep me posted on Timeline, and, like...

13:26:42 --> 13:26:51
Zachary Yankiver: If there's more requirements beyond what you just shared in that screenshot, let me know, and I'll put it all together.

13:26:50 --> 13:26:53
Nika Karliuchenko: Perfect. I appreciate this. Thank you so much.

13:26:53 --> 13:26:59
Zachary Yankiver: No problem. Happy to help. Not trying to lose business here, so we'll get Ralph Lauren happy.

13:26:57 --> 13:27:01
Nika Karliuchenko: And it's Ralph Lauren. People need some fashion, huh?

13:27:00 --> 13:27:04
Zachary Yankiver: Exactly, exactly.

13:27:02 --> 13:27:04
Nika Karliuchenko: Okay, thank you so much.

13:27:04 --> 13:27:06
Zachary Yankiver: No problem. Have a good one.
```
