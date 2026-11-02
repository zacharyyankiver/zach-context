---
title: "Weekly Figma Check-in"
date: 2026-10-28
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Denise Stokowski", "Andrew Westgard", "Scott Rouse"]
customers: ["Salesforce web team", "Envoy", "Tandem"]
topics: ["Figma Integration", "Design System Import", "ExO", "agent-first", "skills", "design-sets"]
status: processed
confidence: medium
---

# Weekly Figma Check-in — ~October 28 2026

> Date estimated — source transcript had no date (saved 2026-11-01).

## Executive Summary

Denise proposed flipping the Figma Integration toward an **agent-first workflow** — figure out the agentic flow first, with UI used mainly for validation — influenced by Salesforce marketing's AI-forward POCs, Scott Rouse's Figma↔XO POC, a Denver DPP partner's website→Figma→Contentful tool, and the Salesforce homepage team's Claude→DSI→XO component workflow. Zach agreed and pushed further: deliver it as a **skill** usable in the customer's own LLM rather than an in-Contentful agent, starting by wrapping Design System Import in a skill on top of the existing CLI/Agent Platform flow (IP stays protected behind the agent workflow). A follow-on step would pair it with a Figma doc to generate a component, open a PR against the front-end repo, and create the XO component. Denise will redraft the PRD with this framing; Denise and Andrew own the prototype; Zach owns the DSI skill. Zach also previewed the Design Sets code-first vs. designer-first customer discovery and asked Denise for help getting DPP customers on calls.

## Key Context

- **Personnel**: Denise received a Salesforce offer and is staying. Stephanie (PMM) was let go — a "last in, first out" decision Zach called a poor call given her Salesforce background.
- **Scott's POC**: generated a coded component from a Figma component and got it into XO, and pulled an XO component back into Figma's structure. Purpose unclear (Denise got no response); Andrew believes it was exploration for Scott's Figma widget. Valuable as a "whole triangle" (Figma ↔ code ↔ Contentful) demonstration.
- **Salesforce homepage team workflow**: designs bespoke components frequently; built a new visual component with Claude, then used their agent + DSI to land it in XO; to scale they'd add an agent pipeline for accessibility and other checks before a component is officially usable. Denise wants Contentful to play a key role in that cycle.
- **Skill approach (Zach)**: skill calls into Contentful's agent workflow so the user drives it through an LLM rather than the CLI. Low/zero engineering lift; heavier PM/design lift for a prototype.
- **Andrew's framing**: combine design-system context, Contentful context, Figma context, and Claude Design/Codex prototypes → generate components, adjust the system, meet designers where they are. Figma may stop being design-system source of truth but a visual canvas will persist.
- **Figma "code layer"** exists; Andrew hasn't explored it yet. Not a required starting point.
- **Template use cases still matter** — this expands, rather than replaces, the PRD scope around DSI.
- **Design Sets discovery** (Zach recap): framing problem-first without leading the witness; core question is whether to be opinionated about code structure (variant props make Sets unnecessary, heavy upfront dev work, ongoing dev involvement per component) vs. giving designers freedom in XO (but migrating back to code-based variants later is painful, since published front ends are tied to Design Sets). Zach leans toward possibly offering both, though there's been pushback about not being opinionated enough.
- **Compose vs. code guidance**: Denise drafted (with Claude) a doc on factors that push a component toward code vs. composition — e.g., highly interactive/stateful components should be coded because XO has no understanding of state. DPP customers are experimenting with both; the Salesforce team composed where possible but coded when composition got too complex.
- **Scott's pushback** on composed components with choices: in a pure design-system world it violates centralized governance. Denise wonders if the naming is part of the hang-up.
- **CMA token blocker**: unclear how to give an LLM a CMA token; Denise hit "not authorized" errors trying via Claude. Zach's idea: have the skill pause and instruct the user to set the token via CLI/env, then resume — as long as the whole flow isn't CLI-bound, more personas can use it.

## Customer Signals

- **Salesforce homepage team**: AI-driven Claude→DSI→XO component workflow; needs an automated validation pipeline (accessibility) at scale.
- **Denver DPP partner**: built their own website→Figma→Contentful stand-up tool.
- **Envoy / Tandem** (re-engaged): Mike wants to decide what level of atomic components the Tandem team can build and where they need flexibility for new layouts.
- No new DSI gap signals recently beyond Design Sets.

## Requirements

- DSI skill wrapping the existing CLI/agent workflow, usable from any LLM.
- Secure CMA-token handoff pattern for LLM-driven flows.
- Future: Figma-doc-to-component flow producing a front-end PR plus XO component.
- Opinionated-but-not-forcing guidance on compose vs. code.

## Decisions

- Pursue an agent-first, skill-based direction for Figma Integration / DSI rather than an in-UI Contentful agent.
- Denise will propose an alternate PRD version with this framing.

## Open Questions

- How to safely pass a CMA token to an LLM-driven skill?
- Can Figma's code layer be leveraged?
- What was the intended purpose of Scott's POC?
- Should Contentful offer both code-first and designer-first Design Sets paths, or pick one?

## Action Items

- **Zach**: Take a first stab at wrapping DSI in a skill layered on the current CLI flow (defaulting to Friday).
- **Zach**: Figure out the CMA-token handoff for the skill.
- **Zach**: Get Denise's help booking DPP customers for Design Sets discovery calls.
- **Denise**: Redraft the Figma Integration PRD with agent-first framing; share the compose-vs-code guidance doc with Zach; send Andrew the Salesforce homepage-team recording.
- **Denise + Andrew**: Work on the prototype.
- **Denise**: Raise the DSI ask (feedback + AI/agent setup instructions) in tomorrow's Salesforce web team meeting and loop in Zach as the SME if a deeper call is set.

## Links And Source References

- Raw transcript: [2026-10-28-weekly-figma-checkin-transcript.txt](../../sources/2026-10-28-weekly-figma-checkin-transcript.txt)
- Related: [Design Sets Prototyping — 2026-10-26](2026-10-26-design-sets-prototyping.md), [Weekly Figma Check-in — 2026-09-16](2026-09-16-weekly-figma-checkin.md), [Figma Integration Check-in — 2026-08-20](2026-08-20-figma-integration-check-in-denise.md)
