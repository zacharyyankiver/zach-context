---
title: "Weekly Figma Check-in"
date: 2026-09-09
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Denise Stokowski", "Andrew Westgard"]
customers: []
topics: ["figma-integration", "design-groups", "exo", "composed-components", "scope-discipline"]
status: processed
confidence: medium
---

# Weekly Figma Check-in

## Executive Summary

Weekly sync opened with Andrew announcing that Scott Rouse is stepping back from active development/design work on the Figma integration to a supporting/enablement role for EXO and the CIA Figma widget — news not yet officially announced up the chain, which Zach called "a massive 180" given Scott's stated full dedication a week earlier. Andrew then walked through his in-progress Figma-integration mockup: a plugin flow that syncs Figma components, breaks a template down component-by-component, and lets a designer map/configure each component (content bindings plus what Andrew was calling "design properties"). Zach flagged that "design properties" was a confusing label since it doesn't match what design props actually are in code — the group renamed that piece to "component mapping." Discussion also surfaced content binding as a separately valuable but currently overscoped piece of the mockup; Zach and Denise both pushed to de-scope/simplify it for early customer-facing demos so as not to overwhelm partners. The core strategic exchange: Andrew and Zach converged on the real "unlock" of the Figma integration being the ability to define a full composite/non-existent component (e.g., a hero) in Figma and generate it directly as a new coded component in Contentful — but only once the underlying coded components and design tokens already exist in Contentful via DSI, which Zach called a necessary "forcing function." Zach reiterated his standing concern about spending too much time building on assumptions rather than getting early versions in front of real users, proposing Luca (a developer deeply embedded in EXO) as the right person to validate direction, and asked to be included in that conversation. Denise confirmed she'd set up the Luca intro, targeting having something ready before the in-person Denver partner onsite (referenced as "week after next").

## Key Context

### Scott Rouse Step-Back Announcement
- Andrew announced Scott is off the "prod dev Figma integration" — moving to a supporting role focused on EXO/CIA Figma widget enablement and review, which is why he declined recent meetings.
- Not yet officially announced up the chain (Andrew had only told Emily right before this meeting; Jeff not yet looped in).
- Zach: "That's like a massive 180" — a week earlier Scott had said he was "fully dedicated to this project and nothing else."
- Andrew's read: Scott is being pulled into customer-facing EXO enablement work, which has superseded his cross-functional involvement with the team; framed as a prioritization call that "makes sense" per Zach.
- Denise flagged she needs to connect with Jeff on how existing/Phase 2 work will now proceed without derailing or creating conflicting messaging to the market.

### Andrew's Figma-Integration Mockup Walkthrough
- Flow: attach the Figma plugin to a frame/template/experience; sync/detect existing components (flagging any not yet found/imported); break the template down component-by-component (rather than at the template/experience level) for configuration.
- Also exploring a top-level "template tree" view (parent frame → nav → slots → nested components) as an alternative/complementary way to visualize the whole page without overwhelming the user — potentially overlapping with an idea Scott had for a separate widget; Andrew debating one unified plugin/pane vs. a plugin+widget split.
- Each component card would combine: (1) content bindings — scanning Figma component content properties (text, description, image) and mapping them to Contentful content model fields, and (2) what Andrew initially labeled "design properties" — mapping a Figma component to its already-imported coded Contentful component (with a possible auto-match confidence score).

### Terminology Fix: "Design Properties" → "Component Mapping"
- Zach flagged that labeling this UI "design properties" was misleading since it doesn't reflect what design props actually are in code.
- Group agreed the content-facing part of that card is really "component mapping" / "component match" (mapping a Figma component to its coded Contentful counterpart), distinct from the separate, still-in-progress "design prop" configuration work Andrew is doing.
- Andrew confirmed the "design prop" piece is still very much in progress and distinct from the content-binding piece shown in the mockup.

