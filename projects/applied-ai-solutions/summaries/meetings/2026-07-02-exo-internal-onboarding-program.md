---
title: "ExO Internal Onboarding Program"
date: 2026-07-02
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Jonathan Stoye, Zach Yankiver, Nico]
customers: []
topics: [ExO]
status: processed
confidence: high
---

# ExO Internal Onboarding Program

## Executive Summary

Jonathan Stoye (1:1 with Zach, Nico joins midway) raised that almost nobody internally — including himself and his own engineers — uses ExO (Experience Orchestration/XO) enough, which is causing empathy gaps between builders and the product. He proposed a forcing function: a weekly, opt-in, 20-minute Friday "quest" that walks Prod Dev through the full ExO customer journey, one guided step at a time, from an empty Contentful org to a published (eventually personalized) experience. Zach pushed to frame each quest around a concrete persona/storyline and starter kit (design system + business context) rather than open-ended "go build a thing" exploration, to avoid people missing the big picture. The two landed on a sequencing plan and Zach's own two contributions to it; Nico was pulled in near the end because the first session depends on the MCP server.

## Key Context

- Motivation: Jonathan (and internal teams generally) don't use ExO/XO enough personally; engineers build features they've never experienced as a customer would, leading to usability blind spots that only surface when people like Aubrey (who use it daily) push back.
- Proposed mechanic: block 20 minutes every Friday (opt-in, can extend company-wide later); each week a "quest" is sent out; people complete it at their own pace in their own environment.
- Journey arc: nothing set up → org/space with content → design system imported → composer components → templates → fragments → experiences → personalization (stretch, only if ready in time).
- Estimated runway: ~8-10 Fridays before ExO beta, so the quest storyline needs to fit in that window (~7 sessions).
- Zach's framing addition: don't let people "greenfield" the exercise — group by persona/industry, give an out-of-the-box design system + business context (e.g., reuse the "Colorful Coin" example brand), so everyone builds toward the same recognizable end state instead of assembling disconnected pieces.
- Because ExO is being built concurrently, some quest steps will hit gaps that are "known, not yet built" (e.g., design tokens import) — Jonathan's framing is that this is fine; the goal is building empathy and surfacing implicit asks, not formal feature feedback collection.
- Long-term vision (explicitly "a far vision for now"): reuse this same quest structure as new-hire onboarding material (first 90 days) and refresh the whole program again post-GA, potentially aligned with the ExO upgrade path once that's ready.
- Nico was looped in near the end of the call because he owns the MCP server — the org/space-setup session is his domain, not Zach's, once Zach raised the MCP-first idea.

## Requirements

- Session 1 (Space/Org Setup, via MCP): person needs an environment/space they have access to, and at least a Developer role to get a CMA token for the MCP server. A prompt (Zach + Nico to prepare) should let Claude Code/Codex spin up the org, content model, and content types via the MCP server automatically. Zach's part is limited to the content piece (providing a JSON export of the content model and a prompt describing what content to author) — Nico owns the MCP/technical setup instructions.
- Session 2 (Design System [Re-]Import): import tokens/coded components from a public design system, then make a small tweak in the design system and re-import to simulate what customers experience when they push a design change (no diffing exists yet — it's an override — which is acceptable for this exercise).
- Design tokens import is deferred out of this initial run (agreed as too complex for v1; can be added post-GA refresh).
- Each week's quest should follow a persona/storyline framing (Jonathan compared it to a D&D-style setup: "you are person X, this is your business, this is what you're doing") rather than a generic technical checklist.
- Jonathan to write company-wide framing (a one-pager) covering the overall program plus the persona/storyline; may reuse the "Colorful Coin" example brand or pick something new.
- Each contributing PM (Zach for design system import, Sarah from Sparks for composer components, Rodolf for a later stage, Emily discussed informally) needs to write their own week's quest: a short task, linked to real product documentation, doable in ~20-30 minutes.

## Decisions

- Program will run as a weekly, opt-in, 20-minute Friday "quest" cadence, starting in Prod Dev / Jonathan's squads, with room to expand company-wide later.
- Confirmed sequencing: (1) Space/org setup via MCP server → (2) Design System (Re-)Import → (3) Composer Components (possibly combined with Templates) → (4) Templates → (5) Fragments → (6) Experiences → (7) Personalization (stretch, dependent on readiness).
- Design tokens import is explicitly out of scope for the initial run.
- Quests will be framed around a concrete persona/business storyline and a starter kit (design system + content), not an open-ended "go do the thing" prompt — this was Zach's suggested change and Jonathan agreed it should ship with session 1, not be added later.
- Session 1 ownership shifts to Nico (MCP server owner) rather than Zach, once the MCP-first approach was proposed.
- Sequencing rationale: design system import is placed before composer components/templates so the "re-import after a tweak" step later mirrors a real customer upgrade flow.

## Open Questions

- Will the required ExO MCP server updates be ready in time for the week of 2026-07-06 (Zach flagged needing to confirm; believes only the "content piece" is a gap, not core methods).
- What persona/brand will actually be used for the storyline — reuse "Colorful Coin" or something new (Jonathan undecided, said he'd "AI slop" a first draft of the framing).
- How to scale space/org creation to ~250 people: one org per person, or one shared space with individual environments per person? The latter is simpler to automate but may create conflicts once org-level UI/component libraries are introduced later in the journey.
- Whether/when to reintroduce design tokens into the exercise (likely a post-GA refresh item, possibly paired with the ExO upgrade flow once that's ready).

## Action Items

- [ ] Zach (with Nico) — prepare Session 1 quest (MCP-driven space/org setup): confirm ExO MCP updates land in time, produce a JSON export of the content model, and write the prompt/instructions for spinning up content types + content via the MCP server. Target: ready by Thursday evening (2026-07-09) so Jonathan can send it out Friday (2026-07-10).
- [ ] Zach — prepare Session 2 quest (Design System [Re-]Import): pick a public design system/component repo appropriate to the chosen persona, test the import flow himself first, and write the guided quest instructions (including the "tweak + re-import" step). Target: the Friday after Session 1 (~2026-07-17).
- [ ] Zach — put together an ExO demo by end of next week (~2026-07-11); explicitly called out as overlapping/synergistic with the quest-prep work above.

## Links And Source References

- Raw transcript: [projects/applied-ai-solutions/sources/2026-07-02-exo-internal-onboarding-program-transcript.txt](../../sources/2026-07-02-exo-internal-onboarding-program-transcript.txt)
