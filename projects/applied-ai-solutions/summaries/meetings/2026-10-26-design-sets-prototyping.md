---
title: "Design Sets Prototyping Strategy"
date: 2026-10-26
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Tyler Pina", "Andrew Westgard"]
customers: ["Snap", "Salesforce (Customer Zero)"]
topics: ["ExO", "design-sets", "variants", "composed-components", "design-partner-program", "customer-discovery"]
status: processed
confidence: medium
---

# Design Sets Prototyping Strategy — ~October 26 2026

> Date estimated — source transcript had no date (saved 2026-11-01).

## Executive Summary

Zach, Tyler Pina, and Andrew Westgard aligned on how to gather more customer proof points before committing to a Design Sets direction. The core question is whether Contentful should be **opinionated about customers structuring their code** (variant props on coded components, so Design Sets become unnecessary) or **give designers authority to build Design Sets in ExO** while leaving existing code untouched. Work was split three ways: Andrew cleans up the Design Sets prototype and builds a second "code-first variant" version; Tyler writes a dev doc on what engineers must change to support variants (with an effort estimate); Zach builds a call script and books DPP / Salesforce Customer Zero sessions. Late in the call Zach reframed the customer conversations to be **problem-first** — present the pain point other DPP customers raised, ask what their ideal solution is, and only then show the two options — to avoid leading the witness.

## Key Context

- **Evidence gap**: signals so far come from a small set of DPP customers (Snap plus DPP feedback); Zach owned that he hadn't dug deep enough and that a couple of customers isn't enough feedback to build a case.
- **Snap's actual ask was shallow**: when shown Design Sets, Snap mainly wanted to **rename long, opaque token strings** in Contentful so they're recognizable — not a deep grouping/governance need. Andrew recalled Snap had already approximated "sets" themselves using manual design values (e.g., an "emphasized" section).
- **Two prototype versions** (Andrew):
  1. Current Design Sets prototype with light cleanup/uplift.
  2. A "code-structured correctly" version: props as variants, showing how variant assignment looks from component → composer → template → experience, with no UI customization (just whatever variants exist in code).
- **Dev doc** (Tyler): priority 1 is the hand-off doc telling customers how to get their code in order so variant props work in ExO (DTCG, best practices). Part 2: gap analysis for customers importing components from front-end code vs. a full design system, plus a rough level-of-effort estimate (e.g., two mid-level engineers × typical enterprise marketing-site front end; possibly use Contentful's own marketing site as a reference case).
- **Variants are already possible via code (Tyler)**: create variants on child coded components as manual design properties, hoist to the composed parent, and use property merge to get a single knob. Caveat: all merged child variants need the same value set. Arbitrary logic (removing an icon/border, an "inverse" hero without a button) can live in code behind a named variant value that the render SDK resolves. A "composed" component can also be built entirely in code and registered as a coded component.
- **Andrew's "true variant for composed components" idea**: Sets mimic variants for composed components but don't match the industry-standard variant concept one-to-one (Figma, code). Proposal: align composed components with standard variants so no skill is needed to translate "sets." When pushed, this reduced to **code-gen** of a new component per composed component — Zach rejected it because it removes ExO's flexibility (mix/match, no SDLC per change).
- **Philosophy tension**: Andrew framed it as systems-first vs. flexibility-first; Zach affirmed ExO is **flexibility-first** and doesn't assume every customer's design system is structured the same — which is the original reason for this work. Consensus: systems-first customers should do everything in code and likely skip Sets; Sets should stay as close to existing design-system concepts as possible.
- **Skill hand-off rejected**: Zach floated giving customers a skill to convert their design system, then rejected it — too many variables, support burden ("your skill did this but it's not working"). Tyler also floated a DSI setting to "variantify" components.
- **Trade-off to probe with customers**: the code-first route reintroduces the developer into every new variant/composition (Jira ticket → wait), undercutting ExO's core value. Open question whether customers already go through SDLC for each new component anyway.
- Andrew has been ideating on a larger visual canvas editor approach (Figma/Webflow/Framer/Plasmic-style). Zach asked to keep focus narrow given timeline toward public beta/GA unless it directly helps tell the story.

## Customer Signals

- **Snap**: primary pain was unrecognizable long token names; wants rename/aliasing in Contentful; already self-built set-like patterns with manual design values.
- Other DPP customers previously raised the token dropdown pain (long list, unclear meaning) — to be the first interview targets.
- Salesforce Customer Zero session offered via Emily.

## Requirements

- Dev doc: steps for engineers to structure components with variant props for ExO; gap analysis by customer infrastructure type; effort estimate by codebase size.
- Prototype: two versions (UI-driven Design Sets vs. code-first variants) end to end through component → composer → template → experience.
- Possible lightweight requirement: token rename/aliasing in ExO (Snap).

## Decisions

- Customer calls will be **problem-first**: present the recognized pain point, ask for the customer's ideal solution, then present code-first vs. UI-first options.
- Lead with "you can already do this in code" and see if that's sufficient before proposing platform changes (Tyler's suggestion, agreed).
- Code-gen of composed components and shipping a conversion skill are **not** being pursued.
- Keep composed components as they are; Sets, if built, should mirror existing design-system concepts as closely as possible.

## Open Questions

- Is the code-first path's effort low enough that it convinces us *against* building Sets? Or high enough to justify platform support?
- How burdensome is the SDLC round-trip in practice — do customers already incur it for every new component?
- Is token renaming alone enough to resolve most of the pain (per Snap)?
- Could a small composed-component-level step (e.g., a "create design set" action next to merge in the editor) be the whole solution?

## Action Items

- **Zach**: Build a problem-first call script/agenda for DPP Design Sets conversations.
- **Zach**: Schedule the Salesforce Customer Zero session first, then book DPP customers who originally raised the token pain point.
- **Zach**: Set up time with Andrew (~Thursday) to review prototype progress and his larger-picture ideas.
- **Andrew**: Clean up the Design Sets prototype and build the code-first variant version.
- **Tyler**: Write the dev doc (variant-readiness steps, gap analysis, effort estimate) by next week's meetings (on support this week).

## Links And Source References

- Raw transcript: [2026-10-26-design-sets-prototyping-transcript.txt](../../sources/2026-10-26-design-sets-prototyping-transcript.txt)
- Related: [Design Sets Prototype Review — 2026-09-24](2026-09-24-design-sets-andrew-zach.md), [Design Groups/Sets for ExO — 2026-09-16](2026-09-16-design-sets-exo-discussion.md), [Weekly Figma Check-in — 2026-10-28](2026-10-28-weekly-figma-checkin.md)
