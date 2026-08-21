---
title: "Figma Integration Check-in: Zachary / Denise"
date: 2026-08-20
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Denise Stokowski]
customers: []
topics: [Figma Integration]
status: processed
confidence: high
---

# Figma Integration Check-in: Zachary / Denise — 2026-08-20

## Executive Summary

Working session on the Figma-to-XO integration, centered on Scott Rouse's four documents flagging perceived fundamental gaps in how XO models components relative to Figma. Zach and Denise reframed Scott's concern: rather than asking "what's the gap between Figma and XO," the more useful framing is "what happens between Figma and code," since XO is designed to align with code and Figma output only means something once it reaches code. This led to a clear articulation of Design System Import (DSI) as a prerequisite for the Figma integration — customers must bring their coded components in via DSI first, establishing XO's component/atomic model, before the Figma integration can map a Figma template onto those existing components (rather than replacing or duplicating DSI). Two categories of Scott's concerns were sorted: (1) issues that are actually Figma-to-code reconciliation issues, not XO issues; (2) a real gap around theming — Figma lets designers group design properties into themes (e.g., dark/light mode) at a level of abstraction XO doesn't yet support, tied to the open "design tokens as opaque identifiers" problem. Ended with a practical plan: Zach will push the Figma Integration RFC at the next pipeline-manager meeting, follow up with Scott in-thread on specific open questions (especially Figma auto-layout/frames → code), and continue socializing the vision with Stephen Gormley (agents team) who is already thinking through how agents could power the integration.

## Key Context

