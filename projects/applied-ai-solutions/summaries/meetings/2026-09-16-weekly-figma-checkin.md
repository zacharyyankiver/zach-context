---
title: "Weekly Figma Check-in"
date: 2026-09-16
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Andrew Westgard", "Denise Stokowski", "Zachary Yankiver"]
customers: []
topics: ["figma-integration", "design-sets", "exo", "composed-components", "prioritization"]
status: processed
confidence: high
---

# Weekly Figma Check-in

## Executive Summary

Zach joined mid-conversation as Andrew and Denise were discussing two possible technical approaches for matching Figma variants/styles to design sets (agentic matching vs. a Storybook-instance/PR-based re-import path). Denise's key substantive contribution: design sets are better validated not at the atomic button level, but at the composed-component level (hero, card) — the concrete DPP example being one fundamental hero component whose full token set (button color, background color, etc.) needs to swap together per brand, while the underlying component structure stays the same. Zach confirmed this matches his mental model from the earlier same-day Design Sets call. Zach then explicitly punted the "how do we technically match Figma variants to sets" question to engineering, reiterating his standing philosophy: define customer value and desired experience first, let engineers tell the team what's feasible, rather than product pre-guessing implementation constraints. The meeting's main practical outcome was prioritization and time allocation for Andrew ahead of next Tuesday's in-person Denver DPP partner session: Denise confirmed Design Sets is the higher priority of the two for XO overall (validated repeatedly across DPP conversations), but doesn't want to lose the chance to get real customer validation on Figma direction next week too — proposing Andrew build lightweight wireframes/flows (not a full prototype) to discuss with partners rather than build-out effort. Andrew will spend most near-term time on a composed-component (e.g., card) content-hydration workflow into Contentful, explicitly without design sets baked in yet, keeping that as a deliberately separate thread. Zach volunteered to pick up and finish the Design Sets prototype so Andrew can focus on Figma, pending a same-week handoff sync. The team also planned workshop logistics: use colorful sticky notes on whiteboards/walls (Zach's idea, which Denise had also independently planned) organized into urgency buckets (e.g., Moscow-style: must/should/could/won't) to capture in-the-moment partner friction points, rather than relying solely on an end-of-day survey which tends to lose "death by a thousand paper cuts" issues.

## Key Context

### Figma-to-Design-Sets Matching Approaches (Andrew/Denise, pre-Zach)
- Approach 1: agentic matching — teach the agent to understand what a "set" is versus what a Figma variant/style is, and have it appropriately match/convert between them.
- Approach 2 (the "Ben" approach, referenced from a prior Friday conversation with Ben Golden): create the actual Figma component matching the design props, optionally hook up a Storybook instance to visualize it, then open a PR to the design system repo to re-import the button that way — treating it as a code-contribution workflow rather than a pure design-matching problem.
- Zach's explicit stance once looped in: this is not product's call to make architecturally — "let's focus on the customer value, what we're trying to solve for... let the engineers decide what's possible and not possible." Product's job is to articulate the ideal end state (Figma design with variants/styles → auto-converted into design sets) and let engineering scope the "how."

### Composed-Component Validation of Design Sets (Denise)
- Denise's reframing: design sets are more valuable/relevant at a composed-component level (hero, card) than at the atomic button level.
- Concrete DPP example: a partner has one fundamental hero component, but needs different token sets per brand — button color, background color, and other tokens all need to shift together to match brand styling, while the underlying component stays structurally identical.
- This is, in Denise's view, closer to what people have actually articulated wanting when they ask for "design sets" — composing/moving a group of properties together, not just per-button styling.
- Zach confirmed this is consistent with his own understanding from the earlier same-day Design Sets/ExO call.
- Also connects to Storybook as a potential source of truth for understanding which variant combinations have already been set up in a component (raised by Denise as an open, not-yet-answered question).

### Prioritization: Design Sets vs. Figma Integration (for Andrew's time)
- Andrew's current time allocation: aiming for ~2-2.5 days/week on Figma, remainder on DSI; had been pulling back on Figma but has a hard forcing function — needs to be in front of customers on this by next Tuesday (Denver DPP onsite).
- Denise: if forced to choose one, Design Sets is priority #1 for XO — validated as a common ask "at every stage of DPP," including specifically from a customer she's meeting with later that same afternoon who is reworking their own design system/components to be compatible with a composability/flexibility approach.
- Denise also doesn't want to lose the parallel opportunity to validate Figma direction with real customers in person next week, given the team is "not deep enough into it" to anticipate all the questions/edge cases partners might raise.
- Resulting guidance for Andrew: don't necessarily build a full Figma prototype for next week — wireframes/flows describing the use cases and value props under consideration are enough to have a productive conversation with partners.
- Andrew's stated plan: focus near-term effort on a composed-component (card-level) content-hydration workflow into Contentful, explicitly **without** design sets involved yet, keeping that a clearly separate thread — both Denise and Andrew agreed keeping it separate is the right call (design sets already came up separately in a Berlin workshop as its own distinct feature ask).

### Design Sets Prototype Handoff
- Zach offered to pick up and finish the Design Sets prototype (which Andrew has been building, following Annabel's prototyping/UI guide) so Andrew can dedicate his time to Figma prep for Tuesday.
- Andrew had been porting over a fuller local demo (a full mock Contentful site) into the prototype but got "confused with Claude" this morning and lost some progress; agreed to sync with Zach toward the end of the next day once he reaches a stable handoff point.
- Andrew also has some independent Figma-exploration work (various possible approaches) he wants to walk Zach through, potentially contributing pieces of it to the prototype as well.

### Partner Onsite Planning (Denver, Next Tuesday)
- Agenda for partners was shared in the internal `DPP+` (TMP-DPP-PLUS-style-named) Slack channel — Denise had shared it with partners directly but not internally with the team until Emily flagged the gap.
- A 4pm, ~45-minute roadmap/"what's coming next" session is the natural slot to discuss Design Sets reactively, since by then partners will have spent the day hands-on in XO with components/templates/design props.
- Zach's proposed time allocation for the Design Sets portion specifically: ~5 minutes demo, a couple minutes of live feedback, plus a way for partners to submit additional thoughts later if something occurs to them after the fact.
- Feedback capture mechanism (Zach's proposal, which Denise had also independently planned and appreciated the reinforcement on): give everyone colorful sticky notes; as friction points come up live during hands-on work (not just at a scheduled feedback moment), they stick a note on a shared wall/whiteboard organized into urgency buckets (Zach suggested something like urgent/medium/low; Denise suggested a Moscow-style should/could/won't framing) — enabling the team to dive into the highest-urgency items live rather than only surfacing them via a post-hoc survey/questionnaire, which risks losing "death by a thousand paper cuts" issues that don't feel big enough to write down later.
- Denise also floated (separately, referencing a prior approach from Constantine involving a QR-code scheduling flow) letting people self-nominate topics they want to follow up on by name (e.g., "I'd love to follow up on Figma," "on design sets," "on DSI," "on binding") via the stickies. Zach preferred handling follow-up scheduling himself directly with people onsite, rather than a QR/self-serve booking flow, since he felt Constantine's use case (a heavier, "upgrade" conversation) doesn't map cleanly to this lighter-touch context.
- Logistics confirmed: workshop is on the first floor, set up classroom-style but with whiteboards/wall space available; Denver has plenty of sticky notes on hand.

## Customer Signals

- Unnamed DPP customer (Denise meeting with them same-day afternoon): actively reworking their own design system/components specifically to support a composability/flexibility approach similar to what Design Sets aims to enable — cited as strong validation for prioritizing Design Sets.
- General DPP pattern (Denise): the "move a group of design properties together for a composed component, per brand" use case has come up "in every stage of DPP," reinforcing composed-component-level validation over atomic/button-level framing.

## Requirements

- None new beyond what's already captured in the Design Sets/ExO discussion doc; this call primarily validated and reprioritized existing scope.

## Decisions

- Design Sets is the higher priority of the two initiatives (Design Sets vs. Figma Integration) for XO if forced to choose, per Denise/Zach alignment.
- Andrew will not build a full Figma prototype for next week's Denver partner session — wireframes/flows are sufficient.
- Andrew's composed-component (card) content-hydration workflow effort will explicitly exclude design sets for now, treating it as a separate track.
- Zach will take over finishing the Design Sets prototype so Andrew can focus on Figma prep.
- Feedback capture for the Denver partner onsite will use sticky notes on a shared wall/whiteboard organized by urgency, in addition to (not instead of) the existing survey.
- Design Sets discussion at the onsite will be slotted into the 4pm roadmap/feedback session, with a lightweight ~5-7 minute demo-plus-feedback format.

## Open Questions

- What role, if any, does Storybook play in helping the agent/team understand which variant combinations are already valid for a given component?
- Which technical approach (agentic Figma-to-set matching vs. Storybook/PR-based code contribution) will engineering actually pursue, once product articulates the desired end state?
- How will the team surface and act on the highest-urgency sticky-note feedback live during the Tuesday onsite, versus after the fact?

## Action Items

### Andrew
- [ ] Reach a stable stopping point on the Design Sets prototype and hand off to Zach (sync planned for end of the following day).
- [ ] Prepare lightweight wireframes/flows (not a full prototype) describing Figma-integration use cases and value props for the Denver partner session.
- [ ] Talk to Emily about internal visibility into the Denver partner agenda and confirm his own attendance/role.
- [ ] Walk Zach through his independent Figma-exploration approaches, potentially contributing pieces to the shared prototype.

### Zach
- [ ] Pick up and continue the Design Sets prototype once Andrew hands it off, so it's in good shape ahead of the Denver session.
- [ ] Prepare the ~5-7 minute Design Sets demo-plus-feedback segment for the Tuesday 4pm roadmap slot.

### Denise
- [ ] Prepare one to two slides summarizing PRD milestones/core workflows at a high level for the partner session.
- [ ] Confirm final Denver partner agenda visibility internally (already posted in the DPP+ Slack channel).

## Links And Source References

- Raw transcript: [`sources/2026-09-16-weekly-figma-checkin-transcript.txt`](../../../../sources/2026-09-16-weekly-figma-checkin-transcript.txt)
- Related: [Design Groups/Sets for ExO — September 16 2026](2026-09-16-design-sets-exo-discussion.md) (same-day earlier meeting establishing Design Sets scope/naming/prioritization context)
- Related: [Weekly Figma Check-in — September 9 2026](2026-09-09-weekly-figma-checkin.md)
- Related: [Weekly Figma Check-in — September 2 2026](2026-09-02-weekly-figma-check-in.md)
