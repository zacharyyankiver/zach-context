---
title: "Weekly Figma Check-in"
date: 2026-09-02
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Denise Stokowski, Scott Rouse, Andrew Westgard]
customers: []
topics: [Figma Integration, ExO]
status: processed
confidence: high
---

# Weekly Figma Check-in — 2026-09-02

## Executive Summary

Weekly sync on the Figma-to-XO integration. Resourcing remains the near-term constraint: dedicated engineering staffing is still weeks out, gated by weekly prioritization/matrix planning and competing ExO priorities ahead of M2, with the best near-term ask being ~25% of one engineer's time for early solutioning/architecture. Despite that, Scott Rouse pushed a substantive technical argument: XO's component model has no native concept of "state" (unlike Figma's variants), so translating a Figma component's states into XO design properties produces dozens of properties per component — the opposite of the simplification designers actually want. Scott built a standalone local prototype (a static-JSON-backed reproduction of XO's API, developed with "Aubrey" who had hit real Blueprints/XO import blockers) that adds a lightweight statefulness mechanism and, in his telling, eliminates most of this complexity with about an hour of code. Denise offered independent validation: a partner in last week's workshop, given only 2–3 hours in XO, converged on essentially the same "group properties into a state/variant" workaround on her own — read as a signal this is a real, prioritizable gap rather than a hypothetical one. The group also debated whether XO needs design tokens at all (Scott: no, the customer's front end resolves them; Denise: XO only tracks allowed-value enumerations, not hard-coded values, and pushed back on Scott's "hard coding" framing as misleading, though didn't fully resolve the disagreement) and how far to align the integration with Design System Import (Andrew raised human-in-the-loop matching between Figma and already-coded XO components as a bypass; Zach reiterated that DSI already covers the coded-component half of this vision, and the real Figma-integration value-add is auto-constructing full page templates by combining DSI-imported components with a complete Figma page design). Zach reframed the ideal-state ask into a scoped, must-have-first plan — "component states/groups" that bundle components + tokens into a named state (e.g., seasonal states) that designers can apply wholesale to a template — given M2 timeline pressure. Ended with two commitments: Scott to share a live walkthrough or recorded demo of his prototype, and the team to keep pursuing UX-validation conversations with willing external partners (including at the upcoming Denver workshop, where Zach will meet some of them directly).

## Key Context

- Resourcing: still likely several weeks before a dedicated resource is assigned; weekly Friday cross-team "matrix planning" determines resourcing/prioritization across all ExO work, most of which is currently focused on getting other initiatives to a good place ahead of M2. Best case in the near term is ~25% of one engineer's time for early solutioning/architecture, not full staffing.
- BRD/prioritization conflicts with other XO-related priority items are described as fairly prevalent — echoed independently by Emily earlier the same morning.
- Andrew was fully out the prior week, so limited concrete progress; he and Scott had informal conversations narrowing down the core Figma-vs-XO technical challenges ahead of this call.
- Scott's central technical claim: there is no way to cleanly map how Figma models a component (nodes/auto-layout, with variants representing state) into XO's current component model, which lacks any native "state" concept. The result is that a Figma variant/state gets surfaced as dozens of individual design properties in XO, and an agent (or a human) has to toggle them on/off to figure out which combination is "the" intended state — recreating the exact manual work a design-property-based approach was meant to avoid.
- Scott's parallel prototype: a standalone desktop application that reproduces XO's behavior against static JSON mimicking XO's API, built in collaboration with "Aubrey," who was hitting real blockers trying to use Blueprints with XO (tokens couldn't be passed into component arguments; imports behaved unpredictably). Scott added a minimal statefulness extension (his estimate: about an hour of code, applicable at the fragment/module/template level) that, per his demo, eliminates the need for the "daisy-chained," manually-hoisted design-property complexity XO currently requires. He argues this would make Figma handoff "completely flawless."
- Denise's validation anecdote: an unnamed partner (possibly "Envoy" or "Accenture" — name uncertain, to be confirmed) at last week's workshop spent only 2–3 hours in XO and independently arrived at a similar workaround — collapsing multiple design properties into a single variant-driven token selection — read by Denise as evidence this isn't a purely theoretical/blocker-level problem in the way Scott originally framed it, since a new user found a workable answer quickly.
- Token debate (unresolved): Scott argues XO doesn't need to track design tokens at all, since it's the customer's own front end/website that ultimately resolves and delivers token values — XO overriding/hoisting a token value is, in his view, functionally equivalent to hard-coding (undoable only by touching every component instance), which he compares to giving content types direct SQL/Postgres table access. Denise clarified that XO currently tracks only allowed-value enumerations (e.g., color.primary, color.secondary), not actual hard-coded values, and pushed back on the "hard coding" label as misleading for most audiences — though didn't fully resolve Scott's underlying point about agency/overriding. Denise flagged this as a PRD gap that needs to be explicitly resolved, tied to the longer-standing open item that XO passes design tokens as opaque identifiers rather than groupable/thematic values.
- Zach's product framing: rather than assigning tokens to components one at a time, introduce a "component states/groups" concept — group components (including composite components, subcomponents, and their properties) and assign tokens to create a named state (e.g., seasonal states: Christmas, New Year's, Thanksgiving); designers could then apply one or more of these named states/groups wholesale to a template (e.g., a landing page) as guardrails, instead of manually configuring individual components. Framed as the ideal future state validated by Scott's prototype, but flagged the need to scope to must-have pieces first given M2 pressure — the proposed MVP slice is: create a group, assign components to it, and define which tokens live in which properties within that group.
- Andrew's proposal: get closer to "DSI from Figma" — a human-in-the-loop matching flow where a designer who's built (e.g.) a hero in both Figma and XO can indicate they're the same component, letting the system substitute the known coded component instead of trying to reconcile a Figma composite component directly. Blue-sky version: fully hydrated experiences published straight from Figma to XO via coded components, removing engineering as the bottleneck.
- Scott: already has a version of this working for himself today — export a Figma design system, point an agent at it, get a working coded component in ~15 minutes, then trivially upload it to XO via MCP. The risk/limitation is that this path assumes designer comfort with AI-agent tooling (Claude, OpenAI, Codex); designers without that access or comfort are stuck manually navigating XO's current composite-component/design-property limitations.
- Zach's take: Design System Import already covers the "coded component" half of this vision regardless of the Figma question. The actual incremental value of the Figma integration is combining DSI-imported coded components with a full Figma page-template design to auto-construct the template, rather than requiring manual assembly — not pixel-level parity between Figma and XO, since XO was never meant to be pixel-perfect.
- Denise drew a scope boundary: the team's initial spec is about bringing Figma-built layouts/templates (built from already-coded components) into XO — not circumventing DSI/code — which is a narrower problem than what Scott is solving (enabling reuse of finer-grained design elements like sections/molecules as first-class composable units). She agreed Scott's direction is likely where the workflow eventually goes, but treated it as out of scope for the current initial spec.
- Scott pushed back that the same composability problem (needing an explicit "state"/intent definition to reuse anything) recurs at every granularity — molecules, sections, full templates — and that coded components will keep winning over composite ones in these reuse scenarios, while acknowledging that's not the direction the team is choosing to pursue fully right now.
- Scott's closing framing: there are known, specific technical blockers to a "Figma widget" (chiefly, insufficient metadata currently exposed by Figma, needing clarification from Figma's side), but he considers these solvable and not a near-term blocker. He emphasized 30 years of dev/design experience, an already-sketched Figma-widget architecture, and that the team isn't starting from zero — his goal is to get open problems named explicitly so they get solved rather than quietly worked around. He referenced a prior instance (~a year ago) where he flagged that XO's binding approach wouldn't work as designed and was largely dismissed at the time, as a cautionary parallel.

