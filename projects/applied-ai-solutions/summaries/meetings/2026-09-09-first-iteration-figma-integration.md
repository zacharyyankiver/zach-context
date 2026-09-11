---
title: "First Iteration Figma Integration"
date: 2026-09-09
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Andrew Westgard", "Denise Stokowski"]
customers: []
topics: ["figma-integration", "design-groups", "responsive-design", "exo", "composed-components"]
status: processed
confidence: medium
---

# First Iteration Figma Integration

## Executive Summary

Zach pulled together a last-minute alignment call with Andrew and Denise ahead of an upcoming call with Scott Rouse, prompted by a Friday discussion with Ben where Figma Integration came up. Goal: get the three of them aligned on two initiatives before talking to Scott, since Scott is "super smart and opinionated" and can steer direction if the team isn't unified. The two initiatives: (1) leveraging Figma variants to help establish Design Groups in ExO, versus solving the same problem via design-system-import (DSI) alone without a Figma dependency; and (2) solving responsive/breakpoint behavior for composed components, which Ben flagged as a new/underappreciated blocker. Andrew worked through the architectural root cause: ExO's composed components have no concept of "state" (interaction behavior) — that only exists in coded components — so any Figma-driven attempt to fully define a composite component's behavior across variants and breakpoints likely requires generating new coded components (via automated PRs to the customer's GitHub repo) rather than trying to solve it purely through composition in ExO. The call surfaced a recurring terminology conflict ("state" vs. "style variant") tied back to Scott's framing, which the group worked to disambiguate. Denise proposed looping in Luca (a developer on Contentful's own marketing/web team) for hands-on discovery of how responsive behavior is actually handled today; Zach agreed and asked Denise to set up that session.

## Key Context

### Two Figma Integration Initiatives Framed
1. **Design Groups via Figma variants**: use variants defined in a customer's Figma file to help auto-establish Design Groups in ExO, instead of requiring a designer to manually build them in ExO from scratch. Open question: how much of this can already be solved via design-system-import (DSI) alone (reading the code base) without a Figma integration at all — if DSI closes most of the gap, this initiative's priority could be pushed down the road. Zach's caveat: some code bases define design tokens in a separate place from the component/UI representation, meaning ExO may still need Figma to discover the connection DSI alone can't infer.
2. **Responsive behavior for composed components**: new blocker surfaced by Ben — ExO isn't yet built for multiple channels/breakpoints, and there's no defined mechanism for what happens to a composed component's sub-pieces (stack, reflow, swap components) as the surface shrinks from desktop to tablet/mobile. Team's working theory: this planning already happens in Figma (designers lay out the same page across multiple breakpoints), so that information could be leveraged to drive ExO's responsive behavior.

