---
title: "Figma Integration Final BRD Review"
date: 2026-07-20
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Karl Rumelhart", "Jeff Gabriel", "Alex Wood", "Niko Berry"]
customers: []
topics: ["figma-integration", "brd", "design-system-import", "exo"]
status: processed
confidence: high
---

# Figma Integration Final BRD Review

## Executive Summary

Karl reviewed the Figma Integration BRD with Zach (Jeff Gabriel and Alex Wood also weighed in). Karl opened by admitting the doc left him unsure what the single highest-priority Figma integration scenario actually is. Zach walked through the answer, validated via an internal workshop with design counterparts and Scott Rouse: the #1 priority is recognizing a Figma template or page layout, mapping it against the customer's known (code-derived) design system, and recreating it as a guardrailed XO page. Karl restated this back correctly as a workflow: Contentful knows components from GitHub → recognizes matching components inside a Figma composition → flags anything unrecognized for the customer to correct or build → assembles a template from the result. Zach confirmed this is "the biggest value-add." The group also worked through an unresolved gap (Figma-only design systems have no defined path into code), the competitive question of whether Figma is becoming a publishing competitor, and confirmed content-import-from-Figma stays a deprioritized future milestone. The call opened with a separate, shorter mobile/XO business-case discussion (Niko Berry) that is tangentially related via the Preview/previewer-technology question Jeff Gabriel raised in both segments.

## Key Context

### Priority Workflow (Zach's Answer to Karl's Core Question)
- Workshop with design counterparts + Scott Rouse (building the Figma widget) ranked jobs-to-be-done; winner: import a Figma template/page layout and recreate it as an XO page with guardrails, versus lower-ranked alternatives (pulling in components, pulling in content, pulling in design systems standalone).
- Rationale: design systems still live in code most of the time, so the template/page-layout import is where the reconciliation between Figma and the known code-based design system actually happens and delivers value.

### Opinionated Tooling Rule (New — Not Yet in the BRD Doc)
- If a design system lives in code (GitHub) and Figma → use design system import (DSI) to bring in components.
- If a design system lives only in Figma → default to importing from Figma and attempt to construct the atomic components from there.
- Zach flagged this rule isn't currently written into the BRD and committed to adding it.
- **Gap surfaced, unresolved**: if the design system only exists in Figma, there's no defined path yet for how those components eventually get created in code. Karl pushed on this directly; Zach acknowledged it hadn't been considered and needs follow-up (possibly AI-generated code, or Figma's own code-generation capability — raised but not resolved).

### Karl's Restated Mental Model (Confirmed Correct by Zach)
1. Contentful knows the design system because it was imported from GitHub/code.
2. Given a Figma composition, Contentful recognizes which pieces match known components ("that's a this, that's a this...") and flags anything unrecognized ("total gobbledygook") for the customer to correct/clarify.
3. From the recognized (and corrected) set, Contentful assembles a template.
4. If a Figma design uses components with no code equivalent, the customer needs to create them in code (or change the design) — Contentful can't fabricate primitives that don't exist.
- Zach: "That's a hundred [percent]... that's the biggest value-add in the workflow."

### Two Figma User Populations (Jeff Gabriel / Alex Wood Framing)
- Spectrum: (a) "mirror with more buttons" — messy/disorganized but pretty, wants Contentful to "make it real"; (b) rigorous, instance-specific, structured design-system users where the mapping to code/Contentful becomes mechanical.
- Alex Wood asked directly whether Zach has population data on which group is bigger. Zach: no hard numbers — assumption is built on ICP/large-enterprise norms (everything handed to dev pixel-perfect), not validated research.
- Karl countered by channeling Denise Stokowski's research: zero exceptions in her customer conversations — every customer says they need Figma import, regardless of how disciplined their Figma usage is.
- Jeff's distinction still stands as a separate, more specific question: is the ask "import my rigorous, explicit design system" (a small, specific population) vs. "reproduce this screenshot for me" (AI inferring intent, a fundamentally different product)? Team explicitly agreed the integration is tilted toward the structured/disciplined population — unstructured Figma work won't succeed because Contentful lacks primitives to build from.
- Jeff connected this to a broader point: defining "what does success look like" matters because it's highly dependent on how structured the source Figma file is (drew an analogy to a vague "just make me money" agent prompt as an uninteresting problem to solve).

### Instances/Pages vs. Templates (Alex Wood's Question)
- Alex asked whether the priority is about recognizing/importing templates vs. importing page instances built from a template.
- Zach: no data on which is more important; his working assumption (to be resolved at the PRD level) is that recognizing and importing a template is more valuable since it's reusable across pages. A later imported Figma page could then be matched against an existing recognized template.

### The Figma↔Code↔Contentful "Triangle" / Business Case Framing
- Karl: the underlying business case is that Contentful's value is a data model built on code components; without code components, Contentful can only assemble from existing smaller code components — nothing more.
- This implies a three-way ("triangle") relationship needs to work holistically: Figma, code, and Contentful all need to speak to each other, which may mean pointing customers toward parallel code-generation work (e.g., via Claude Code) alongside the Contentful-side workflow.
- Zach: because XO hasn't reached GA, the team can't yet fully reconcile hard business value for this priority. Working assumption instead: full XO value requires the Contentful/Code/Figma triad to be cohesive — treated for now as closer to a qualitative "table stakes" argument than a quantified ROI case.

### Content Import From Figma (Lower Priority / Future Milestone)
- Confirmed as a lower-value job-to-be-done relative to template/page import, but not zero — some signal surfaced during Google Docs Integration discovery of customers wanting to bring content in from Figma. Small percentage of the customers spoken to actually wanted this specifically from Figma (vs. other sources).
- Karl: intuitively lower-priority — it would be "incredibly weird" to gate Google-Docs-style content import behind Figma specifically, since Figma isn't built for content the way Google Docs is. Notes this ask is often idiosyncratic/team-specific (e.g., Contentful's own web team, who like doing content work in Figma) rather than the 90% case.
- Valuable adjacent idea (not primary content-import): pairing a Figma template import with Scott Rouse's widget to preview a template populated with real/existing Contentful content — lets a designer see what a template looks like with actual text without needing to author it in Figma. Both Karl and Zach agreed this has real value; content still flows one direction (Contentful → Figma preview), not composed in Figma.
- Zach's overall read: worth revisiting via a combination of Scott's widget + the Drive Integration app patterns, but scoped as a later milestone/phase for this project, not top priority now.

