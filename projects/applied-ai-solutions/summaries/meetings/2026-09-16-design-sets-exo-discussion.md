---
title: "Design Groups/Sets for ExO"
date: 2026-09-16
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Gil Weil", "Jonathan Stoye", "Annabel Wennekes", "Andrew Westgard", "Amr Elgeddawy", "Sarah Ann Stratford", "Tyler Pina"]
customers: []
topics: ["ExO", "design-groups", "design-sets", "binding-sets", "theming", "prioritization"]
status: processed
confidence: high
---

# Design Groups/Sets for ExO

## Executive Summary

Zach convened a cross-team (Denver Prod Dev + ExO stakeholders) call to level-set on "design sets" — a concept born out of Design Partner Program feedback where marketers struggle to manually assign design tokens to component props. The goal: let a designer pre-configure named groupings of tokens per prop at the component level (e.g., "primary," "subtle," "loud"), so a marketer can just pick a set from a dropdown instead of hand-selecting tokens. Zach's two goals for the call: (1) confirm no one else is already solving this, and (2) walk the prototype for feedback. Amr and Jonathan confirmed this is a known, previously-discussed-and-deprioritized problem, not new — the real question is relative priority against everything else in flight (notably Jonathan's push for "inspector mode," a hover-to-inspect capability he considers higher priority and currently unstaffed). Design decisions made during the call: drop "Option B" (broader cross-component/brand-level set collections) in favor of managing sets purely at the component level, since that's what a designer would actually expect and is consistent with how "binding sets" (content props) already work. Naming ("design sets") is explicitly not locked in — Annabel flagged the name collides confusingly with "binding sets." Andrew and Tyler Pina separately noted this whole area is converging conceptually with design binding, suggesting the two UIs/patterns may eventually need to be unified. Sarah, who originally handed this off to Zach's team due to capacity constraints, closed by committing to a follow-up conversation with Zach to weigh this against higher-priority engineering asks (especially inspector mode) before committing further team time.

## Key Context

### Problem Statement
- Comes out of Design Partner Program feedback: multiple customers found it messy/confusing for marketers to manually assign design tokens to component props in the Design tab.
- Proposed fix: let a designer pre-configure named "sets" (token-to-prop groupings) at the component level; marketers then pick a set by name from a dropdown and props auto-apply.
- Explicitly not solved via Figma-style "variants" because variants are too strict a concept (e.g., primary/secondary/tertiary for a button) and don't cleanly cover style-level concerns like sizing; the team wants flexibility to call it a variant, a style group, or something else depending on context.

### Naming Debate
- Annabel flagged confusion risk between "design set" and the existing "binding set" (content props) — they sound like nested/related concepts but aren't, and don't behave identically.
- Feedback to relay to Denise/DPP: don't lock in "design set" as a name yet; there's still a lot of pre-binding learning to do.
- Jonathan noted a consistency argument for keeping "sets" terminology aligned across binding sets and design token sets, even if the specific word isn't final.
- Zach: "nothing is named forever," but Jonathan pushed back that renaming post-beta is expensive (two prior renames already absorbed) — wants the name right from the start this time.

### Option A vs. Option B — Scoping Decision
- Recent internal team discussion (day before this call) led to dropping "Option B": originally envisioned as multiple component types (e.g., button + hero) living under one shared set, more akin to milestone/step sequencing than true alternatives.
- Learning: a set realistically only applies to one component type at a time; managing at the component level is sufficient and more aligned with how designers actually think about this.
- Option B (cross-component/brand-level grouping) may still be picked up later based on customer signal, but isn't in near-term scope.

