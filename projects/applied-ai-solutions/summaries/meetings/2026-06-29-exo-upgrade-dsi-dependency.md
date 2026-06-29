---
title: "ExO Upgrade DSI Dependency"
date: 2026-06-29
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Christian Bieneck, Konstantin Shtondenko]
customers: []
topics: [design-system-import, exo-upgrade, migration, coded-components, github-integration, composite-components, figma-integration]
status: processed
confidence: high
---

# ExO Upgrade DSI Dependency

## Executive Summary

An informal alignment call between the DSI team (Zach) and the ExO migration/upgrade team (Christian Bieneck, Konstantin Shtondenko) surfaced a **critical product gap**: the current DSI tool produces atomic-level coded components from design systems, which is close to "dead in the water" for ExO **upgrade/migration** use cases. Migration customers need template-level and composite coded components (hero banners, page templates, dynamic layouts with JavaScript behavior), not just atomic atoms (buttons, inputs). The proposed path forward is extending the DSI pipeline to also ingest the **front-end repo** alongside the design system repo, enabling top-down component inference.

## Key Context

### Current DSI State
- CLI workflow: point to local design system path → extract component list → convert to JSON → AI assigns component types → validate → import to XO; component selection during import
- UI workflow (newer): file picker to upload JSON directly into XO UI
- GitHub integration (in progress): pull component library directly from GitHub instead of local path; also accessing design tokens
- Next planned: Agents API replaces bring-your-own-LLM; legal clearance already obtained for GitHub App access to customer front-end code

### The Gap: Atomic vs. Template-Level Components
- DSI currently reflects design system structure 1:1 → atomic components (buttons, inputs, etc.)
- **Net-new / static pages**: atomic approach is defensible (start bottom-up, compose in XO)
- **Migration / upgrade use case**: customers already have a working front end with composed pages; they need **template-level coded components** (hero banners, page templates, dynamic pages with JS behavior)
- XO cannot represent JavaScript behavior logic natively → that *must* live as a coded component
- Christian's framing: most of the real web (blog posts, PDPs, eCommerce) will not be served by pure atomic design system import. Only static landing pages benefit today.
- Konstantin's framing: "Distribution things give you reach but not impact. This is an impact thing."

### Why Current Approach Misses Migration
- Design systems expose atomic primitives; composed pages live in the front-end application
- DSI tool is "skewed towards finding things like button" — not page templates, layouts, dynamic pages
- Migration customers want a `HeroBanner` coded component, not `Button + LeftSection + Layout` separately
- The right direction for migration is **top-down**: start from the CDA response shape → identify top-level page components → decompose downward (rather than the bottom-up design system approach)

### Proposed Path: Dual-Repo Input
- Input 1: design system repo path (already have this)
- Input 2: front-end repo path that *uses* those components
- With both: infer composite/template structure, understand which atomic components compose into which templates
- Konstantin confirmed: even a local CLI-only version (no GitHub integration required) would be "golden"
- Christian believes this is an extension of existing pipeline, not a net-new rebuild — same analysis approach, different entry point

### Figma Integration Context
- Zach noted Figma integration BRD is in progress and was intended to help infer template structure from Figma designs + GitHub component knowledge
- Christian/Konstantin: Figma is still in BRD cycle; upgrade is already top priority — Figma path is too slow for the migration timeline

## Customer Signals

- **ExO pilot upgrades** (Konstantin's team): atomic components from DSI do not translate to usable coded components for migration; effectively blocking
- **General web customers**: any site with JS-driven behavior (modals, dynamic pages, React interactivity) cannot be represented through pure design system atomics

## Requirements

- DSI pipeline must accept a front-end repo path in addition to a design system path
- From those two inputs: infer template-level / composite coded components that reflect how the customer's front end is actually structured
- This does not require GitHub integration — local CLI execution against two local repo paths is sufficient to unblock
- Output should represent the **top-level page component hierarchy**, not just atomic design system primitives

## Decisions

- This work should take priority over most M2 scope for the DSI team
- Zach will add a proposal to the opportunity pipeline to get resources formally assigned
- Tyler Collins (staff engineer) to be looped in to think through solution architecture
- Mitch to be looped in when back from PTO (has transcript access)
- Follow-up call to be scheduled with Mitch + Tyler + Christian + Konstantin

## Open Questions

- How do we parse a front-end repo to correctly identify template-level vs. atomic components?
- What is the right heuristic for inferring composites from a React entry-point page (Christian's AST suggestion)?
- Will this be scoped as an extension of the existing CLI pipeline or as a new capability alongside it?
- How does this intersect with the Figma integration BRD — can Figma serve as a validation layer rather than the primary signal?
- What written requirements doc will Konstantin share, and what timeline?

## Action Items

- [ ] **Zach**: Add composite/template component work to opportunity pipeline to get resources assigned
- [ ] **Zach**: Schedule follow-up call with Mitch + Tyler Collins + Christian + Konstantin
- [ ] **Zach**: Loop in Tyler Collins now to start thinking through the solution architecture
- [ ] **Konstantin** *(not Zach-owned)*: Write high-level doc on gaps encountered in pilot upgrades
- [ ] **Christian** *(not Zach-owned)*: Contribute conceptual limitations of XO/EXO to Konstantin's doc

## Links And Source References

- Raw transcript: [`sources/2026-06-29-exo-upgrade-dsi-dependency-transcript.md`](../../sources/2026-06-29-exo-upgrade-dsi-dependency-transcript.md)
- Related meeting — Zach/Stephen 1:1 (DSI agent architecture, Agents API): [`summaries/meetings/2026-06-17-zach-stephen-1-1.md`](./2026-06-17-zach-stephen-1-1.md)
- Related meeting — Figma integration sync with Denise: [`summaries/meetings/2026-06-23-figma-integration-denise.md`](./2026-06-23-figma-integration-denise.md)
- Related meeting — DSI legal review M2: [`summaries/meetings/2026-06-29-dsi-legal-review-m2.md`](./2026-06-29-dsi-legal-review-m2.md)
