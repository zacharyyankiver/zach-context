---
title: "Clorox / Electro UDS Discovery Call — Design System Import & Experience Orchestration"
date: 2026-08-28
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Michael Pineiro, Tyler Collins, Ryun Song, Kerry Stivaletti, Charlotte Wagner, James de Jesus, Ross Goodman, Matthew Madrone]
customers: [Clorox, Electro, Burt's Bees]
topics: [Design System Import, ExO]
status: processed
confidence: high
---

# Clorox / Electro UDS Discovery Call — Design System Import & Experience Orchestration

## Executive Summary
- Customer discovery/demo call with Clorox's internal agency "Electro" (technology team responsible for all Clorox consumer brand sites, ~12-13 spaces and growing) about how their in-progress Universal Design System (UDS) will integrate with Contentful's Design System Import (DSI) tool and Experience Orchestration (ExO).
- Electro is ~two-thirds through migrating legacy WordPress sites to Next.js on Contentful, and is standing up a shared/global component library (their design system lives as its own private GitHub package, not a monorepo) to reduce front-end component duplication across brand sites (Clorox.com, Burt's Bees, etc.).
- Zach and Michael Pineiro walked through how DSI works end-to-end: a CLI/TUI tool parses component code via AST to derive each component's prop API, then an agentic step classifies props as content vs. design vs. slots, producing a "Component Descriptor Format" (CDF) JSON that Experience Orchestration consumes to represent components, composite components, and templates.
- Key technical Q&A covered: components can be imported at any granularity (atomic vs. composed/"facade" components) and re-imported repeatedly; imports happen at the space-environment level, with a feature called **UI Libraries** (not "Collections" — Tyler corrected his own misstatement) enabling sharing/duplicating an imported design system across multiple space environments from a core space; personalization/experimentation decisions happen server-side at the API layer in ExO (vs. legacy client-side SDK-based personalization), which is compatible with build-time pre-rendering but forfeits personalization benefits if fully static.
- Michael gave Clorox concrete feedback on their submitted components: recommend importing only higher-level "renderable"/facade components (e.g., wrapping an accordion's actual rendered panel) rather than every low-level implementation sub-component, to reduce manual cleanup needed during import. Ross confirmed Electro already refactored toward an atoms/molecules distinction and asked for documentation on the recommended pattern.
- Clorox's biggest open concern is retrofitting: how to introduce ExO-style structured components/templates into their existing page-by-page content models without a clear playbook, and what level of effort/budget that requires — Contentful (Kerry/Charlotte) committed to loop in the Experience Orchestration Upgrade program (led by "Constantine," EU-based) and Professional Services for follow-up, and to invite Clorox to an upcoming ExO beta in the next few months.

## Key Context
- Attendees — Contentful: Zach Yankiver (PM, Applied AI Solutions / DSI owner), Michael Pineiro (engineer, DSI), Tyler Collins (technical lead, ExO), Ryun Song (engineer, DSI), Kerry Stivaletti (sales), Charlotte Wagner (CSM for Clorox). Clorox/Electro: James de Jesus (head of Electro tech team), Ross Goodman (lead front-end dev, de facto design-system PM), Matthew Madrone (senior technical lead, e-comm replatforming).
- Zach flagged upfront that no content-modeling/ExO subject-matter expert from Contentful could be added to this call on short notice; offered to follow up with answers or schedule a dedicated follow-up call if gaps surfaced (they did — see Open Questions/retrofit guidance).
- Electro's design system is a private, published GitHub package (not a monorepo) — confirmed as compatible with the DSI import flow, which is designed to require minimal restructuring of an existing well-organized (props-at-the-component-level) codebase.
- ExO entities (components, design tokens, templates, experiences) live in the same space-environment-scoped database/records as regular content entries/assets and follow the same draft/publish lifecycle (draft = Management API only, published = Delivery API).

## Customer Signals
- Clorox: "the bar for me is so low, just like I want to see how it works" (Ross) — strong latent interest but skepticism until they see the DSI import actually run; found the demo/architecture explanation "compelling" and clarifying for a gap they'd been struggling to solve (blog posts/promotional landing pages currently handled via "annoyingly complex" custom parsing code that's hard to maintain and hard for content creators to visualize).
- Their design system was recently refactored toward atoms/molecules; they explicitly want documentation on Contentful's recommended import granularity pattern (facade/renderable-component-only) to align their code structure proactively.
- James de Jesus is actively thinking about retrofit cost/budget/maintenance-plan implications for migrating existing page-to-page models into the new ExO structure, and sees Burt's Bees (a newer, less-legacy site) as an opportunity to build "right" from the start rather than retrofit later.

## Requirements
- DSI must support importing components at multiple nesting levels (atomic and composed) within the same design system, and support re-import without being "carved in stone."
- Import/sharing granularity needs to work at the space-environment level, with a mechanism (UI Libraries) to propagate an imported/core design system across many space environments (Clorox anticipates ~12-13+ spaces).
- Documentation/best-practice guidance is needed on structuring components (facade pattern for renderable vs. implementation sub-components) to minimize manual JSON cleanup after import.

## Decisions
- None binding; Contentful team agreed to send Clorox documentation on the facade/renderable-component import pattern and to coordinate a follow-up with the Experience Orchestration Upgrade program lead ("Constantine," EU timezone) plus Professional Services regarding content-model retrofit guidance.

## Open Questions
- What is the recommended migration path/level-of-effort for retrofitting an existing page-by-page content model into ExO's component/template structure — no established playbook yet; Contentful team (Kerry/Charlotte) to follow up, drawing on learnings from another consumer-org customer currently going through ExO.
- Whether/when Clorox wants a live CLI/TUI demo of the DSI import process itself (skipped in this call due to time — the agentic steps take a while to run).
- Timeline/fit for connecting Clorox with the ExO beta (available "in the next few months" per Charlotte).

## Action Items
- **Zach**: Connect Charlotte/Clorox with "Constantine" (EU-based, ExO Upgrade program lead) to discuss content-model retrofit approach; help coordinate timing given EU/US overlap.
- **Michael Pineiro**: Send Clorox documentation on the atoms/molecules/facade component-structuring best practice discussed on the call.
- **Charlotte Wagner**: Sign Clorox up for the upcoming Experience Orchestration beta and loop in Professional Services on retrofit options.

## Links And Source References
- Raw transcript: `applied-ai-solutions/sources/2026-08-28-clorox-uds-discussion-transcript.txt`