### Is Figma Becoming a Publishing Competitor?
- Zach's take: Figma is closing the gap but isn't yet trying to become a publisher/distribution channel for front-end code to arbitrary channels — may get there eventually, but not the current trajectory.
- Contentful's stated positioning (reiterated via the Drive Integration app analogy): let customers keep doing design work where they already do it, then act as the stage-gate to publish, combined with Contentful's other differentiators (personalization, targeting the right content to the right customer) that a pure design-export tool doesn't offer.
- Karl agreed this resonates, and reframed the real competitive worry as AI-coding tools (e.g., Claude Code) letting marketers bypass structured design/publishing entirely ("just ask Claude Code to rewrite the website"). Positioned Figma and Contentful as currently aligned against that outcome, while noting Figma could still pivot to compete directly and needs to be watched.

### Preceding Mobile/XO Discussion (Niko Berry, Related Context Only)
- Niko's mobile business case: (1) deeper value realization for existing Contentful customers via mobile use of Contentful (potential upsell via additional spaces), and (2) competitive win-rate — team has seen a couple of lost deals tied to a weak mobile story.
- Karl found the argument directionally strong but wanted it backed by external market data, not just internal signal, especially before committing to "a big-ass investment in Preview" — asked for clarity on what specific outcome (market share, deal wins) that investment buys.
- Jeff Gabriel raised a scoping question relevant to any future previewer work (including Figma-adjacent preview): most mobile apps today are built with cross-platform frameworks (TypeScript/HTML-based) rather than native Android/Swift, so a "native app" claim from a customer may really just be an aspect-ratio variant of a web previewer — worth explicit research before deciding what kind of previewer/tech to target and build for.

## Customer Signals