### Content Binding — Scope Debate
- Zach's concern: Andrew was investing significant effort in a comprehensive "big picture" mockup (including content binding) before getting anything in front of customers for early feedback; risk of building on assumptions rather than validated value.
- Zach's recommendation: strip out or push down the content-binding piece for now and focus the near-term demo narrative on the component/design-prop mapping piece.
- Denise agreed, noting the PRD milestone mapping already placed content binding later; suggested keeping it as a distinct, separately-introduced concept so customer conversations can proceed progressively rather than all at once.
- Denise also noted content binding does have real standalone value (e.g., bringing in placeholder content to vet Scott's widget) and shouldn't be fully removed — just decoupled/sequenced later.

### Core Value-Unlock Discussion (Andrew + Zach)
- Andrew described the flow as "using Figma to usurp the UI in Contentful" — importing everything and assigning design props directly in Figma instead of in Contentful's UI.
- Zach reframed: the real designer-facing unlock isn't just configuring an already-existing component faster in Figma — it's the ability to take a composite thing that doesn't yet exist as a component in Contentful (e.g., a hero) and, having fully defined it in Figma (states/variants), generate/create that composite/coded component directly in Contentful.
- Both agreed this composite/template-level generation is only possible once the "Lego pieces" — the underlying coded components and design tokens — already exist in Contentful via DSI/component import; without that, Zach argued, the team is "shooting in the dark."
- Zach: designers would clearly prefer doing this configuration work in Figma and handing off, but the team needs to validate this hypothesis with real customer/developer input rather than assume it based on internal (Zach/Andrew/Denise/Scott) perspectives, which all differ.

### Luca Discovery Session
- Zach raised that the team is missing a key stakeholder perspective: a front-end developer who could meaningfully influence direction.
- Denise identified Luca as that person — a developer deeply embedded in EXO on Contentful's own marketing/web team.
- Zach proposed getting an early-stage version of the integration idea in front of Luca soon, using an open-ended, non-leading approach ("if you had an integration with Figma, what would that look like to you?") before Andrew invests further heavy effort.
- Zach explicitly asked Denise to include him in whatever session she sets up with Luca.
- Denise agreed to make the introduction, targeting timing before the in-person Denver partner onsite (referenced in this meeting as "week after next").

### Scope Discipline (Zach's Framing)
- Zach's recurring theme: EXO is a brand-new product with no established customer mental model of its value; the team risks over-investing engineering time (Andrew: "8 hours a day for months") without validated direction, given that every internal person has a different perspective on what the integration should be.
- Zach's ask: narrow scope aggressively, validate with real users (Luca, marketing team as "customer zero," and DPP partners) before committing further design/build effort.

## Customer Signals

- Denise recalled a prior partner conversation (referenced as involving Envoy) where a partner's design-focused stakeholder was "super interested" in discussing what a Figma-integrated workflow would look like — supporting the case for continued discovery-style conversations rather than polished prototypes.
- Denise proposed a discovery approach for partner conversations: set context via known use cases, show components/design mapping, and only optionally go as deep as content binding if time allows.

## Requirements

- Near-term customer-facing demos should lead with component/design-prop mapping and defer or simplify content binding, to avoid overwhelming partners.
- Any Figma-driven composite/template generation capability requires coded components and design tokens to already exist in Contentful (via DSI) as a prerequisite "forcing function."
- Terminology going forward: use "component mapping" (not "design properties") for the Figma-component-to-coded-component matching UI; reserve "design prop" for the actual token/prop configuration still in progress.

## Decisions

- Renamed the "design properties" mockup element to "component mapping" / "component match" to avoid confusion with actual code-level design props.
- Agreed to de-scope/deprioritize content binding in near-term customer conversations, keeping it as a separate, later-sequenced topic rather than removing it outright.
- Agreed the primary hypothesis to validate next is generating full composite/template-level coded components from Figma-defined designs, contingent on DSI-imported components/tokens already existing in Contentful.
- Decided to pursue a discovery session with Luca before further mockup/build investment, with Zach explicitly included in that conversation.
- Targeting having material ready to gather feedback ahead of the in-person Denver partner onsite ("week after next").

## Open Questions

- How officially/broadly has Scott's step-back from the Figma integration been communicated, and what does it mean for the existing plan/Phase 2 work Denise and Zach had discussed?
- Should the Figma integration ship as a single unified plugin/pane, or a plugin plus separate widget (as Scott had explored)?
- Is the "generate a new composite/coded component directly from Figma" hypothesis actually the right value unlock, or just one interpretation — to be tested via customer/Luca feedback?
- What does the actual Luca discovery session reveal about how a front-end developer would want a Figma integration to work?

## Action Items

### Denise
- [ ] Set up the intro/discovery session with Luca (and possibly Laura or Toby), targeting timing ahead of the in-person Denver partner onsite; include Zach in the conversation.

### Zach
- [ ] Join the Luca discovery session once Denise sets it up (explicitly requested to be included).

## Links And Source References

- Raw transcript: [`sources/2026-09-09-weekly-figma-checkin.txt`](../../sources/2026-09-09-weekly-figma-checkin.txt)
- Related: [First Iteration Figma Integration — September 9 2026](2026-09-09-first-iteration-figma-integration.md) (earlier same-day meeting where the Luca discovery idea and composed-component architecture gap were first raised)
- Related: [Design Groups Discovery — September 11 2026](2026-09-11-design-groups-discovery.md)
