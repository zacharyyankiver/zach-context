---
title: "Design Sets Prototype Review — Zach / Andrew"
date: 2026-09-24
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Andrew Westgard"]
customers: []
topics: ["ExO", "design-sets", "composed-components", "design-partner-program"]
status: processed
confidence: high
---

# Design Sets Prototype Review — Zach / Andrew — September 24 2026

## Executive Summary

Andrew Westgard walked Zach through his in-progress Design Sets prototype (built ahead of taking PTO, in collaboration with Tyler) before the Wednesday Denver DPP onsite. The prototype currently supports creating sets at both the coded-component level (e.g., a button) and the composed-component level (e.g., a hero), which surfaced a scope mismatch with Zach's understanding of the RFC: sets were meant to live only at the composed-component level to avoid the infrastructure cost of tracking a nested nested-nested set tree. Zach raised a UX concern about visibility — when building a set for a composed component, child components like buttons only show up as already-applied children, so there's no way to see or manage a button-level style variation that isn't one of the pre-defined child presets. Andrew floated a longer-term idea (to validate with Emma/Emily) of hoisting lower-level component properties up so a composed-level set could still mimic that granularity without literally storing the nested tree — explicitly flagged as post-beta, not current scope. They aligned that coded-component-level sets are a solution/beta-scope limitation Zach has been pushing back on, not a settled timing decision, and agreed the value of top-down (button-first) governance still holds conceptually even if it can't ship in beta. Andrew demoed the resulting template/experience flow (default vs. inverse hero styling, section-level "emphasize" sets that lock some props like button color while leaving others like background color open to a marketer-approved palette) and confirmed which parts of the prototype (Button, Hero Basic, Hero Basic Template, Experiences → Blog → Hero Test) are stable enough for Zach to demo independently — button and its template are currently broken.

## Key Context

