---
title: "ExO Design Variants/Sets — Contentful Marketing Designers (Dev & Tory)"
date: 2026-11-04
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Andrew Westgard", "Tyler Collins", "Andrew Devlin (Dev)", "Tory Hobson"]
customers: ["Contentful Marketing (internal)"]
topics: ["ExO", "design-sets", "code-first-variants", "designer-persona", "Figma", "brand-governance"]
status: processed
confidence: medium
---

# ExO Design Variants/Sets — Contentful Marketing Designers — ~November 4 2026

> Date estimated. Andrew says "we talked to some customers yesterday" (Envoy). Andrew joined as "DEN Crooked Stave." Dev and Tory are designers on Contentful's marketing/brand team.

## Executive Summary

This was the second Design Sets discovery call, focused on the designer persona Envoy didn't represent. **Both designers found real value in both options.** Tory explicitly wants to "get my hands dirty" and make changes without bugging a developer, because ExO maps closely to Figma. Dev agreed the code-first approach is sensible. Engineers already recognize that up-front setup pays off, and new themes should go through a proper design/brand workflow, not ad hoc marketer requests. Zach summarized this as a **two-sided story**: offer both paths, with UI taking longer to build. The decision depends on more DPP signal. If ~90% say engineers own it, the UI is deprioritized. Zach will send Tyler's variant doc for Dev's ExO engineer to estimate effort.

## Key Context

- Tory asked whether sets are only theming or also toggles/positioning. Answer: any public design property, including structure.
- Dev got lost adding design properties to components in ExO weeks ago. Sets would help both designers and marketers.
- **Dev ask**: show a swatch/icon preview next to token/property names (a common request; technical feasibility TBD).
- Dev asked whether the original ExO intent was for designers to set up components. Zach: the original goal was to diminish developer involvement. In practice developers stay critical (DSI requires a developer via CLI), but the goal of shifting persona ownership still stands.
- Dev wants the Figma → Contentful integration to keep progressing, since easier handoff makes designers comfortable finalizing in Contentful. Zach: still planned, and it's TBD whether it's an in-Contentful UI or the customer's LLM of choice.
- Tyler covered maintainability. A UI-sets approach means importing maximally flexible components, which creates a hard-to-walk-back contract (like API design). Starting constrained and adding flexibility incrementally is easier.
- Dev: from a brand standpoint, limit one-off marketer changes. New themes should be designed, scaled, and then added as a theme in ExO.

## Customer Signals

- Contentful brand designers want direct control in ExO without a developer bottleneck.
- Designers value fewer, named marketer choices within brand guardrails (decision fatigue).
- Visual swatch previews for tokens are requested.
- Engineers will accept up-front code restructuring if the value is clear.

## Requirements

- Token/property visual previews in pickers (explore feasibility).
- Keep both paths (code-first variants + UI sets) viable. UI build is gated on DPP signal.

## Decisions

- Prioritization of the UI Design Sets build is contingent on remaining DPP calls (another booked early next week).

## Open Questions

- What is the real level of effort for an engineering team to restructure a design system to the variant guidance?

## Action Items

- **Zach**: Send Tyler's code-first variant doc to Dev to share with their ExO engineer and get level-of-effort feedback.
- **Zach**: Complete remaining DPP Design Sets calls and make the prioritization call.
- Dev: Share the doc with the ExO-focused engineer and relay feedback.

## Links And Source References

- Raw transcript: [2026-11-04-exo-design-variants-sets-dev-tory-transcript.txt](../../sources/2026-11-04-exo-design-variants-sets-dev-tory-transcript.txt)
- Related: [Envoy feedback](../customers/2026-11-03-envoy-exo-design-variants-sets.md)
