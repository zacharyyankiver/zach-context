---
title: "Karl BRD 1-Pager Reviews"
date: 2026-07-01
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Karl Rumelhart", "Andrew Westgard", "Denise Stokowski", "Alex Wood"]
customers: []
topics: ["brand-audit", "brand-voice", "figma-integration", "brd", "prioritization", "context-platform", "connected-agents"]
status: processed
confidence: high
---

# Karl BRD 1-Pager Reviews

## Executive Summary

Karl reviewed two one-pagers with Zach, Denise, and Alex Wood (Andrew Westgard also attended; Ben was out): the **Brand Voice/Guidelines BRD** (Zach) and the **Figma Integration BRD** (Denise). On brand, Karl greenlit narrowing the BRD scope to **tone-of-voice only** (deferring visual/logo/design-system brand), contingent on Zach confirming that's a viable standalone product. On Figma, Karl confirmed it's an **absolute must-have / P0** — "the child of the Google Drive integration and the GitHub integration" — and asked for a documentation-first approach (write the designer-facing workflow narrative before building) to cut through workflow ambiguity. This is the "Carl meeting on July 1" flagged as upcoming in the 2026-06-30 Alex/Zach 1:1 and Brand BRD prep summaries.

## Key Context

### Brand Voice/Guidelines BRD — Scope Narrowing
- Karl's opening challenge: brand isn't one thing — multiple brands, markets, languages, and guideline *types* (written voice, visual/image, logo, design-system) may all vary independently or in sync.
- Alex Wood: prioritize what Contentful can directly help customers *vary* inside the system — text creation / tone-of-voice — before broader things like images/design-system rules ("experience" guidelines, e.g., unwritten color-combination rules) which AI can likely infer rather than needing exhaustive manual codification.
- Zach's framing held up well: proactive (capture context as customers integrate DAM/Figma/other tooling) vs. reactive (flag drift as content/visuals are edited); Karl explicitly validated this reactive/proactive split later.
- Campaign-specific brand guidance (Zach's 4th of July example) resonated strongly with Karl — reinforced that "which guideline applies" is not always obvious for a given piece of content.

### Karl's "Full Context" Model for Brand
Karl articulated a reusable pattern: context = (1) the guideline artifact itself, (2) the relationship of content to that guideline, (3) the assessment of whether content complies. He explicitly connected this to the parallel **regulatory/compliance BRD** (Alex Wake's) — sees an opportunity to develop a shared context model that generalizes across brand, claims/legal, and compliance. Zach flagged compliance carries materially more risk and needs higher-confidence governance than brand.

### Standalone Agent vs. Embedded Governance
Alex Wood pushed on the "why": scaling marketing requires trust/learning, not just more reviewers. Question raised: should brand governance live inside the content-ops agent, or be a standalone agent/app with its own governance boundary and a trust-building scoring model (start reviewing everything → over time only review flagged items)? Zach confirmed his mental model: standalone agent + dashboard surface, prioritized flagged-content queue, human-in-the-loop review, feeding a continuous-learning pipeline, offering suggestions (not just flags).

### Two Distinct Capabilities (Karl's Split)
Karl separated: (1) managing what a brand voice *is* + applying/scoring/improving content against it, vs. (2) managing *what content should be associated with* which voice (governance/application layer). Narrowing to voice-only lets the team invest real thought into (2), which Karl frames as the harder, more valuable part — governance leverages existing platform primitives (releases, personalization, content types).

### Competitive/Partnership Reference
Denise raised **Ditto Words** (content design system company) as an analog — audits UX copy against voice, scrapes GitHub/product to draft a content design system. Contentful's stated advantage: brand/voice context is largely already captured in existing structured content, vs. building a scraper from scratch. Raised as a possible partnership angle (e.g., via Adam) rather than pure build.

### Brand MCP / Upstream Creation
Alex Wood: customers using external tools (Claude, etc.) keep brand context scattered across docs/skills — opportunity for a **brand MCP** providing structured context to external creation flows, plus getting Contentful "further upstream" (e.g., reviewing a Google Doc for brand alignment before it even reaches Contentful). Zach: long-term MCP, short-term achievable via meta-prompting / a brand-alignment skill for external creation.

### Right to Win — Publishing Stage-Gate
Karl's thought experiment: if you can assess brand at any time, why wait until the last minute pre-publish? Zach's counter (Karl agreed): Contentful's Right to Win is *being* the publishing stage-gate before distribution — a final pre-publish check is still a differentiator on top of continuous checks. Karl reframed: the final gate likely checks a "validated" flag set earlier rather than re-running a live agent.

### Figma Integration — Three Workflows (Alex Wood's Framing, Confirmed by Denise)
1. **Atomic components** — composing atomic Figma components, wanting Contentful to recreate without a developer. Lower priority — increasingly cheap for developers to hand-code.
2. **Templates / page layouts** — assembling higher-order structure (e.g., new landing page). Higher-stakes (CMO-level review). Denise and Alex both lean toward starting here.
3. **Structure + content together ("experience")** — content populated into the structure. Builds on (2), so sequenced after it.

### The Figma↔Code↔Contentful "Triangle"
- Component identity is *assumed* safe when built in code and imported, but Denise: not universally true yet that the Figma↔Contentful component mapping is clear — "the gap is closing."
- Existing partial mapping: code→Contentful (via XO's code-import). Open question: does that reliably map back to Figma — i.e., can the third edge of the triangle (Figma↔Code) be closed, or is it a separate problem? Alex: this mapping work is part of the integration itself.
- "Devils in the details" already surfaced in Scott's plugin — smoothness of mapping depends on Figma being used the "right" way (proper variables/packaging).
- Design freedom that's informally annotated in Figma comments (e.g., "any approved color as background") isn't formally codified there — needs to get codified in Contentful when building the template, since Figma isn't "builder with governed freedom."
- Net-new/unmapped components on either side raise a reconciliation-workflow question Contentful needs to define a role in.

### Product Insights / Customer Signal (Figma)
- Denise referenced a Product Insights Agent (built by Alex's team) showing multiple customers already trying to self-build Figma→Contentful pipelines, across all customer segments — biggest value still concentrated in enterprise (mature design systems, many brands/pages, Figma as exploratory canvas).
- Alex's hypothesis (partially confirmed): "Figma-to-code" demand skews smaller customers; "Figma-into-our-system" demand skews larger/more mature — and the latter is squarely Contentful's lane, especially as Figma itself invests heavily in Figma-to-code (Code Connect, new "code layer" beta this month — Denise + Deb both applied for early access).

### Documentation-First Ask
Karl: workflow ambiguity ("is it about linking components? templates? all of it?") means the team should write the designer-facing workflow documentation ("write the press release") first, walking through 2-3 concrete designer workflows given Figma + XO, before continuing to build/spec. Zach reframed this as needing an explicit point of view on the designer persona and where Contentful intentionally draws the line vs. Figma ("we're not trying to be Figma").

## Customer Signals

- Multiple customers (across all segments, concentrated in enterprise) are already self-building Figma→Contentful pipelines — validated via Alex's team's Product Insights Agent output.
- Design Partner Program: content-import/mapping (Drive-integration-style) has come up as a related need alongside Figma structure import.
- Tammet-style designer/developer component-naming translation gap (documented in the 2026-06-23 Figma summary) remains a relevant open mapping challenge, referenced implicitly via the "triangle" discussion.

## Requirements

### Brand Voice BRD
- Support tone-of-voice as the initial and primary scope; explicitly out of scope for v1: visual/image guidelines, logo guidelines, design-system-level brand rules.
- Must still correctly handle multiple tones/voices where they legitimately vary by brand, market, or language, even within the narrowed voice-only scope.
- Governance/application layer (what content should be in what voice, where guidance applies) should leverage existing platform primitives: releases, personalization, content model/content types.
- Standalone brand agent + dashboard/app surface for flagged content, prioritized queue, human-in-the-loop review, continuous-learning feedback loop, and suggestion generation (not just flagging).
- Publishing-stage-gate check (pre-distribution) as a discrete, valuable checkpoint distinct from earlier/continuous checks.

### Figma Integration BRD
- Sequence: templates/page-layout structure first, atomic components lower priority (cheap to hand-code today), content+structure ("experience") layer builds on templates.
- Needs an explicit, documented mapping/workflow model closing the Figma↔Code↔Contentful "triangle," including handling for informally-annotated design freedom and net-new/unmapped components.
- Needs written designer-workflow documentation (2-3 concrete flows) before further build/spec work, per Karl's ask.
- P0/P1/P2 prioritization ordering across the full set of Figma+XO usage patterns, from lightest-weight (components-only) to full ideation/review workflows.

## Decisions

- **Brand BRD scope narrowed to tone-of-voice only**, pending Zach's due-diligence confirmation that this is a viable standalone product (Karl: "better to go deeper in one than lightweight across a bunch"). If not viable standalone, scope must expand.
- **Figma integration confirmed as P0/must-have** — "our triad" alongside Google Drive integration and GitHub integration.
- Brand and regulatory/compliance BRDs should be modeled with a similar/shared context pattern (guideline artifact + content relationship + compliance assessment) per Karl's framing — not a merged BRD, but intentionally parallel structure.
- Templates/page-layout is the agreed starting point within the Figma integration's three workflows (atomic components / templates / content+structure).

## Open Questions

- Does tone-of-voice-only constitute a viable standalone product, or does the BRD need to expand scope to be viable? (Zach to confirm via due diligence.)
- How should multi-brand / multi-market / multi-language voice variation be modeled once in scope?
- Should brand governance be a standalone agent with its own trust/scoring model, or embedded in the content-ops agent? (Leaning standalone per Zach, not fully resolved.)
- Build vs. partner (e.g., Ditto Words) for brand-voice audit/generation tooling?
- How solid is the current Figma↔Contentful component mapping in practice, and can it reliably close the loop back to Figma (the third triangle edge), or is that a separate, harder problem?
- What is the actual reconciliation workflow when a Figma design has no Contentful equivalent (net-new component/pattern), or when design freedom is only informally annotated in Figma?
- Final P0/P1/P2 ordering across all Figma+XO usage patterns.

## Action Items

### Zach
- [ ] Confirm via due diligence whether a tone-of-voice-only scope (excluding visual/logo/design-system brand) is a viable standalone product for the Brand Voice BRD; expand scope if not.
- [ ] Send Karl written feedback request follow-up / incorporate any feedback Karl sends on the one-pagers.

## Links and Source References

- Raw transcript: [`sources/2026-07-01-karl-brd-1-pager-reviews-transcript.md`](../../sources/2026-07-01-karl-brd-1-pager-reviews-transcript.md)
- Flagged as upcoming in: [Alex / Zach 1:1 — June 30 2026](2026-06-30-alex-1-1.md) ("Carl meeting on July 1 for Figma integration + brand audit scope prioritization")
- Related: [Alex / Zach — Brand Audit & Context Platform BRD — June 30 2026](2026-06-30-alex-brand-audit-context-platform.md)
- Related: [Alex Wood / Zach — Brand BRD Prep — June 30 2026](2026-06-30-alex-wood-brand-brd-prep.md)
- Related: [Sukanija DM — Brand Audit Style Guides — June 29 2026](2026-06-29-sukanija-brand-audit-style-guides.md)
- Related: [Figma Integration Sync with Denise Stokowski — June 23 2026](2026-06-23-figma-integration-denise.md)
- Competitive reference: Ditto Words (content design system / UX copy audit tool)