## Customer Signals

- Indirect: an unnamed workshop partner (workshop held the week of 2026-08-25/26, likely "Envoy" or possibly "Accenture" — needs confirmation) independently reproduced Scott's proposed "group properties into a state/variant" solution after only 2–3 hours in XO, without being told the answer — treated as external validation that the Figma/XO component-state gap is real and addressable, not purely theoretical.

## Requirements

- Introduce a "component states/groups" primitive: the ability to group components (including composite components and subcomponents) and their properties, assign tokens to create a named state, and apply that named state/group wholesale to a template — rather than requiring per-component, per-property token assignment.
- Resolve the open design-token/theming gap (opaque token identifiers vs. groupable/thematic values) called out again here as unaddressed in the current PRD.
- Scope an MVP slice of the states/groups capability: create a group, assign components to it, and define which tokens live in which properties — before layering on full theming/seasonal-state capability.

## Decisions

- Team will proceed with UX prototyping and partner/customer validation conversations in parallel with resourcing constraints, since external validation is seen as critical to de-risking prioritization.
- The current Figma-integration scope remains: bring Figma-built layouts/templates (built from already-DSI-imported coded components) into XO — not an attempt to circumvent DSI or reproduce Scott's finer-grained (molecule/section-level) composability vision, which is acknowledged as a likely future direction but out of scope for now.

## Open Questions

- Which specific customer/partner from last week's workshop independently validated the states/variant workaround, and is a follow-up conversation with them warranted (Denise to confirm identity, possibly "Envoy" or "Accenture").
- How should XO ultimately resolve the token debate — is passing/hoisting a token value functionally equivalent to hard-coding, and does that matter for the PRD's theming approach?
- Should XO adopt Scott's statefulness mechanism (or something like it) at the component/template/fragment level, and if so, what's the actual engineering lift once a resourced owner is assigned?
- What are the specific Figma metadata gaps blocking a "Figma widget," and what clarification is needed from Figma directly to resolve them?
- How far should the team go toward Andrew's human-in-the-loop Figma-to-XO component-matching idea, versus staying within the current DSI-plus-template-import scope?

## Action Items

- **Zach** — scope and prioritize the must-have slice of the "component states/groups" capability ahead of M2 (create group → assign components → define token/property mapping), deferring full theming/seasonal-state functionality.
- **Zach** — attend the upcoming Denver workshop and connect directly with willing partners/customers to validate the Figma-to-XO design workflow gaps (alongside Denise).
- **Scott** — share a live walkthrough or recorded video demo of his stateful XO prototype with the team.
- **Denise** — take a first pass at summarizing what Scott's raised gaps mean and whether/why each matters for the XO/Figma integration.

## Links And Source References

- Raw transcript: [2026-09-02-weekly-figma-check-in-transcript.txt](../../sources/2026-09-02-weekly-figma-check-in-transcript.txt)
