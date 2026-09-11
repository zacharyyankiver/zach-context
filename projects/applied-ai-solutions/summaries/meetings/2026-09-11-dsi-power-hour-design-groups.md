---
title: "DSI Power Hour — Design Groups"
date: 2026-09-11
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Tyler Washington", "Andrew Westgard", "Ryun Song", "Tyler Pina", "Harika Kondur"]
customers: []
topics: ["figma-integration", "design-groups", "exo", "dsi", "m2"]
status: processed
confidence: high
---

# DSI Power Hour — Design Groups

## Executive Summary

Follow-up team session (day after the Design Groups Discovery meeting) to align the broader DSI team on scope for the Design Groups feature ahead of M2 (target: November). Zach re-walked the team through Erin's demo and confirmed the M2 scope boundary: design groups at the component/composed-component level only, explicitly excluding page/theme-level theming due to the cascading-token complexity that introduces. The team debated whether a dedicated "management view" for design groups (Option B) is needed for M2 versus keeping groups tied directly to components (Option A, already built by Erin) and agreed to prototype both for side-by-side comparison ahead of two upcoming customer touchpoints: a design partner video demo and an in-person Design Partner Program (DPP) session on the 22nd. Andrew raised a promising idea — that a coded component's existing "variant" design property might function as an automatic, pre-built design group — which led to a deeper discussion of whether DSI can/should algorithmically map token-to-prop relationships within a variant, ultimately scoped as a stretch goal rather than core M2 work. Zach closed by agreeing to write a one-pager covering Option A, Option B, and the stretch goal.

## Key Context

### M2 Scope Confirmation
- Recap from the prior day's side conversation: page/theme-level design grouping was discussed as the larger, "blue sky" version of this feature, but introduces cascading-token complexity (e.g., a `primary.color` token resolving to different hex values depending on which theme — Christmas vs. Thanksgiving — is active) that the team agreed not to tackle for M2.
- M2 scope confirmed: design groups apply at the coded-component through composed-component level. Creating a design group = assigning a token to a prop within a named group/instance; in the experience, users pick from a dropdown of defined groups and all associated prop values auto-populate.
- Ryun Song's two-part summary of M2, confirmed correct by Zach: (1) users have a way to define groups, and (2) when composing components, they can apply a group instead of manually assigning each prop.
- Zach re-ran Erin's demo live for the team (button → card → three-card section, stacking design groups upward) to refresh everyone's understanding.
- Open/unresolved detail: whether individual prop values remain visible-but-editable, are hidden, or gated once a group is applied — intentionally left TBD/out of scope to avoid adding complexity.

### Management View Debate (Option A vs. Option B)
- Ryun asked whether there's a management view for handling many groups (e.g., 15+) in one place.
- Tyler Pina noted a dedicated management view (shown in the main design-system sidebar) would require significant alignment to place correctly, whereas keeping groups tied to components (as already built) needs less alignment overhead — tradeoff being some potential duplication of groups across components under the component-tied approach.
- Team agreed: no management view is required to deliver the core M2 value (auto-populating props, removing the need for marketers to understand tokens) — decided to leave a management view as a "fast follow" rather than block M2 on it.
- Terminology locked in for discussion: **Option A** = Erin's already-built component-level design groups UI; **Option B** = a separate/dedicated design-groups management page (create a group from a blank canvas, attach it to a list of components/props/tokens, see the trickle-down impact in one view).
- Andrew tasked with prototyping Option B so the team can compare Option A vs. Option B side by side, sized for level-of-effort, ahead of the upcoming partner touchpoints.

### Customer Validation Plan
- Plan to share a video demo of the current design-groups concept with the Design Partner Program (DPP) partners for early feedback.
- In-person DPP session scheduled for the 22nd, where partners will go through EXO and DSI first, then get exposure to the design-groups vision — used as a checkpoint on whether the lack of a management view is a blocker for partners.

