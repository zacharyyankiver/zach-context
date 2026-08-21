---
title: "URGENT: DSI Prioritization Discussion"
date: 2026-08-19
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Ben Golden, Erin Sandoval, Emily McCammon, Tyler Collins, Michael Pineiro, Ryun Song, Mitch Goudy, Michael Kivisto]
customers: []
topics: [Design System Import]
status: processed
confidence: high
---

# URGENT: DSI Prioritization Discussion — 2026-08-19

## Executive Summary

Cross-functional alignment meeting called by Zach to resolve ambiguity in the Design System Import (DSI) roadmap: whether to keep supporting the separate "Upgrade" team's component-import approach, and whether/when to resume Agents API work that had been paused pending resolution of customer AI-ToS concerns. Emily McCammon relayed explicit direction from Karthik (escalated via Karl) that customer hesitancy around AI should not slow down building AI-powered features — removing the main blocker to resuming Agents API work. Ben Golden added a structural business-strategy shift: post-Salesforce, the commercial priority has flipped from migrating existing customers to XO toward winning net-new customers onto XO (Salesforce's install base makes new-customer acquisition far more valuable than migration), reinforcing that DSI/Agents API (new customer onboarding) should be prioritized over Upgrade-alignment work (existing customer migration). The group worked through why Upgrade built an independent, divergent component-import mechanism instead of using/extending DSI, concluded the divergence was largely due to real gaps in DSI at the time (since improved) plus differing assumptions, and converged on a firm decision: going forward there should be exactly one way to import components into XO — via Design System Import — with any learnings from Upgrade's approach folded into DSI rather than maintained as a parallel tool. The team committed to pivoting toward Agents API work (to power DSI natively in the Contentful app instead of via CLI) as the M2 priority (Nov 1 date), while flagging outstanding metadata/design-token requirements from the Design Partner Program as additional in-scope work, and identified follow-ups for Ben/Tyler to push this alignment back to the Upgrade team's leadership (Constantine, Christian, Alex).

## Key Context

