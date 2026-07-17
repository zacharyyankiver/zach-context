---
title: "Design Tokens for ExO Agent"
date: 2026-07-17
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Stephen Gormley, Elliot Massen, Erin Sandoval, Zachary Yankiver, Tyler Washington, Tyler Collins, Michael Pineiro, Daniel Werner]
customers: []
topics: [design tokens, ExO agent, design system import, design token API, DSI M2 scope, Beta scope, GitHub integration]
status: processed
confidence: high
---

# Design Tokens for ExO Agent

## Executive Summary

Stephen Gormley and Elliot Massen (ExO agent team) synced with Zach on a blocker for the experience orchestration (ExO) agent: once it assembles an experience (template + components + content), it also needs to set design properties (colors, spacing, contrast, etc.), but design tokens imported via Design System Import (DSI) are only opaque pointers/identifiers (e.g. "font-primary"), not resolved values. They asked whether Contentful could start storing resolved token values or provide a way to resolve them on demand. Zach explained the intentional architecture decision *not* to store resolved values (to avoid a second source of truth that drifts from the customer's codebase), pointed to the existing Design Token API (built by Tyler Washington) as a possible lever, but confirmed today it's one-way (pull opaque references into Contentful only) — there's no live "resolve identifier → actual value" endpoint. That resolution capability is a further-out step in DSI's roadmap, after the near-term Beta focus (GitHub integration + auto-assigning tokens to components on import) and separate from M2. Stephen plans to loop in Tyler Collins and Michael Pineiro (both in Berlin the week of 7/27) to dig further and follow up with Zach's team once they've scoped the actual gap.

## Key Context

- ExO agent flow today: user asks for something → agent selects template → adds right components → adds content. Missing piece: setting design properties (e.g., "make the button contrast better," "reduce padding for a visually heavy blog").
- Zach's assumption going in matched Stephen's: agent should just read guardrails/tokens already sitting in the component library after DSI import. Reality check: DSI imports design tokens as opaque unique identifiers referencing where the value lives in the customer's source code — not the resolved value itself.
- Design Token API (built by Tyler Washington, has its own PRD/RFC) exists to go back and forth via that opaque identifier reference and pull the real value into Contentful — but it's currently **one-way pull into Contentful**, not a live/on-demand resolver the ExO agent could call at runtime.
- Elliot flagged that a resolver would need to be careful: token values can be dynamic/conditional and must stay channel-agnostic — not something ExO should hardcode access to naively.
- Contentful's current design system import (DSI) already imports tokens and components *separately*, forcing users to go into ExO and manually assign token values to components today — described by Zach as "a big pain point."
- DSI roadmap for the token/component gap (in order):
  1. Near-term (**Beta**): ship GitHub integration for DSI (currently only supports local source-code linking) so it can pull source code and generate a JSON version of the design system for ExO to use.
  2. Next: auto-assign tokens to components from front-end code analysis, so the mapping comes in via the import instead of manual assignment.
  3. Further out (not yet scoped for Beta or **M2**, end of October): expose actual resolved token values (not just opaque identifiers) somewhere in the API for the agent to leverage.
- The decision not to store resolved values traces back to an architectural debate Zach wasn't fully close to (points to Tyler Collins for detail) — but Zach's own reasoning: storing resolved values creates a sync/consistency burden every time a designer changes token values (e.g., rebrand), which the team intentionally didn't want to own.
- Two RFCs exist: the Design Token API RFC and an M2 model-alignment update RFC, plus a RAPID doc with deeper debate on this exact question (referenced by Zach, links dropped in the meeting chat — search Confluence for "design system import source" / design tokens RAPID, likely authored by Daniel Werner, not Dinesh's doc).
- Stephen: this capability is fairly central to ExO's credibility — "if the agent can't do anything with design properties, it'll feel incomplete" — though there's no hard usage data yet since ExO has no active users.
- Michael Pineiro (DSI opportunity lead, deeply familiar with the Design Token API) is doing a guest sprint/half-sprint in Berlin starting the week of 2026-07-20 (the week before the summit) to collaborate with the upgrade team, giving good timezone overlap with Stephen/Elliot's follow-up.

## Requirements

- ExO agent needs a way to obtain actual (resolved) design token values, not just opaque identifiers, to set design properties on generated experiences.
- Any resolution mechanism must remain agnostic to cross-channel rendering (per Elliot) rather than assuming a single rendering context.

## Decisions

- Contentful intentionally does not store resolved design token values today, to avoid owning consistency/sync burden when token values change in the customer's codebase (rebrands, etc.).
- Resolving actual token values for the ExO agent is out of scope for both Beta and M2; DSI's near-term Beta focus is the GitHub integration + auto-assignment of tokens to components.
- Stephen/Elliot's ask is not urgent for their own M2 either — Stephen confirmed their team also targets M2, giving some breathing room before a deeper cross-team solution is needed.

## Open Questions

- Can the current Design Token API be enhanced to support live/on-demand resolution of token identifiers to actual values (not just one-way pull into Contentful), and would that fit within DSI's Beta/M2 scope without blowing it up?
- What was the original architectural rationale (per Tyler Collins) for deciding not to store resolved token values, and does it still hold given the ExO agent's needs?
- Does the RAPID doc (Daniel Werner's, not Dinesh's) already resolve this debate, or is it still open in the comments?
- If Contentful can't resolve values outside of live-preview-configured rendering, is there any DSI-import-time capture opportunity (e.g., snapshotting identifier→value at initial import) that could partially unblock the ExO agent?
- What are Michael Pineiro's exact guest-sprint dates in Berlin, so Stephen/Elliot can time their follow-up conversation with him and Tyler Collins?

## Action Items

- Zach to check the calendar for Michael Pineiro's Berlin guest-sprint dates (approx. week of 2026-07-20, the week before the summit) to help Stephen/Elliot time their follow-up.
- (Stephen, not Zach) Reach out to Tyler Collins and Michael Pineiro in Berlin next week to dig into the design-token resolution gap and RAPID doc history.
- (Elliot, not Zach) Review the linked RFCs/RAPID doc and follow up with commenters (e.g., Manuel) to get to the bottom of where the "store resolved values" debate landed.

## Links And Source References

- Design Token API RFC/PRD (built by Tyler Washington) — search Confluence.
- M2 model-alignment update RFC — search Confluence.
- RAPID doc on design system source / design tokens (likely authored by Daniel Werner) — link dropped in meeting chat, not captured in this transcript.
- Raw transcript: [2026-07-17 Design Tokens for ExO Agent](../../sources/2026-07-17-design-tokens-exo-agent-transcript.txt)
