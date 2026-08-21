---
title: "AI PM Team Meeting (Applied AI + Platform)"
date: 2026-08-19
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Alex Wood, Ben Golden, Stephen Gormley, Konstantin Shtondenko, Niko Berry, Zachary Yankiver, Alex Wake]
customers: []
topics: [ExO, AI Strategy, Platform Roadmap]
status: processed
confidence: medium
---

# AI PM Team Meeting (Applied AI + Platform) — 2026-08-19

## Executive Summary

First joint meeting of a new "AIPM Supergroup" combining the Applied AI/Discovery PMs and the Agent Platform team, called by Alex Wood to drive one consolidated AI roadmap for Contentful instead of separate off-cycle syncs. Alex shared early "cliff notes" of an AI strategy doc-in-progress (acceleration not automation; build slow, human-in-loop agents first to earn the trust needed for fast/agentic experience creation later). Stephen Gormley then walked through a Miro-based mind map of platform-level agent needs (knowledge to perform effectively, brand application as a cross-cutting sub-agent, reviews as an operational backbone, external vs. extensible agent exposure). Discussion converged on standing up a recurring "AI Guild" meeting as the mechanism to keep this menu of platform needs current and to prioritize platform investment.

## Key Context

- Alex Wood's framing: any agentic experience-creation pipeline (chat response in seconds, email in minutes, landing page/website assembly in days/weeks) shares the same underlying supply-chain steps — only speed differs. Contentful sits underneath as the "bread and butter" platform for the human-paced/slow side today.
- Core thesis: the review, feedback, and human-in-the-loop work on the slow side generates the training data/context/review-agent scaffolding needed to eventually trust agents to run the fast, one-to-one/personalized side. "We build the agents to support the slow ones so that we can learn to support the fast one" (Alex Wood, endorsed by Konstantin Shtondenko).
- Proposed North Star: make agents reliable enough that they're trusted to produce on-the-fly output, achieved by doing the work with humans in the loop until trust is earned.
- Underneath the framing, the existing stack (context substrates — content, data, presentation; operations substrate — workflows/reviews; connectivity layer) is unchanged; this mainly reframes prioritization logic.
- New concept: turning relationships deterministic/governable — e.g., modeling which content relates to which product so a human (not just an agent) can query it, and deterministically scoping what slice of context an external agent (e.g., in Agentforce) can see per market/customer to prevent cross-market leakage (German content shown in French market, etc.).
- Process/provenance context (was this reviewed, by whom, when, approved or not) becomes valuable both for training agents and for training the platform's context model — ties directly into the "reviews as operational backbone" theme below.
- Stephen's Miro map: agents color-coded (green = planning, orange = exists on platform, red = exists off-platform). Top platform-need clusters identified:
  - **Knowledge to perform effectively** — most common need across agents; anchored on understanding customer setup (content model, entries, code setup). Konstantin confirmed the migration/Upgrade work independently converged on the same blueprint.
  - **Brand application as a cross-cutting sub-agent** — rather than a single "brand agent," expose brand-application logic as a common sub-agent any new agent can plug into, at three levels of integration depth: (1) raw MCP tools/skills for teams who want to build their own logic, (2) an intermediary API (e.g., a Google Docs plugin calling the brand-application agent without owning the logic), (3) full native web-app experience.
  - **Reviews** — a major cross-cutting need with multiple shapes: reviewing work spanning multiple agents/automations (e.g., Canva tagging + metadata agent), assigning/scoring to avoid reviewing everything, vs. simpler single-pass intent-review flows. Stephen frames review as agents being *a stakeholder* in review, not the driver — humans still have to review, so it's not a pure automation.
  - **Ability for agents to talk to each other / work across multiple things** — explicitly called out as a gap ("it actually makes no sense that our agents can't talk to each other").
  - **Extensible vs. External** — "extensible" = building on the platform (chat components, tool/API extension, shared storage so custom agents interoperate with native ones); "external" = using Contentful's own agents (brand, content ops) from outside the platform (Agentforce, Claude, workflow tools) via API/skills exposure. Alex explicitly ruled out Contentful becoming a full agent-orchestration platform ("Agentforce exists for that") — the goal is being the best platform *for* external agents to operate in/on, not a build-your-own-agent-orchestrator.