- **Customer value framing (Andrew's articulation)**: Design Sets exist to give designers governance over the visual/design-property choices a marketer can make while composing experiences — reducing the list of tokens a marketer has to understand and select, while preserving some creative flexibility. Andrew believes the current prototype direction still satisfies this problem/value fit despite scope questions raised in this session.
- **Andrew's mental model**: sets should be built the way a designer actually works — bottom-up, starting from the smallest block (e.g., button) and working up through composed components (hero) to templates and eventually full pages, if a team wanted to invest the effort.
- **Scope conflict surfaced**: Andrew's prototype lets you create a design set directly on a coded component (e.g., a "Button Primary" variant setting border color and text color). Zach flagged that per his understanding of the RFC, sets should only be creatable at the composed-component level — not at the lowest coded-component level — specifically because supporting arbitrary nested-tree set storage would require additional infrastructure work not currently planned. Andrew acknowledged this would require "slight variation" to his prototype but said it still gets the demo point across either way.
- **Hero (composed component) set demo**: Andrew built a "Default Styling / Basic Hero" set — background white, title black, description black — and assigned both hero buttons to use the "primary" button-level set/style, illustrating a marketer being locked into a single approved button treatment at the hero level rather than freely picking a button color.
- **Zach's UX/visibility concern**: When creating a design set at the composed level, child components (like button) are not shown as independently editable/settable — they only appear as already-applied children. If a marketer or designer wanted a button treatment that isn't one of the existing lower-level presets (not "primary" or "secondary," e.g., some custom style used only within a larger composed set), there's currently no way to see or manage that within the composed-level set-creation flow.
- **Why sets are scoped to the composed level (Zach's explanation of the RFC rationale)**: Storing and managing a full nested tree of sets down to the lowest-level component would have required additional infrastructure investment; the beta-scope compromise was to only support sets at the composed-component level, meaning composed-level sets have to assign all child-component values directly (not inherit/import a separately-defined lower-level component's preset).
- **Consequence Andrew called out**: a button-level "primary" set configured at the coded-component level does **not** automatically translate/cascade up into a composed component — you'd have to separately set the equivalent background/border/text values again at the composed level. Andrew's earlier assumption (that a lower-level set would just flow upward into a composed set) does not hold under current scope.
- **Andrew's "hoisting" idea (future direction)**: if the lower-level (coded-component) properties for a composed component were hoisted up into the composed component's own property list, a composed-level design set could apply values that happen to mimic the styling behavior of applying a lower-level set — without literally storing/referencing a nested set tree. Andrew plans to socialize this idea with Emma/Emily as a designer-governance concept (building the smallest block up) — explicitly not expected to land in beta.
- **Template/experience-level demo**: Andrew showed a hero template with two selectable style sets ("default" and "inverse") and a separate, independently combinable "size" set (e.g., a more compact hero) — sets can stack when non-conflicting. Zach flagged this combined-sets pattern (a style set + a size set applied together) as something Andrew should keep iterating on ("that's your area of expertise"); Andrew was not yet sure this stacking pattern is the right one.
- **Section-level flexibility example (from Amr's earlier feedback)**: Andrew demoed a hypothetical "emphasize" section-level set that changes the button set to primary and could control layout/text size, but deliberately leaves the background color open to a pre-approved token palette — mirroring today's existing background-token marketer workflow — so a marketer retains some creative flexibility (e.g., choosing an approved "purple" for one of four sections) without full open-ended control.
- **Coded-component-level sets — standalone use case Zach still wants to solve for**: Zach reiterated a concern he's been pushing on: what if someone wants a button to have many variants usable standalone (e.g., placed directly on a page, outside any composed component)? Under the "sets only at composed level" model, a coded component used on its own (not wrapped in a composed component) behaves the same regardless of sets, unless it already has a variant enum brought in as a content/design property. Zach called this more of a **solution limitation than a timing limitation**, and said it's fine if it has to land as a future iteration rather than in beta.
- **Governance vs. flexibility trade-off**: Andrew raised an open design question — should a marketer/builder be able to bypass sets entirely at the composed-component-creation step (e.g., skip governance to quickly make a one-off "Halloween orange button" for a themed composed component) — and how tightly governed the system should be is still an open call.
- **Prototype access for Zach's independent testing**: Andrew confirmed the demo path is Button → Hero Basic → Hero Basic Template → Experiences → Blog → Hero Test (named "hero test" somewhat arbitrarily). **Button and the button template are currently broken** — Zach should stick to Hero Basic and Hero Basic Template. Card was also configured (by Aaron) and can technically accept a set with existing properties, but Andrew has only fully tested the button/hero/template/experience workflow end to end and recommends Zach stick to that for the DPP story.
- **Prototype link**: shared via GitHub repo and a Vercel-hosted bridge link (sent directly to Zach during the call).

## Customer Signals

None identified — this was an internal prototype review, not a customer-facing session. Context originates from Design Partner Program feedback patterns referenced indirectly (Amr's section-flexibility example, general marketer governance framing).

## Requirements

- Resolve whether/how coded-component-level (standalone button) design sets can be supported, even if only as a future iteration beyond beta, given the recurring ask for standalone-usable button variants outside composed components.
- Investigate hoisting lower-level (coded-component) properties up into composed-component property lists as a path to mimic nested-set functionality without the infrastructure cost of storing a full nested set tree — post-beta scope, needs designer-governance validation with Emma/Emily.
- Define the UX for surfacing/managing a child component's non-preset styling need within a composed-level set-creation flow (currently invisible/unaddressed).
- Decide on the right interaction pattern for combining multiple independently-scoped sets (e.g., style set + size set) applied to the same component/section — flagged as Andrew's area to keep refining, not yet locked.
- Decide how tightly governed vs. flexible the system should be — specifically whether a builder can bypass sets to make a one-off styling exception at the composed-component level.

## Decisions

- Confirmed (per RFC, pending Tyler/Jared double-check): design sets will **not** be created at the coded-component level in the current solution scope — only at the composed-component level — due to the infrastructure cost of supporting a fully nested set tree.
- Confirmed: a coded-component-level style setting does not automatically cascade/translate upward into a composed component under the current scope; composed-level sets must independently assign values to their child components.

## Open Questions

- Is the "sets only at composed level" limitation strictly technical/infrastructural, or is there room to revisit it — Zach to confirm with Tyler (and Jared) whether this is confirmed as the RFC direction or if something new has come up.
- Should hoisting lower-level properties up into composed components become a real roadmap item, and does that design pattern actually satisfy the designer-governance use case Andrew described (building the smallest block up)? Needs review with Emma/Emily.
- What is the right pattern/UI for combining independently-scoped sets (e.g., style + size) on the same component or section?
- How governed vs. flexible should the system be — should builders be able to bypass sets entirely for one-off styling needs at the composed level?
- Is "Card" (configured by Aaron) viable enough to demo, or should the DPP story stick strictly to Button/Hero/Hero Template?

## Action Items

- **Zach (owner)**: Confirm with Tyler and Jared whether "no coded-component-level sets, composed-level only" is still the confirmed RFC direction, or whether anything new has surfaced.
- **Zach (owner)**: Use the prototype (Hero Basic, Hero Basic Template, Experiences → Blog → Hero Test path — avoid Button, which is currently broken) to prep for the Wednesday Denver DPP onsite demo.
- **Andrew (not Zach-owned)**: Make edits to the prototype Wednesday before the next session; remove leftover stray UI ("combine another set" — a Claude injection artifact from an unrelated part of the conversation) before further demos; continue collaborating with Tyler on alignment; socialize the property-hoisting idea with Emma/Emily.

## Links And Source References

- Prototype: shared via a GitHub repo and a Vercel-hosted bridge link (sent directly to Zach in-call; no explicit URL captured in the transcript).
- Referenced but not linked: the Design Sets RFC (basis for the composed-level-only scope decision).
