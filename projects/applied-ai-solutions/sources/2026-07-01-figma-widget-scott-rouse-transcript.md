---
title: "Figma Widget Sync with Scott Rouse — Raw Transcript"
date: 2026-07-01
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Scott Rouse"]
customers: []
topics: ["figma-integration", "oauth", "data-storage-policy", "extensibility", "marketplace-listing"]
status: raw
confidence: low
---

# Figma Widget Sync with Scott Rouse — Raw Transcript

Source file: `Meeting Notes Context/Operations/Figma Widget 7-1.txt`

Lightly formatted Zoom transcript. Crosstalk and filler preserved. See summary for distilled content.

---

15:04 — Zach mentions he's pitching upcoming BRDs (including Figma integration) to Carl; good timing since the future scope is fresh in his head.

15:04–15:06 — Scott shows his current OAuth setup: a personal/self-scoped OAuth application he created a while ago, used to bounce the user to a regular login flow and hand the session back into the Figma widget (since Figma widgets run in a separate browser context and can't share cookies/session directly). Scott is uneasy about the app being scoped to his personal account. Zach says Contentful has an extensibility API capability for OAuth — believes the extensibility team built something for this (used for Klaviyo and Google Drive integrations, both of which require OAuth) — and that once Contentful "takes over" the widget, it should be able to use that instead of Scott's personal OAuth app.

15:06–15:08 — Scott asks whether taking this over would give more control over the iframe allow-list, since the Contentful (`.contentful`) endpoint currently can't be opened in an iframe inside Figma, forcing him to jump through hoops (bounce to external browser, hand off session). Zach isn't sure — flags this as beyond his scope of knowledge, Scott likely knows better.

15:08–15:10 — Scott says he's close to having everything working the way he wants; walks through a demo (production build, since dev compiling is slow) showing: an entry attached to a specific Figma design instance, binding set up so a case study can be injected, ability to reload and inject an image + background color. No AI yet — talked to the AI team, they don't have binding-relevant work ready yet; that will come after binding is in place. Scott is building toward an AI agents area but says the immediate blocker is different.

15:09–15:11 — **Core blocker**: Scott was told yesterday/today he can't store certain information anywhere. He's pairing everything back so he doesn't need to store a user ID — his current login flow asks the user to "copy the session over" as a workaround to avoid storing IDs. He figured out how to get the person to log in securely without storing their ID. Space ID might be able to "nuzzle into Figma" (falls under third-party data policy) but he still needs bindings, which means storing information about a **content type** in Postgres. Jeff is on the front line trying to clarify the exact policy. Per Scott: space ID = no-go, user ID = no-go, unclear on entry IDs and content types (entries aren't stored, loaded at runtime).

15:11–15:13 — Zach doesn't have prior context on this specific problem (Google Docs app works within a Contentful space without storing anything, so it's a different pattern). Offers to bubble it up to the team, floats the idea of a brainstorming session. Scott mentions he asked policy/legal folks directly and got a strong negative reaction ("Oh my God, you can't do this at all"), so he pivoted to asking what Figma's own reviewers would ask instead, and figured out a partial workaround, but still needs a way to store content-type binding info.

15:12–15:14 — Scott floats getting access "on the other side of the wall" but notes someone would have to manage that. Zach suggests checking how other platform integrations (e.g., Shopify) solved similar problems — offers to loop in Mitch and Jared, who might know if this is a hard platform limitation or if there's a path. Notes Mitch is on PTO this week, back next week; offers to set up a call with both next week.

15:14–15:16 — Zach asks if this is a hard stop for Scott if unsolved. Scott says he has a fallback: store data as an asset (JSON) in the customer's own space — not in Scott's infrastructure — though risk is a user could delete the asset. Zach recalls Contentful has done something similar before (possibly the Phrase app pattern): create a dedicated content type on install, mark generated entries with "Do Not Delete" in the title as a soft safeguard. Both agree this is a workable fallback while pursuing a better solution.

15:16 — Scott also floats storing binding metadata as an asset/config within the customer's space directly tied to which Figma files are in use, acknowledging it gets harder as more files are involved. Says either way (pretty or not) he thinks he can get through it.

15:16–15:19 — Scott shifts to marketing/launch questions: trying to get marketing to help since he's close to being able to submit to Figma. Asks how the Google Docs app launch worked — did Zach's team align with in-house designers, and how did marketing get involved? Zach: used PMM to produce marketing material. Scott clarifies he's less worried about the Figma app listing itself and more about a companion webpage (currently bare-bones) with docs, and wants Figma's help pointing users to it. Zach: Stephanie has been in some of these conversations; current thinking is to link out to that page from the Contentful Marketplace app listing.

15:17–15:19 — Zach asks if a Contentful app install is still required to sync/bind content given what Scott built. Scott: no — there's no AI in it yet, so it's much more loosely coupled than the original plan. Zach floats swapping the webpage link for an install button once listed on the Marketplace, with details laid out in the listing itself — acknowledges this is "a new breed" since other externally-hosted apps still have a version that lives inside Contentful requiring installation; this one doesn't, so it's uncharted territory but solvable. Zach's priority order: solve the database/storage problem first, sort out the listing mechanics after.

15:19 — Wrap-up: Zach will set up a follow-up call with Mitch and Jared for next week. Scott confirms this is his one pressing/blocking issue right now, and wants to keep folks updated that he's close to done otherwise. Sign-off, happy 4th of July.