- Original background (Zach): Upgrade team requested support for how DSI recognizes/handles components created via their tool for future imports — this added scope. Simultaneously, DPP customer feedback surfaced hesitancy to use AI-powered XO features due to AI ToS concerns (DSI currently is bring-your-own-model/bring-your-own-key). Zach's prior call was to pause Agents API work until the AI-ToS/legal question settled, and prioritize Upgrade support instead, alongside new DPP/EXO-agent-team requirements for passing meaningful (not opaque) design token identifiers — the latter still unprioritized in the pipeline manager, with Michael Pineiro doing early investigation.
- **Emily McCammon's clarification (key unlock):** she had escalated the AI-ToS customer-hesitancy signal all the way to Karl and Karthik as a Design Partner Program risk; Karthik's direction was explicit — "don't let our customers hold us back when it comes to building features with AI... they'll get on board eventually." This directly removes the rationale for pausing Agents API work.
- **Ben Golden's framing (classic innovator's dilemma):** letting customer reluctance block AI feature development would be self-defeating ("that's how you become Kodak or Blockbuster").
- **Ben's structural business shift:** pre-Salesforce, XO strategy was to migrate all existing customers onto XO as fast as possible (drives personalization upsell, incremental revenue, eventual price uplift). Post-Salesforce, Contentful has a massive install base of Salesforce/Marketing Cloud customers to sell into — making net-new customer acquisition onto XO commercially more valuable than migrating existing customers. This reframes DSI/Upgrade prioritization: net-new (DSI/Agents API) work now outweighs Upgrade-migration-alignment work.
- Following this, Zach reversed his prior prioritization call: rather than continuing to prioritize Upgrade support while AI-ToS/legal "shakes out," the direction shifts to prioritizing net-new DSI work powered by Agents API.
- **Core technical disagreement — why does Upgrade diverge from DSI?** Tyler Collins framed it as the central issue: "components are components are components" — there should be exactly one way to import components, and any needed improvements should go into that one shared path rather than justifying a second, divergent tool.
- Michael Pineiro's explanation: DSI looks at the design system/component library; Upgrade looks at the actual application code in the front end and tries to derive components from that — which turns out not to be very XO-compatible when no formal design system/component library exists in code. Some of Upgrade's divergence stemmed from incorrect assumptions about the user story. Both DSI and Upgrade use non-deterministic (AI-based) classification, so results can differ even reconciling similar inputs.
- **Ben's proposed thesis** (broadly affirmed): DSI and Upgrade should be an either/or, not parallel, situation — use DSI when a design system exists; a customer without one should get help building one (effectively via DSI too, not a separate tool). Michael Pineiro agreed, noting DSI's higher-level role is to be the one continuous tool keeping components in sync regardless of origin — XO should be opinionated that customers need a structured component library to sync from.
- **Ryun Song's model:** three context buckets — design system, application code components, Contentful content models. DSI currently owns roughly one third; Upgrade currently spans the other two thirds, causing origin-of-confusion. Proposed principle: DSI should be the single-threaded import loop/interface — if Upgrade (or anyone) derives components from content models or app code, they should produce output DSI can consume, not bypass DSI. Ben added the caveat that this refers specifically to source-code-based import (creating components via UI/API directly is unaffected).
- Historical root cause (Tyler walking through Constantine's write-up of why Upgrade diverged): early DSI limitations Upgrade hit — DSI required all-or-nothing imports (no page-by-page), didn't pull existing content-type/entry context to enrich components/assign slot properties, and reviews were "too abstract to support confident decisions." Michael Pineiro confirmed most of these were true at the time but have since been addressed/improved in DSI. Group consensus: these were product-maturity gaps at the time, not fundamental architectural reasons to justify a permanently separate tool.
- Michael Pineiro also noted Upgrade's stated intent to eventually do a full "codebase rewrite," which the group is skeptical customers will actually want — reinforcing not over-indexing on aligning with Upgrade's current direction until its product vision clarifies.
- **Ben Golden's broader pattern callout:** "This is the same mistake Contentful keeps making — something over here is close to what I want but not quite, so instead of contributing to it, I make a whole new thing, and now we have two ways of doing this. Let's stop doing that."
- One legitimate distinct Upgrade capability identified: helping customers refactor/migrate an existing content model (with design/presentation concerns embedded in it) to leverage new XO components/design system once DSI has imported them — a content-model-refactor assistant, not a component-import mechanism. Ben flagged this as a separate topic for him, Alex, and Constantine to pursue outside this group.
- Change-management/versioning question (Ben): how should DSI handle a design system that changes after initial import (new/changed components later)? Working assumption reaffirmed: use environments (clone environment, re-import, verify, then swap master alias) for now; environment-based change management is the near-term (through M2) answer, with design libraries or another drafting solution to be explored post-M2. Flagged as a bigger, not-yet-resolved question for Contentful Prod Dev broadly: should DSI get smarter about change management, or should environment tooling improve instead — avoiding bespoke change-management logic scattered across the platform.
- **M2 timeline confirmed:** November 1 (had shifted from an original October 1 date). Explicit team norm affirmed (Ben, echoed by Michael Kivisto): build to scope, not the date — but raise alarms early if timeline risk emerges, not right before the deadline.
- Team confidence check on Agents API delivery: Ryun Song and Michael Pineiro both expressed reasonable confidence given current engineering support, planning to pursue a "steel thread" MVP approach (build front end first, let backend catch up) similar to a prior successful pattern.
- Michael Kivisto requested this DSI project be included in the recurring Applied AI Projects review cadence (~biweekly) so leadership stays aligned on blockers/risks without waiting for ad hoc escalations; Zach agreed but reiterated urgent items shouldn't wait for that cadence.
- Erin Sandoval's design work had been put on hold due to the earlier flip-flop on M2 scope (Upgrade-support vs. Agents API); she confirmed she's still in good shape to pick it back up and will update her designs for team review.
- Action closing loop: Ben and Tyler to report back if the Upgrade team's own read of this conversation differs from what was agreed here, before the team fully moves forward.

## Customer Signals

- Design Partner Program customers in highly regulated industries expressed concern about AI involvement in DSI/XO workflows — surfaced to Karl/Karthik, who directed the team not to let this concern block AI feature development.
- DPP customers also drove the still-unprioritized requirement to pass meaningful (non-opaque) design-token metadata rather than opaque identifiers.

## Requirements

- Exactly one supported path for importing components into XO from source code: Design System Import. Any Upgrade-specific needs should be contributed into DSI rather than solved via a parallel tool.
- DSI should continue absorbing applicable learnings from Upgrade's approach (three or four specific improvements already identified and committed from Michael Pineiro's time in Berlin).
- Outstanding/unprioritized requirement: support passing meaningful design-token metadata (not opaque identifiers) into DSI, driven by DPP and the EXO agent team — still needs formal pipeline-manager prioritization.
- Near-term platform priority: build out Agents API to power DSI natively within the Contentful application (replacing CLI-driven flow) — this is the M2-scoped deliverable (Nov 1).
- Change management for post-import design-system updates will rely on environments (clone/import/verify/swap-alias) through M2; longer-term solution (design libraries or similar) deferred to post-M2.