- Currently in-flight/committed platform work used as the highest-priority signal: Google Docs (scoped, minor improvements pending memory support), Content Ops (done as scoped), EXO Assembly Agent (targeting M2). None of these currently have an *explicit* additional platform need beyond what's shipped.
- Alex's own near-term platform asks: (1) proposal for exposing Contentful's agents externally (API, Slack, etc.) — driven partly by Karl's "API first" mandate; (2) proposal for unifying agents internally (getting rid of the "insane drop-down" of agent choices).
- Reviews-as-operational-backbone flagged as the other major near-term topic (deferred due to time) — capturing "did a human sign this off, by whom, when" as structured process data so it can power downstream agent behaviors (e.g., Content Ops flagging unreviewed/unapproved content). Currently exists only as a draft BRD/stalking-horse with energy behind it but no dedicated resourcing.

## Customer Signals

None identified — this was an internal platform/roadmap alignment meeting.

## Requirements

- Need a maintained, canonical "menu" of platform capability needs/opportunities (Stephen's Miro-style map), with consistent labeling across agents so distinct needs get distinct leaf nodes and shared needs are captured once.
- Need a recurring cross-team forum (proposed: "AI Guild") where PMs/practitioners building with AI surface needs, which Alex/Stephen distill into the maintained menu — replacing ad hoc, point-in-time mapping exercises.
- Need a canonical description of current platform capabilities ("what does the agent platform have today") — called out by Konstantin as a gap; framed by Ben Golden as necessary so people don't just have to take Stephen's word for what's supported, and so future opportunities read as *enhancements* to existing capabilities rather than net-new asks.
- Brand-application sub-agent needs to solve when/how it applies guidance mid-authoring vs. after an entry is finished, and how it knows "where it is" in a web app/editor context.

## Decisions

- Standing intent to run this AIPM group as the mechanism for a single consolidated AI roadmap across Applied AI, Discovery, and Platform, rather than separate/off-cycle syncs.
- Direction to keep building/maintaining Stephen's opportunity map as a living platform-opportunity pipeline rather than a one-time exercise — likely superseded/fed by a future recurring "AI Guild."
- No hard commitment yet on whether reviews-as-operational-backbone becomes an officially resourced BRD; described as "we want to make it" but blocked on bandwidth/focus.

## Open Questions

- How exactly should the platform-opportunity menu be maintained on an ongoing basis, and by whom (Konstantin suggested a dedicated single maintainer, similar to his own entitlements table)?
- Are the leaf items in Stephen's map literally "the platform opportunities" to prioritize, or just candidate topics that still require discovery before being treated as opportunities? (Leaning toward: discovery happens once a topic is chosen as worth prioritizing, not upfront for every leaf.)
- Should knowledge-needs be captured per-agent (Figma agent vs. automation-creation agent vs. brand-application agent) or once, generically, and only split out when a genuinely distinct need appears? Stephen's approach: split only when distinct; Konstantin noted process specifics will differ per application even if the underlying need pattern is shared.
- Where should this canonical menu/map actually live (Opportunity Pipeline Manager vs. Miro vs. something else) and how does it interoperate with the Opportunity Pipeline Manager the wider PM group already uses?
- What does "extensible" mean precisely at a platform level, beyond chat components — tool/skill extension, shared storage/state with native agents?
- Alex flagged a highest-leverage "common quality problem" across current agents but did not yet know what it is — needs identification via review of the finalized menu.

## Action Items

- **Alex Wood** — finish and share the AI strategy doc (experience-factory / acceleration-not-automation framing) with this group first, inviting critique.
- **Stephen Gormley** — integrate the "menu" framing more explicitly into the Miro map/doc (clear entity descriptions + what's already built vs. gap) and share a more detailed platform-capabilities doc with the group.
- **Alex Wood** — work up a proposal for exposing Contentful's agents externally (API/Slack) and a proposal for unifying agents internally (single entry point vs. today's dropdown).
- **Group** — stand up a recurring "AI Guild" (or similarly named) meeting with the wider AI-practitioner community as the ongoing input mechanism for the platform-needs menu.
- None identified for Zach specifically beyond general engagement in the above; no explicit Zach-owned deliverable was assigned in this session.

## Links And Source References

- Raw transcript: [2026-08-19-ai-pm-team-meeting-applied-ai-platform.txt](../../sources/2026-08-19-ai-pm-team-meeting-applied-ai-platform.txt)