### Variant-as-Automatic-Design-Group Idea (Andrew's Theory)
- Andrew raised a question about what a "variant" design property (an enum) means when a coded component is imported via DSI, and floated a theory: a component's existing coded variant (e.g., "primary" button) is effectively already an alias for a pre-defined set of design-property values — meaning coded components may already contain most of what's needed to auto-generate design groups, without requiring the designer to manually create a new one (e.g., a "primary" group) if a matching variant already exists in code.
- Tyler Pina confirmed DSI already recognizes variant types during import, but noted the deeper relationship (which specific token maps to which prop for a given variant value) is currently defined only in the developer's front-end render logic — not something Contentful/DSI currently scrapes or encodes.
- Discussion concluded that whether DSI can algorithmically decipher token-to-prop mappings within a variant (by scraping front-end code) is an open research question, explicitly scoped as beyond M2 — parked as a stretch goal, not a blocking dependency.
- Tyler Pina committed to spending some exploration time (that day and possibly Monday) evaluating whether such group-mapping-during-import is feasible, using public component/design-system codebases (not Forma 36, per Zach's guidance, since Contentful's own design system is more mature than most customers') — explicitly deprioritized relative to shipping Option A/B.

### Scope Discipline (Zach's Framing)
- Zach repeatedly anchored the group on the M2 deadline: "M2 is November, whatever. What can we deliver by then?" — cautioning against layering DSI enhancements onto design groups, since that would double effort across both the UI and the underlying design-system-import work already in flight for M2.
- Explicit call: pursue Option A + Option B as the core M2 deliverable; treat the variant/DSI-recognition exploration as a stretch goal only, not a priority for Tyler Pina's time.

## Customer Signals

None new in this session (internal alignment meeting); references the Berlin workshop and general DPP partner interest already captured in the Design Groups Discovery meeting.

## Requirements

- Design Groups core mechanic (M2): named group → token-to-prop assignment at component/composed-component level; user applies via dropdown at the experience level.
- Deliver both Option A (component-tied groups, already built) and Option B (dedicated management view/page) as comparable prototypes, sized for level of effort, ahead of the partner video demo and the September 22 in-person DPP session.
- No management view required to ship M2's core value — deferred as a fast follow pending partner feedback.
- Variant-to-design-group auto-generation and DSI-side token/prop-relationship recognition are explicitly out of M2 scope — treated as a stretch goal contingent on available research time.

## Decisions

- M2 scope for Design Groups confirmed: component/composed-component level only; no page/theme-level theming.
- No dedicated design-groups management view required for M2 — deferred as a fast follow, contingent on DPP/partner feedback from the video demo and the September 22 in-person session.
- Both Option A and Option B will be prototyped and sized so they can be compared side by side, rather than committing to one immediately.
- Variant-driven automatic design-group generation (Andrew's theory) and any DSI-side token/prop-mapping recognition work is scoped as a stretch goal, not core M2 work, and is not a priority for Tyler Pina's time.
- Zach will write a one-pager (not a full PRD/waterfall doc) covering Option A, Option B, and the stretch goal, to serve as a lightweight reference rather than a blocking process step.

## Open Questions

- Is a design-groups management view actually required by partners, or will the component-tied approach (Option A) be sufficient? To be tested via the video demo and the September 22 in-person session.
- Can DSI algorithmically determine which design tokens map to which props within a given coded variant (e.g., "primary" button), or is that relationship only ever knowable from the developer's front-end render logic? Tyler Pina exploring this as time allows.
- If groups are tied 1:1 to components (Option A) rather than centrally managed (Option B), how much duplication of groups across components is acceptable for M2, and does that change once real usage patterns emerge?
- Should DSI eventually reference/scrape a customer's existing front-end code to infer variant-to-token relationships, or should Contentful stay unopinionated about how customers structure their front-end and only reflect what's defined in code?

## Action Items

### Zach
- [ ] Write a one-pager covering Design Groups Option A (component-tied), Option B (dedicated management view), and the variant/DSI-recognition stretch goal.

## Links And Source References

- Raw transcript: [`sources/2026-09-11-dsi-power-hour-design-groups.txt`](../../sources/2026-09-11-dsi-power-hour-design-groups.txt)
- Related: [Design Groups Discovery — September 11 2026](2026-09-11-design-groups-discovery.md) (prior-day demo and initial partner-feedback discussion that this session builds on)
- Related: [Design Groups Brainstorm with Erin — September 11 2026](2026-09-11-design-groups-brainstorm-erin.md) (1:1 edge-case brainstorm with Erin the same day — multi-group conflict resolution, state-vs-token modeling, group variants)