## Decisions

- Agents API work resumes/proceeds — AI-ToS/legal customer hesitancy is not a blocking concern, per explicit Karthik/Karl direction.
- Upgrade-support prioritization is deprioritized relative to net-new DSI/Agents API work, driven by the post-Salesforce shift toward net-new customer acquisition over existing-customer migration.
- DSI and Upgrade will not remain two parallel ways to import components from source code; DSI is the single supported import path going forward. Divergent Upgrade-specific import logic should be contributed back into DSI, not maintained separately.
- Content-model-refactor assistance (migrating legacy content models to leverage newly-imported design-system components) is identified as a legitimate, distinct Upgrade-adjacent capability — but is out of scope for this group and will be pursued separately by Ben, Alex, and Constantine.
- Change management for DSI stays environment-based through M2; no new bespoke DSI-specific change-management mechanism will be built in the near term.
- M2 delivery date is confirmed as November 1; team will build to scope and raise timeline risk early rather than defer to the deadline.
- This DSI initiative will be added to the recurring Applied AI Projects leadership review.

## Open Questions

- Will the Upgrade team's own leadership (Constantine, Christian, Alex) agree with the "single import path via DSI" direction once Ben and Tyler raise it, or will there be pushback?
- What exactly should happen to Upgrade's content-model-refactor capability, and is that work actually happening/resourced today? (Ben: "is that even happening? I don't know" — flagged as a topic for a separate conversation with Alex/Constantine.)
- Should DSI eventually take on smarter native change-management, or should the fix live in improving Contentful's environment tooling broadly? Explicitly unresolved, deferred to post-M2 and to a wider Prod Dev conversation.
- What specific requirements, if any, does the Core AI/agent platform team (Stephen Gormley's team) need to receive from this group to unblock Agents API work? Zach could not yet identify concrete gaps but flagged the team should be on standby.

## Action Items

- **Ben Golden** — follow up with Constantine and Alex to align the Upgrade team's leadership on the "single import path via DSI" decision.
- **Tyler Collins** — push back on Christian (and whoever leads Upgrade technically) to align on this decision from the Upgrade engineering side.
- **Ben Golden / Tyler Collins** — report back to the group if anything heard from the Upgrade team diverges from what was agreed in this meeting.
- **Zach** — share the outstanding DSI/Agents API platform requirements with Stephen Gormley (Core AI/agent platform team) when ready.
- **Zach** — report back to Denise/team on resourcing outcome after the next day's discussions (cross-referenced with the Figma Integration Check-in the same week).
- **Ryun Song / Michael Pineiro** — spend Power Hour reviewing the existing Agents API epic for completeness; Michael Pineiro to turn around a detailed RFC on the Agents API integration solution (targeted for the following Tuesday).
- **Ryun Song** — consolidate Michael Pineiro's epics/tickets into a clean, consistently structured set for the Applied AI Projects review.
- **Erin Sandoval** — update her design work (previously paused by the M2 scope flip-flop) and bring it back to the team for review.

## Links And Source References

- Raw transcript: [2026-08-19-dsi-prioritization-discussion.txt](../../sources/2026-08-19-dsi-prioritization-discussion.txt)