### Theming — Explicitly Out of Scope
- Jonathan raised that the second part of the problem (grouping sets across a whole brand) sounds like theming, which is different from swapping a small set of tokens for one component.
- Zach's understanding (design-system maturity constraint): current token architecture doesn't support theming because the token *value* Contentful sees (e.g., `primary.color`) doesn't change per theme — only the underlying hex mapping changes at the design-system level, which Contentful has no visibility into.
- Jonathan reframed: this is more an interpretation/resolution problem than a token-swapping problem — customers shouldn't have to manually flip every token when switching a seasonal theme.
- Andrew/Zach floated a "template" workaround: create a distinct template per theme (e.g., Christmas landing page vs. New Year's landing page), each with its own allowed sets per component, sidestepping full dynamic theming for now.
- Jonathan connected this to design libraries (multi-brand support already on that team's roadmap) as the more correct long-term home for true theming/branding.

### Prototype Walkthrough
- Flow demoed: Design tab → "design sets" → create a set (e.g., "primary") → assign specific tokens to some props, allow flexible/multiple-choice for others (e.g., size could stay open while color is locked).
- Composability demoed: a button's design set can be surfaced again at the card level (a composed component), where a designer can enable/disable existing sets (e.g., "subtle" or "loud") or drill into sub-component-level token assignment.
- End state (once composed up to a full 3-card section): a single toggle between named sets (e.g., "subtle"/"loud") cascades and auto-applies the underlying token assignments across all nested components — described as the "most basic form."
- A larger ambition floated (not in this prototype): fully exposing the underlying component tree with sub-components/props visible for management, discussed previously with Amr; deferred as future work.
- Prototype had known bugs/incompleteness — built by Erin (now on maternity leave) and handed to Andrew, with some inherited inconsistencies; Zach and Annabel repeatedly noted "this isn't final," and design details (e.g., binding sets living under Content vs. Design tab) are placeholders only.

### Convergence With Binding Sets / Design Binding
- Annabel flagged that the team will likely need to unite binding sets (content-prop grouping) and design sets from both a conceptual and UI-pattern standpoint — possibly shared tabs or shared UI formats.
- Andrew and Tyler Pina (separately, outside this call) had already been noticing this convergence with "design binding" as a concept.
- Related, unprompted ask from Annabel: explore uniting/merging the Design and Content tabs generally, based on separate customer feedback — flagged as a fun/hard problem for Andrew to explore.

### Prioritization Discussion
- Amr: this is not a new problem — discussed multiple times over past months, prototypes have existed before, but always deprioritized. From a designer's POV, still very important (used it himself in a prototype to demo switching multiple properties in one click). Explicitly punted the "is this the most important thing" call back to product.
- Jonathan: has ~10 other things on his list; this wasn't on it. Agrees it's directionally sound (parallels existing prop-grouping ask for content props) but flagged competing priority — specifically, lack of an "inspector mode" (hover-to-highlight, à la browser dev tools Command+Option+I) as more broadly painful and currently unstaffed on his side. Considers inspector mode 1-2 priority levels above design sets.
- Zach clarified the team picked this up due to existing DSI/component-token background knowledge and DPP signal — not because it was independently identified as the top priority.
- Sarah (DPP) confirmed this originated from Ben's DPP escalation when her team lacked capacity; agreed to sync with Zach and separately with Jonathan on what's realistically higher-priority and handoff-able without deep ExO context, given she had to drop off the call early.
- Zach's framing: not lost work either way — "we'll definitely pick it up at some point, it's just a matter of when."

## Customer Signals

- Design Partner Program: multiple customers report the current token-to-prop assignment flow is confusing/messy for marketers who don't know what to assign.
- Prior partner conversation (Berlin workshop context, referenced generally) surfaced the cross-brand/composed-component styling use case (same underlying hero component, different brand styling) as a common DPP ask — this is the use case that later gets validated more specifically in the Weekly Figma Check-in same day (see related doc).

## Requirements

- Manage design sets at the component level (not cross-component/brand level) for the near-term scope.
- Allow per-prop flexibility: some props get a single locked token per set, others allow multiple/flexible choices (e.g., size).
- Sets must cascade/compose: a set defined on an atomic component (button) must be selectable/toggleable at composed levels (card, then multi-card section).
- Theming/seasonal-brand switching is out of scope for now; template-level workarounds (separate templates per theme) are the interim path.
- Naming should remain flexible/non-final until DPP learning is more mature.

## Decisions

- Drop "Option B" (cross-component/brand-collection sets); manage sets purely at the component level.
- Theming is explicitly deferred — not solvable with current token architecture, and conceptually distinct from design sets.
- Design/naming is not locked in; "design set" vs. "binding set" naming collision flagged for Denise/DPP to revisit.
- No prioritization decision made in this meeting — Zach to sync separately with Sarah (and Jonathan) on relative priority vs. other engineering asks, especially inspector mode.

## Open Questions

- Should "design sets" and "binding sets" (content props) eventually share a unified naming convention, UI pattern, or tab structure?
- Should the Design and Content tabs be merged/united more broadly, per separate customer feedback Annabel raised?
- Is inspector mode (hover-to-highlight component/prop relationships) a higher-priority investment than design sets, and does Jonathan's team have capacity for either?
- What would it take to properly solve theming/brand-switching long-term (likely tied to the design libraries multi-brand roadmap)?
- Will Sarah and Jonathan's teams identify something else that Zach's team should pick up instead, given ExO-specific knowledge isn't a hard requirement for all remaining engineering asks?

## Action Items

### Zach
- [ ] Sync with Sarah Ann Stratford on relative priority of design sets vs. other higher-priority items her team can't currently get to, and whether something better suited to Zach's team (without deep ExO context) should be picked up instead.
- [ ] Relay Annabel's naming-collision feedback ("design set" vs. "binding set") to Denise/DPP for consideration before locking in terminology.

### Andrew
- [ ] Continue owning the prototype; align with Zach on Figma-integration overlap (see Weekly Figma Check-in, same day).

## Links And Source References

- Raw transcript: [`sources/2026-09-16-design-sets-exo-discussion-transcript.txt`](../../../../sources/2026-09-16-design-sets-exo-discussion-transcript.txt)
- Related: [Weekly Figma Check-in — September 16 2026](2026-09-16-weekly-figma-checkin.md) (same-day follow-up where Denise validates the composed-component/brand-styling use case for design sets)
- Related: [Design Groups Discovery — September 11 2026](2026-09-11-design-groups-discovery.md)
- Related: [DSI Power Hour — Design Groups — September 11 2026](2026-09-11-dsi-power-hour-design-groups.md)
- Related: [Design Groups Brainstorm with Erin — September 11 2026](2026-09-11-design-groups-brainstorm-erin.md)