- Zero exceptions in Denise Stokowski's customer research: every customer conversation has surfaced a stated need for Figma import, regardless of how structured their Figma usage is.
- Large-enterprise ICP norms (Zach's working assumption, not yet validated with data): design work is expected to be handed to the dev team pixel-perfect and ready to go, which is why the integration is tilted toward structured/disciplined Figma usage rather than freeform "make this pretty" usage.
- A small percentage of customers specifically want content imported from Figma (most content-import demand, per the Google Docs Integration discovery, points to other sources like Google Docs) — but pairing a Figma template with real existing content (via Scott's widget) resonated as valuable for previewing templates with real text.
- Contentful's own web team is a real-world example of the "idiosyncratic" content-from-Figma ask (Karl's "Emacs"/internal team reference) — reinforces that this is a real but non-majority use case.
- Lost deals cited (Niko, mobile segment) tied to a perceived weak mobile story — separate from Figma but surfaced in the same call as a related XO investment/business-case discussion.

## Requirements

- BRD needs an explicit, documented tooling-selection rule: design system in code+Figma → use design system import (DSI); design system only in Figma → default to Figma import and construct atomic components from there. (Not yet written into the document — action for Zach.)
- Core workflow to support: recognize known (code-derived) components within an imported Figma template/page composition, flag unrecognized elements for customer correction, and assemble/structure an XO template from the recognized + corrected set — same mechanism should apply whether importing a template or a page layout.
- Needs a defined resolution path for Figma-only design systems that currently have no components in code (currently an open gap, not just a documented decision).
- Sequencing decision needed at the PRD level: whether template recognition/import or page-instance import is the higher-priority entry point (current working assumption: templates first, since they're reusable across pages).
- Content-from-Figma import explicitly out of scope for this phase/milestone; scope a future milestone instead, potentially combined with Scott Rouse's widget and Drive Integration app patterns.
- Template-preview-with-real-content pairing (Figma import + Scott's widget) flagged as a valuable near-term idea worth scoping, distinct from full content import.
- No bidirectional sync back to Figma (Contentful changes do not propagate back to the Figma file) — confirmed explicitly out of scope; a possible future/separate discussion, potentially adjacent to Scott's app.

## Decisions

- **Confirmed #1 Figma integration priority**: recognize and import a Figma template or page layout, map it to the customer's known design system, and recreate it as a guardrailed, assemblable XO page. This is the workflow the BRD should center on.
- **Tooling rule adopted**: design system in code (GitHub) + Figma → use design system import; design system only in Figma → default to Figma-based import/construction of atomic components. To be added explicitly to the BRD.
- **Content import from Figma deprioritized** to a future milestone/phase — not covered in this BRD's initial scope.
- **No reverse sync to Figma** (Contentful → Figma) planned; explicitly out of scope for now.
- **Figma competitive stance held**: continue treating Figma as a design-of-record partner, not a publishing competitor, per Zach's read of current market signals; reposition Contentful's differentiation around being the stage-gate to publish plus personalization/targeting, rather than treating Figma as an existential threat right now.
- Business-case framing for this priority: full XO value is assumed to require a cohesive Contentful/Code/Figma triad; hard ROI/market-sizing evidence isn't reconcilable yet pre-XO-GA, so this stands for now as a qualitative "table stakes" argument rather than a quantified case.

## Open Questions

- How does a Figma-only design system (no code equivalent) ever get created in code? Is this AI-generated code, Figma's own code-generation capability, or something else? (Karl raised; Zach flagged as an unaddressed gap.)
- What is the actual population split between highly structured/disciplined Figma users and loose/"mirror with more buttons" Figma users, and how does that affect the realistic hit rate of an automated "push a button" import experience? (Alex Wood asked; no data yet.)
- Is template recognition/import or page-instance import the higher-priority entry point for the workflow? (Alex Wood asked; Zach's working assumption is templates first, to be resolved at the PRD level.)
- Should Contentful build/target a specific cross-platform (TypeScript/HTML-based) previewer technology for mobile, and if so, which is the most-used vendor/tech to target? Is an aspect-ratio-adjusted web previewer sufficient, or does mobile require importing a genuinely different component set? (Jeff Gabriel, from the preceding mobile segment — relevant if Figma/Preview investment scope expands to mobile.)
- What specific, backed-up outcome does a larger Preview investment buy (market share %, deal win rate, etc.)? (Karl's ask, from the preceding mobile segment — not yet substantiated with external market data.)
- Is Figma trending toward becoming a direct publishing/distribution competitor over the longer term, beyond its current design-of-record role? (Raised and partially addressed for now; flagged as something to keep watching.)

## Action Items

### Zach
- [ ] Add the opinionated tooling-selection rule (design system in code+Figma → design system import; Figma-only → Figma import) explicitly into the Figma Integration BRD document.
- [ ] Think through and propose a resolution for the gap: how a Figma-only design system eventually gets created in/mapped to code.
- [ ] Respond to Karl's outstanding written comments on the BRD document and continue the review async.
- [ ] Scope, at the PRD level, whether template recognition or page-instance import should be the primary entry point for the import workflow.

## Links and Source References

- Raw transcript: [`sources/2026-07-20-figma-integration-final-brd-review-transcript.md`](../../sources/2026-07-20-figma-integration-final-brd-review-transcript.md)
- Related: [Karl BRD 1-Pager Reviews — July 1 2026](2026-07-01-karl-brd-1-pager-reviews.md) (Karl's earlier P0/must-have confirmation and the templates/atomic-components/content-and-structure three-workflow framing)
- Related: [Figma Integration Sync with Denise Stokowski — June 23 2026](2026-06-23-figma-integration-denise.md) (BRD phasing strategy, component mapping POC, design tokens open question)
- Related: [Figma Widget Sync with Scott Rouse — July 6 2026](2026-07-06-figma-widget-scott-rouse.md) (Scott's widget referenced here as the content-preview pairing candidate)
- Related: [Brand Guardian Opportunity Sizing & Figma Integration Check-in — July 13 2026](2026-07-13-james-brand-guardian-opportunity-sizing.md) (most recent prior Figma Integration check-in before this review)
