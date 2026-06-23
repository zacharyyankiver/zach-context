---
title: "Figma Integration Sync with Denise Stokowski"
date: 2026-06-23
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Denise Stokowski", "Adam (last name unknown)", "Carl (last name unknown)", "Stephen Gormley", "Alex Wake", "Scott (last name unknown)", "Tammet (design partner)"]
customers: []
topics: ["figma-integration", "brd", "design-system-import", "brand-audit", "connected-agents", "design-tokens", "xo", "accessibility", "competitor-research"]
status: processed
confidence: medium
---

# Figma Integration Sync with Denise Stokowski

## Executive Summary

Alignment meeting between Zach and Denise on the Figma Integration BRD. Denise is the opportunity owner; Zach is co-owning and providing AI enablement support. The conversation covered BRD framing, phasing strategy, the critical technical POC (component mapping), competitive landscape, and downstream opportunities in brand audit, connected agents, and accessibility compliance. Zach to add Denise to the ecosystem-os GitHub repo and share context; Denise to share her research deck and schedule a one-pager review with Carl.

## Key Context

### Ownership and BRD Framing
- Denise is opportunity owner per Ben; Zach co-owns and is treating it "like his own baby"
- Denise's existing PRD may be too large for one PRD — likely needs to be split
- First section of Denise's PRD likely belongs in BRD context (problem space framing)
- Zach's ecosystem-os repo has Figma Integration opportunity already in the backlog with: strategic fit, competitor research, Michelle's Glean research agent output
- Carl has seen the product collective presentation

### Scott's Widget / Existing Work
- Scott built a Figma-to-Contentful widget (direction: Figma → Contentful, full contact)
- Set up internally so Contentful Marketing can use it as a testbed (bypassed store publishing / AI platform considerations)
- Dev team started playing with it; review session planned next week
- Adam's feedback: UX can improve, but should be done in context of the broader Figma integration view
- Zach framing: this is a POC that piles on — internal contribution model, future executors build on top

### Phasing Strategy (Zach's Lean)
1. **Get the widget over the finish line** (since it already exists)
2. **Full design system flywheel** (XO perspective):
   - Understand what exists in code as components
   - Understand what exists in Figma as composite components / templates
   - Use both as reference to create those composite components/templates in XO
3. **Brand context integration** (later phase): NLP prompt during import → associate with brand guidelines → store as brand context → XO becomes source of truth

### Critical Technical POC: Component Mapping
- The core POC everything else hinges on: mapping Figma components ↔ code components
- Key insight from Tammet (design partner): what a designer calls "one component," a developer calls "two components" — translation gap is real
- Two POC approaches depending on customer maturity:
  - **More mature**: Figma API → read Figma files + component library + design tokens → enumerate composite components/templates
  - **Less mature**: Screenshot-based inference (Stephen Gormley built an agent: website screenshot → infers composite components/templates). Tweak to read Figma files instead
- Need POCs across both maturity levels

### Salesforce / Marketing Cloud Angle
- Both agree: use cases don't fundamentally change with Salesforce context
- What changes: Figma **partnership opportunity** and GTM strategy
- Salesforce angle = "going hard against Adobe" — strong strategic upside
- Denise to get Adam's input tomorrow before finalizing one-pager

### Connected Agents (Later Phase)
- Figma import agent should eventually speak to brand compliance/audit agent
- Goal: verify anything being imported aligns with brand context
- Feeds into Stephen Gormley's connected-agents work (agents talking to agents)
- Not in scope for initial BRD phases but needs to be called out as foundation requirement

### Chorus / Research Context
- Denise used Chorus to find Figma mentions and frequency by customer — useful research signal
- Zach's context skill pulls from Chorus; may have already captured some of this
- Glean may have missed Denise's deck due to sharing permissions — Denise shared on Slack for manual ingest

## Customer Signals

- **Tammet (design partner)**: Highlighted the designer-vs-developer component naming translation gap — one "component" to a designer may be two components in code. This is a fundamental mapping challenge and shapes the POC approach.
- **Chorus data**: Denise observed Figma being mentioned across customer calls with varying frequency — signals customer demand but not yet quantified in this context.

## Requirements

### Confirmed Requirements (from discussion)
- Component mapping between Figma and code component libraries (core POC)
- Support for both mature customers (Figma API) and less mature customers (screenshot-based)
- Design token handling during import: primitive tokens vs. semantic tokens in XO (open question)
- Foundation for connected-agent calls (brand compliance, accessibility, claim audit)

### Likely Requirements (not yet formally captured)
- Accessibility compliance checks (contrast ratios, locale-specific requirements) — currently manual QA, agent-worthy
- Brand context storage from Figma import as XO source of truth

## Decisions

- Zach to add Denise as collaborator to ecosystem-os GitHub repo (Contentful Labs org — confirmed she's in it)
- Denise to schedule one-pager / BRD review with Carl
- PRD scope likely needs to be split into multiple PRDs; to be determined with engineering in RFC phase

## Open Questions

- What comes first: widget polish or design system flywheel? (Zach leans widget → flywheel but can be convinced)
- How does XO handle primitive vs. semantic design tokens during import? (Denise to send follow-up note; needs input from XO team)
- How to formally "take over" Scott's widget work within the broader product structure?
- Does the Figma integration BRD scope include accessibility compliance checks or does that belong in a separate compliance BRD (Alex Wake's)?
- Did Glean successfully pull Denise's research deck or is it behind a permissions wall?

## Action Items

### Zach
- [ ] Add Denise to the ecosystem-os GitHub repo (Contentful Labs org)
- [ ] Share repo link with Denise on Slack
- [ ] Ingest Denise's research deck (shared via Slack) into Figma Integration opportunity context
- [ ] Follow up on primitive vs. semantic design token handling in XO (loop in XO team)
- [ ] Review Figma Integration one-pager once Denise updates it with Adam's input

### Denise
- [ ] Chat with Adam re: Salesforce/Marketing Cloud angle (planned for tomorrow)
- [ ] Update one-pager with Adam's input
- [ ] Schedule one-pager review with Carl
- [ ] Explore the ecosystem-os repo and contribute context via context skill

## Links and Source References

- Raw transcript: [`sources/2026-06-23-figma-integration-denise-transcript.md`](../../sources/2026-06-23-figma-integration-denise-transcript.md)
- Related meeting: [Zach / Stephen 1:1](2026-06-17-zach-stephen-1-1.md) — Figma composite inference, connected agents
- Related meeting: [Stage/Merge and Assets Strategy](2026-06-16-stage-merge-assets.md) — brand audit / AI context overlap
- Competitor context: Contentstack has a Figma plugin; Storyblock has something less capable — both more "checkbox" than truly useful
- Other BRDs in flight: Brand Audit (Zach, building on Alex Wake's work); Compliance/Regulatory Claim Audit (Alex Wake)
