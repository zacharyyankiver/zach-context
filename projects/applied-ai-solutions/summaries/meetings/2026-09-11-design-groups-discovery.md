---
title: "Design Groups Discovery"
date: 2026-09-11
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Erin Sandoval", "Andrew Westgard", "Gil Weil", "Denise Stokowski"]
customers: []
topics: ["figma-integration", "design-groups", "exo", "dsi"]
status: processed
confidence: medium
---

# Design Groups Discovery

## Executive Summary

Erin Sandoval demoed an early prototype of "Design Groups" — a feature letting a designer pre-assign design tokens to a component's props as a named, reusable group (e.g., "soft style" for a button), so that when that component is nested inside a larger composed component (button → card → three-card section), the same group selection cascades upward. The goal: let editors/marketers pick a named group instead of manually assigning a design token to every individual prop. Gil Weil (new PM for Squad 4, component/token management) and Denise Stokowski gave feedback: concept is validated, reduces clicks, and directly answers a question designers consistently ask. Zach explained the M2 scope boundary (component and composed-component level only, not page/theme-level) and the reason for the boundary (mature design systems have cascading, code-level theme tokens that Contentful doesn't yet model). Denise flagged that Berlin workshop design partners specifically asked for "design grouping" and suggested Erin record a short demo video to share with them for early engagement/feedback.

## Key Context

### Design Groups Concept (Erin's Demo)
- A designer can add a "design group" to a component (e.g., button), give it a name (e.g., "soft style") and description, and assign specific design tokens to that component's props under that group name.
- Groups nest upward: a card component that uses a button can expose "which button design group(s)" are available when the card is used; a three-card-section component built from cards does the same one level higher.
- End result for the marketer/editor persona: instead of manually setting a design token for every prop, they just select a pre-built design group (e.g., "soft card") and everything cascades down through the nested components automatically.
- Known gaps in the prototype (flagged by Denise and Erin): no clear UX yet for adding a new property into an existing design group (Denise suggested reusing the existing "add property" checklist pattern already used elsewhere in the panel); no decision yet on whether underlying individual prop values should be hidden/disabled once a group is applied, to guardrail against accidental edits.

### M2 Scope Boundary (Zach/Andrew)
- M2 target scope: design groups at the coded-component and composed-component level only.
- Explicitly out of scope for M2: page-level or theme-level theming (e.g., swapping a "Thanksgiving" vs. "Christmas" theme across an entire site), because mature design systems represent themes as cascading, code-level token substitution at a root level that Contentful doesn't currently model — introducing that scope now was judged too large for M2.
- Working terminology: token identifiers like `primary.color` resolve to a single token at the M2 (component) scope; at a future page/theme scope, the same identifier could resolve to different underlying tokens depending on which theme is active.

### Team/Ownership Context
- This work is being picked up by Zach's team (not the core EXO product teams in Europe, who are described as swamped) specifically because of prior design-system-import (DSI) experience with components and tokens.
- Framed as new territory: the team contributing to core EXO product functionality (not just DSI) for the first time, in direct response to Design Partner Program (DPP) feedback.

## Customer Signals

- Denise: the "how do I manage design tokens/props across many components" question comes up "every time" the team talks through design properties with a designer in the room during partner conversations — a consistent, recurring pattern.
- Denise recalled a specific partner variant: wanting to use the same set of components across multiple brands (Brand A vs. Brand B), each with a different color set, while keeping the same underlying component structure — directly maps to the design-groups concept.
- Specific Berlin workshop design partners explicitly said "design grouping would be super helpful" when it came up.
- Gil (new PM, Squad 4): validated the concept as solving a real problem and reducing clicks, though noted he's too new to the team to be the most authoritative reviewer yet and offered to set up a follow-up with the more tenured PMs (Sarah and Francesco) early the following week.

## Requirements

- Design Groups must operate at the coded-component through composed-component level for M2 — no page or theme-level grouping in this milestone.
- UX needed for adding a new property to an existing design group (currently missing from the prototype) — likely reusing the existing "add property" checklist/panel pattern.
- Guardrail behavior needs to be decided: whether individual prop values remain visible/editable, are shown disabled, or hidden entirely once a design group is applied — potentially tied to user permission level (designer vs. editor).
- Consistent labeling/display behavior requested by Zach: whatever name a designer gives a group should visibly cascade/display the same way at the next level up, so the relationship is clear to the end user.

## Decisions

- M2 scope for Design Groups confirmed as component and composed-component level only; page/theme-level theming explicitly deferred as a future, larger-scope capability.
- Zach's team (not core EXO teams in Europe) will own building this feature, leveraging existing DSI/component-and-token expertise.
- Plan to produce a short demo video of the prototype to share with Berlin workshop partners in the shared partner channel, to build engagement and gather early feedback.

## Open Questions

- What's the right UX pattern for guardrailing/hiding individual prop values once a design group has been applied?
- Should a follow-up session be scheduled with the more tenured token/component PMs (Sarah and Francesco) once Gil is further ramped up?

## Action Items

### Zach
- [ ] Help Erin record/produce the Design Groups demo video for Berlin workshop design partners (offered to record it if needed).

## Links And Source References

- Raw transcript: [`sources/2026-09-11-design-groups-discovery.txt`](../../sources/2026-09-11-design-groups-discovery.txt)
- Related: [DSI Power Hour — Design Groups — September 11 2026](2026-09-11-dsi-power-hour-design-groups.md) (same-day follow-on discussion with the broader team, M2 scope re-confirmed, DPP demo/Denver in-person planning)
- Related: [Design Groups Brainstorm with Erin — September 11 2026](2026-09-11-design-groups-brainstorm-erin.md) (same-day 1:1 edge-case brainstorm with Erin — multi-group conflict resolution, state-vs-token modeling, group variants)