### Architectural Root Cause (Andrew's Analysis)
- Coded components (React) fully encapsulate state, variants, and enumerations — importing them via DSI already surfaces all of that behavior.
- Composed components in ExO have **no concept of state or variant** — this is a fundamental architecture gap, not a UI gap. To represent a component with multiple variations today, each variation would need to be built as its own separate composed component.
- Conclusion Andrew reached (also independently reached by Ben, per Andrew): the way forward is likely **code generation** — using Figma to define every instance/enum/behavior a designer wants (including responsive behavior), then generating an actual coded component from that definition (potentially via automated PRs to the customer's GitHub repo), rather than trying to solve variant/responsive behavior purely inside ExO's composition model.
- Designers could define a hero's mobile states/behavior fully in Figma, export via Figma integration as a coded component, and then surface its enumerations as "style variants" — sidestepping the composed-component state gap entirely for that component.

### Terminology Disambiguation: "State" vs. "Style Variant"
- Recurring confusion traced back to Scott Rouse's usage: when Scott says "state," he often means a meaning-changing variant (e.g., primary/secondary/tertiary button), not true interaction state (hover, active, etc.).
- Team's agreed distinction: **state** = interaction/hover behavior — out of scope for ExO entirely; must be handled in code, ExO does not and will not manage it. **Style variant** (or just "variant") = a property that changes a component's fundamental meaning (e.g., primary vs. secondary button) — this is what Design Groups should manage.
- Denise flagged "variant" alone is a loaded/overloaded term internally (collides with personalization variants), suggesting a qualifier like "style variant" for clarity in internal conversations.
- Distinguished from **theme/mode** changes (e.g., dark mode, holiday theme): a token/variable-level change that cascades across an entire page without changing any single component's fundamental meaning — different from a style variant, and something Figma is well-suited to help define.
- Denise's mental model, confirmed by Andrew: composed components resolve entirely into coded components at render time — a composed component has no independent behavior beyond what's already defined in its underlying coded components. If a state change is needed, it fundamentally has to be handled in the code of the underlying component.

### Responsive Behavior — Open Architecture Question
- Denise's clarifying question: is the expectation that responsive behavior is handled by the same components simply reflowing (size-based), or does the actual composition of the experience change (e.g., horizontal cards on desktop becoming vertical/stacked cards on mobile)? Unclear whether this can be a composed-component concern at all, or whether it necessarily pushes back into code.
- Denise's framing: fundamentally, a template is ExO's largest/most significant composed component — so the responsive question is really "what would happen to a template (e.g., a page with 15 repeated card components) once viewed on mobile — does it become a carousel, a stacked list, something else?" This is currently unknown/unsolved.
- Zach's hypothesis: having both the customer's coded components and their Figma design (including its responsive variants across breakpoints) should be enough to generate the correct responsive code and submit it as a PR back to the customer's repo — but this needs validation via discovery, not just assumption.
- Zach reiterated a guardrail for the solution: ExO should not be opinionated about a fixed set of responsive primitives/patterns (e.g., always stack hero content the same way) — customers should retain control over their own responsive design decisions; ExO needs to surface and respect whatever pattern the customer's own components/design already define.

## Customer Signals

- Denise recalled a Design Partner workshop example: one partner ended up building a needed composed-component-like capability directly into their own codebase because they couldn't find a way to achieve it fundamentally within ExO — direct evidence of the composed-component/state gap causing real partner friction.
- Denise noted marketers she's spoken with consistently care about experiences working correctly across both web and mobile web, the two primary surfaces they need to support.

## Requirements

- Design Groups: guardrail-based UX where a designer defines allowed design groups (style variants) at whatever level makes sense — atomic component, composed component, or page/template level — and marketers select from that guardrailed list rather than picking raw tokens.
- Any solution must respect the state vs. style-variant distinction: ExO should never attempt to manage true interaction state; only meaning-changing style variants are in scope for Design Groups.
- Responsive behavior handling should not impose a fixed, opinionated set of standard primitives on customers — needs to be able to reflect the customer's own responsive design decisions, sourced from Figma and/or their codebase.
- Needs a defined mechanism (likely Figma-informed code generation with automated PRs) for producing new coded components/behavior that ExO's composed-component model cannot natively represent.

## Decisions

- Team aligned (ahead of the Scott Rouse call) that both Figma and code contain the necessary variant/theme/grouping information, and the integration's job is to surface and reconcile that information — not to fabricate new concepts of state inside ExO.
- Agreed responsive behavior for composed components is a real, previously underappreciated gap requiring dedicated discovery before a solution direction is chosen.
- Decision to pursue hands-on discovery with a real developer (Luca, from Contentful's own marketing/web team) rather than continue reasoning about the problem in the abstract among Zach, Andrew, and Denise alone.
- Left the ultimate responsive-solution architecture (e.g., automatic code generation via PR) to engineering to decide, rather than prescribing it in this discussion.

## Open Questions

- How much of the Design Groups problem can DSI alone solve (without Figma) by reading the customer's code base, and does that reduce the priority/need for a Figma-driven variant-detection feature?
- What actually happens today, in practice, when a composed template (e.g., a repeated card layout) needs to become responsive — does it change composition (e.g., carousel vs. list), or just reflow visually? Unknown without further discovery.
- Does pulling responsive-behavior information from Figma meaningfully help solve this gap, or is it a dead end? Zach's hypothesis is unconfirmed.
- Is automated code generation (with PRs submitted to the customer's GitHub repo) the right mechanism to bridge Figma-defined behavior into ExO's coded-component model?

## Action Items

### Zach / Denise (co-owned)
- [ ] Set up a discovery session with Luca (developer on Contentful's own marketing/web team) to understand how responsive behavior for composed components/templates is actually handled today, and whether Figma-derived information can help solve it in ExO.

## Links And Source References

- Raw transcript: [`sources/2026-09-09-first-iteration-figma-integration.txt`](../../sources/2026-09-09-first-iteration-figma-integration.txt)
- Related: [Weekly Figma Check-in — September 9 2026](2026-09-09-weekly-figma-checkin.md) (same-day follow-up where Luca discovery is reiterated and scheduling discussed)
- Related: [Design Groups Discovery — September 11 2026](2026-09-11-design-groups-discovery.md) (Design Groups concept demoed two days later)