- Prior week's meeting proposed building a design-focused prototype (not a full POC) to put in front of DPP customers who've raised Figma, in order to validate prioritized use cases without over-depending on engineering.
- Scott Rouse raised concern that pursuing a "smoke and mirrors" design-only prototype risks papering over fundamental gaps in how XO's component model handles what a Figma designer actually creates — sent 4 supporting documents (Zach was not initially on the thread; Denise added him).
- Reframing (Denise, built on by Zach): XO is architected to align with code, and Figma's output only becomes meaningful once translated into code — so the right first question is "what happens between Figma and code," not "what's the gap between Figma and XO."
- Zach's core model, validated by Denise: typical customer/prospect already has components in code and separately has page layouts/templates in Figma. Correct sequence: (1) use DSI to import coded components so XO has the atomic/composite component model, (2) then bring in the Figma design so XO can match Figma layers to those known atomic components and construct composite components/templates from them.
- Explicit decision language: the Figma integration is **not a replacement for DSI** — it is a prerequisite/dependency. Attempting Figma import without DSI-established components first would cause drift. This should be stated explicitly in any spec/RFC.
- Vision statement (Zach): analogous to how XO today requires DSI import before building templates manually — with the Figma integration, instead of manually building the template, you bring in your Figma template and XO auto-constructs it from known components + Figma's design structure, needing only designer touch-up (est. 80–90% of the way there) rather than building from scratch.
- Two categories of Scott's raised gaps, per Denise/Zach:
  1. **Not an XO-specific issue** — differences that are actually part of normal Figma-to-code reconciliation (e.g., hover states or other design-only affordances that are irrelevant once rendered as an XO staging visual, since XO's visual layer was never meant to be a pixel-perfect front-end replica).
  2. **A real, addressable gap — theming**: Figma lets a designer group design properties (e.g., color tokens) into a "theme" construct (dark mode/light mode) that moves together as an abstraction layer above individual token values; XO doesn't yet represent this. Related to the pre-existing open item that XO currently passes design tokens as opaque identifiers rather than meaningful/grouped values (also came up in the AI PM Team Meeting the same week). Zach frames this as solvable independent of Figma — likely a token-API/grouping problem — not a blocker specific to the Figma integration.
- Layout/structural gap flagged as still needing research: Figma "frames"/auto-layout constructs that don't have a direct equivalent in code or XO — Zach committed to researching the Figma-auto-layout-to-code nuance to brief whoever eventually picks up the RFC.
- Plan going forward: don't dive deep into Scott's docs live (nobody had read them before the call); instead take a structured second pass — for each item, determine whether it's (a) resolved by the Figma→code reconciliation framing, (b) a real gap in XO's structural/component model, and follow up directly with Scott in the doc thread on specific unclear points (starting with auto-layout/frames).
- Pipeline/resourcing: Zach has already proposed a "Figma Integration RFC" in the pipeline manager (a scoping/no-dev-work ask, low capacity cost) for the biweekly prioritization meeting, and will push for it there. Andrew and Emily both feel the team can proceed on the design-only prototype regardless, since it's needed either way.
- Zach has already been informally brainstorming with Stephen Gormley (agents/platform team) on how agents could power the Figma integration; Stephen is on board and thinking it through, positioning the team to move fast once resourcing/an owner is assigned.
- Tangential: Adam met with Figma today on partnership — described as "promising" but explicitly not treated as a dependency. Zach flagged competitive tension post-Salesforce-acquisition (Figma likely now views Contentful as a competitor, especially since Figma acquired a CMS) as a reason to be cautious about how much of the integration roadmap/strategy is shared with Figma.
- Positive signal/optics note: Tom Burgess (encountered by Denise in Berlin) praised the brand-guidelines/Figma session work Zach and team delivered, and Amanda separately followed up about award nominations for that work — both read as validation of the earlier Figma/brand-guidelines demo.

## Customer Signals

- DPP (Design Partner Program) customers have raised Figma integration as a desired capability; the design-only prototype is intended to validate prioritized use cases with these customers specifically.

## Requirements

- Figma integration must treat Design System Import (coded components) as a hard prerequisite — not a parallel or alternative path — to avoid component drift between what's in code and what Figma produces.
- Need a defined mechanism/spec for how Figma layers map to already-known atomic/composite components from DSI (component matching logic), and how templates get auto-constructed from that mapping.
- Need to solve theming/token-grouping: move design tokens from opaque identifiers to meaningful, groupable values (e.g., theme-level grouping analogous to component-tree grouping today).
- Need research/documentation on Figma auto-layout and frame semantics and how (or whether) they map to code/XO layout primitives, to brief the eventual RFC owner.

## Decisions

- Figma integration will not replace or duplicate Design System Import; DSI import of coded components is a required first step before Figma template import.
- Team will proceed with the design-focused (not fully "smoke and mirrors") prototype in parallel with resolving Scott's concerns, since the design system prerequisite work is needed regardless of prototype fidelity.
- Zach will push the Figma Integration RFC for prioritization at the next biweekly pipeline-manager meeting.
- Figma partnership conversations (Adam's meeting) are informative but not treated as a dependency or blocker for the integration roadmap.

## Open Questions

- Which of Scott's specific concerns (from his 4 documents) are genuine XO/structural gaps versus normal Figma-to-code reconciliation issues not unique to XO? Needs a structured second pass and direct follow-up with Scott.
- How exactly should Figma auto-layout/frame constructs be handled given they have no direct code or XO equivalent?
- What level of solution detail/resourcing will the pipeline-manager meeting actually approve for the Figma Integration RFC, and who will own it?
- How much of the Figma integration roadmap/strategy should be shared with Figma given the newly competitive dynamic post-Salesforce-acquisition (Figma now owns a CMS)?

## Action Items

- **Zach** — review Scott's four documents on Figma-vs-XO component-model gaps and respond/follow up directly in the shared thread (starting with the auto-layout/frames question).
- **Zach** — push the Figma Integration RFC for prioritization at the next pipeline-manager meeting.
- **Zach** — research Figma auto-layout/frame-to-code nuances to brief whoever picks up the Figma RFC/solution design.
- **Zach** — report back to Denise on resourcing outcome after tomorrow (per plan-of-record for the week).
- **Denise** — take a first crack at summarizing what Scott's raised gaps actually mean, and assess for each whether it matters (and why) for the XO/Figma integration, to keep Scott engaged in the process.

## Links And Source References

- Raw transcript: [2026-08-20-figma-integration-check-in-denise.txt](../../sources/2026-08-20-figma-integration-check-in-denise.txt)
