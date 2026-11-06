---
title: "Envoy Digital — ExO Design Variants/Sets Feedback"
date: 2026-11-03
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Andrew Westgard", "Tyler Collins", "Mike Yassa", "Steven"]
customers: ["Envoy Digital", "Rocket"]
topics: ["ExO", "design-sets", "code-first-variants", "design-partner-program", "themes", "designer-persona"]
status: processed
confidence: medium
---

# Envoy Digital — ExO Design Variants/Sets Feedback — ~November 3 2026

> Date estimated. Transcript had no date ("20 degrees… wild for November"), and the next day's call referenced talking to customers "yesterday."

## Executive Summary

This was the first problem-first Design Sets discovery call with a DPP/ISV partner. Zach framed the token-dropdown pain, Andrew demoed the UI Design Sets prototype, and Tyler walked through the code-first variant doc. **Envoy (Mike Yassa, VP Tech; Steven, lead engineer) leaned strongly code-first.** In their experience, token naming and binding is a developer concern, and most designers live in Figma and won't configure components in another tool. They said "the most likely flow should be a code flow," with a designer pointing an AI model at Figma to generate the definitions. They see value in dialing flexibility up and down, but only if import from existing systems is seamless.

## Key Context

- Mike Yassa has 10 years with Contentful across two agencies. Rocket's (Rocket Mortgage) design system serves hundreds of consumers, and its token definitions are dev-owned.
- **Nomenclature**: Mike suggested "theme" for color bundles (base, on-dark, dark, on-image). Andrew explained they avoid "theme" because it's a token/mode concern.
- Marketers care more about **layout/structure variations** than color. Andrew confirmed sets can include structural props.
- The designers who would use a configuration UI are a "much smaller class," mostly design-systems designers. Developers who are less technically savvy, content authors, or product people would end up using it instead.
- **Steven**: clients usually only reorder sections and enter content. They pre-approve designs and don't change colors. Success depends on a design system already being in place. Unstructured Figma means more developer systematizing and designer/dev reconciliation at QA.
- **Envoy's own rebuild**: Steven retrofitted the 7-year-old envoy.com into ExO. AI pulled it into Figma, refactored it into components, and imported it. This shows the real migration path.
- Mike: developers draw the flexibility line. Authors want more flexibility, designers want less.

## Customer Signals

- Code-first is the realistic default. Designers won't adopt an external configuration UI.
- Import/migration friction is the adoption gate. "The juice won't be worth the squeeze" if overhead is too high.
- Preferred future: AI generates component/variant definitions from Figma for Contentful to ingest.
- Layout variants matter more to marketers than color variants.

## Requirements

- Make code-first variant guidance excellent and the import path seamless.
- Sets (if built) must support structural/layout properties, not just colors.

## Decisions

- None. This is input to the Design Sets prioritization decision.

## Open Questions

- Is the UI Design Sets persona big enough to justify the build, or is it a niche for design-system designers and product folks?

## Action Items

- **Zach**: Reach back out to Envoy with follow-ups or direction updates once the Design Sets direction is set.
- Andrew: Show structural props in a set in the prototype.

## Links And Source References

- Raw transcript: [2026-11-03-envoy-exo-design-variants-sets-transcript.txt](../../sources/2026-11-03-envoy-exo-design-variants-sets-transcript.txt)
- Related: [Dev/Tory Design Sets feedback](../meetings/2026-11-04-exo-design-variants-sets-dev-tory.md), [Weekly Product Design Review](../meetings/2026-11-06-weekly-product-design-review-design-sets.md)
