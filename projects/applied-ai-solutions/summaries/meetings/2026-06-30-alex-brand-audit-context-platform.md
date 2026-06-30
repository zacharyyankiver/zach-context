---
title: "Alex / Zach — Brand Audit & Context Platform BRD"
date: 2026-06-30
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zach Yankiver, Alex Wake]
customers: []
topics: [brand-audit, context-platform, design-system-import, figma-integration, google-docs-import, marketing-context, experience-orchestration]
status: processed
confidence: medium
---

# Alex / Zach — Brand Audit & Context Platform BRD

## Executive Summary

Alex is building a Context Platform BRD that maps what context agents need to perform well across key opportunities: localization, brand audit, and content operations. He asked Zach to clarify what useful context might come from Design System Import (DSI) and Google Docs Import. Key finding: DSI context is largely redundant once entities are in Contentful; the real context opportunity is in **Figma (brand guidelines, campaign elements)** and **Google Docs (campaign briefs with KPIs, messaging, customer journey data)**. A touchpoint idea emerged — prompt users at template-import time to codify brand rules as persistent context.

## Key Context

### Context Platform BRD — Alex's framing
- Alex is mapping context types needed per agent opportunity: localization, brand audit, content operations, experience generation.
- Theory: agents need specific, company-specific context to produce high-quality, accurate outputs.
- Localization example: glossary of terms, translation memory, brand guidelines, market-specific rules — all must be available to the translation agent.

### Design System Import → Contentful entities are the context
- DSI maps coded components (GitHub) + composite/design components (Figma) into Contentful XO entities.
- Once migrated, Contentful entities are the source of truth — **no separate context store needed for DSI artifacts**.
- Fonts, color schemes, design tokens → mapped into Contentful via DSI. No need to duplicate as marketing context.
- Figma adds value at the **brand guideline level** (not just the design system import level):
  - Campaign-specific brand elements (e.g., July 4th hero banners — red/white/blue) live in Figma but aren't part of the permanent design system.
  - These are candidates for brand context, distinct from the component library.

### Touchpoint idea — capture brand rules at template-import time
- When a designer imports a blog-page template from Figma into XO, surface a prompt: *"Do you want to capture this as brand context for how all blog pages should look/feel going forward?"*
- This captures unspoken brand rules (structure, color, tone) that guardrails in EXO templates don't fully encode.
- Persisted context benefits future users creating new blog posts — the agent already knows the style expectations.
- Agreed this belongs more in the **XO agent layer** than in DSI itself.

### Google Docs Import — rich, underutilized context source
- Google Docs imports are typically **campaign briefs or event planning docs** — collaborative artifacts reviewed by content, marketing, legal before import.
- These contain far more than just mappable content fields:
  - Event theme, KPIs, customer journey, resources, event messaging, fall launch messaging
  - Target keywords (not stored anywhere in the content model today)
  - Instructions/guidelines embedded in the doc for content creators
  - Tone of voice, legal terminology patterns
- Current use: remove copy-paste by mapping doc fields → Contentful entries.
- **Opportunity**: at import time, ask users if they want to persist campaign/event-type context for future use (e.g., pre-filling suggested content for future events of the same type).
- Alex flagged campaign brief docs specifically as "very, very useful" context candidates.

### Experience orchestration relationship
- XO is built from components. Components come from either building in XO or importing via DSI.
- Designers assemble composite components, templates, full page structures → marketers add content on top.
- DSI is the **foundational layer**; context platform sits above it.

## Customer Signals

None directly in this conversation (internal strategy discussion).

## Requirements

- **Context Platform BRD** needs to distinguish between:
  1. Context already covered by Contentful entities (DSI output) — don't duplicate.
  2. Brand guideline context from Figma — colors, fonts, tokens, campaign-specific elements.
  3. Campaign brief context from Google Docs — KPIs, messaging, keywords, customer journey, legal terms.
- **Touchpoint design**: at template import or Google Doc import, offer to capture brand/campaign context for future agent use.
- **No second source of truth** for DSI artifacts — read from Contentful entities, not a parallel context store.

## Decisions

- DSI does **not** need its own context store — Contentful entities serve that role.
- Figma integration's context value is at the **brand/campaign level**, not the component-mapping level.
- Google Docs import is a high-value context capture touchpoint for campaign briefs.
- Brand-rule capture at template-creation time is an **XO agent concern**, not a DSI concern.

## Open Questions

- Which specific Google Doc examples best illustrate the campaign-brief context opportunity? (Zach to send folder to Alex.)
- Should campaign-specific brand context (e.g., July 4th campaign) be stored separately from evergreen brand guidelines?
- Exact mechanism for the template-import touchpoint — wizard step, async prompt, or post-import suggestion?
- How does the continuous learning pipeline (separate initiative) relate to what's being captured here? Zach flagged these should be distinguished.

## Action Items

- [ ] **Zach** — Share Google Docs folder (campaign/event brief examples) with Alex via Slack so he can identify the best context candidates for the BRD.
- [ ] **Alex** — Incorporate Figma (brand guideline / campaign element context) and Google Docs (campaign brief context) into the Context Platform BRD. Mark DSI entities as already covered by Contentful.
- [ ] **Zach** — One-pager review with Carl (tomorrow, 2026-07-01) — brand audit BRD status.

## Links And Source References

- Raw transcript: `~/personal-context/projects/applied-ai-solutions/sources/2026-06-30-alex-brand-audit-context-platform.txt`
- Related: [Figma Integration Sync with Denise](./2026-06-23-figma-integration-denise.md)
- Related: [Ben 1:1 June 23](./2026-06-23-ben-1-1.md) — Brand Audit BRD rewrite with Prashant context
- Related: [Stage/Merge and Assets Strategy](./2026-06-16-stage-merge-assets.md) — brand audit / AI context overlap
