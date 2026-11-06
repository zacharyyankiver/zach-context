---
title: "Weekly Product Design Review — Design Sets"
date: 2026-11-06
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Andrew Westgard", "Karl Rumelhart", "Emily McCammon", "Amr Elgeddawy", "Daniel Amann", "Toni Wowtscherk", "Denise Stokowski", "Zachary Yankiver"]
customers: ["AKQA", "Envoy Digital", "Snap", "Salesforce"]
topics: ["ExO", "design-sets", "composed-components", "template-level-sets", "detach", "permissions", "merging", "naming"]
status: processed
confidence: medium
---

# Weekly Product Design Review — Design Sets — ~November 6 2026

> Date estimated. This is the early Friday review where Andrew presented to Karl (referenced in the Emily 1:1 and in Matrix Planning). The transcript starts mid-presentation.

## Executive Summary

Andrew presented the Design Sets problem, customer signals, prototype walkthrough, and alternative code-first approach to Karl and the design/product group. Karl called it "unquestionably needed" and "pretty foundational." He warned that relying on the code fallback "pushes everybody to do everything in code" and defeats ExO's purpose. The discussion converged on gaps to explore next. Sets need to be **template-level or experience-level** (one switch across many components). Sets need **detach/reset** at the design-system level, modeled on binding. **Permissions** could let designers override where marketers can't. Detached state needs **discoverability**. Existing **binding/merge patterns** should be reused rather than inventing new ones. Zach said template-level sets were deferred to move fast, but since priority has been pushed out they can come back into scope, at least directionally.

## Key Context

- **Model**: a *set* is a bundle of design properties (e.g., "emphasis"). A *variant* (naming not final; "instance" is an option) is the value assignment (default / subtle / inverse). The marketer sees one dropdown instead of many token pickers.
- **Scope**: composed components only. Coded components get best-practice guidance (variant/size enums) to avoid a parallel design system.
- Properties in a set are **locked**. Properties left out of any set can stay public with allowed tokens. A property can't belong to two sets.
- Emily: locking happens at the composed-component level, so a flexible coded component can be exposed differently across multiple composed components. Karl: that simplifies the concept.
- **Amr**: merge sets like bindings, giving one switch for a whole template or experience. Sets should also be detachable within design-system reuse (designer-only, with reset), which avoids duplicating components. Designers set the rules and marketers consume them. Andrew said detach is "my next to-do this afternoon."
- **Karl**: template-level sets could lessen the need for detach. He wants direction figured out even if it isn't in the first release. He also cautioned about the word "variant" ("86,000 variants of variant").
- **Daniel**: should lock/override be permission-based (designer can override, marketer can't)? Not yet considered.
- **Toni**: detached items need discoverability, plus roles and permissions.
- **Denise**: reuse existing binding/merge-design-property patterns. She also asked whether sets should be reusable across composed components (e.g., three hero variations). Andrew: bundling layout/size/boolean props into one set reduces the need for multiple components.
- Light/dark **modes** are explicitly steered clear of. Modes are token-override concerns (Snap's approach).

## Customer Signals

- **AKQA (DPP)**: background and text colors are separate token pickers, so an editor can pair inverse text with a light surface and fail contrast. A component-level variant would rule this out by design.
- **Applied Digital**: wants composed-component grouping with a variant concept.
- **Envoy Digital**: doesn't see designers configuring components and leans code-first (see [Envoy summary](../customers/2026-11-03-envoy-exo-design-variants-sets.md)).
- **Contentful marketing designers**: would join configuration if given a UI, which removes a developer bottleneck (see [Dev/Tory summary](2026-11-04-exo-design-variants-sets-dev-tory.md)).
- Salesforce conversation still planned.

## Requirements

- Explore template-level and experience-level sets or merging (one control spanning components).
- Support detach/reset of sets at design-system reuse points, with discoverability.
- Consider role-based override permissions.
- Align with existing binding and merge-design-property patterns.

## Decisions

- Template-level sets are pulled back into exploration scope, at least for direction (Zach).
- Composed-component-only focus remains for now.

## Open Questions

- Template-level sets vs. turning a section into one big composed component?
- Should sets be reusable across composed components?
- Permission-based overrides: who can break a set?
- Final naming for "variant"?

## Action Items

- **Zach (with Andrew)**: Work through template-level sets, permissions-based overrides, and detach scope, and settle direction even if it's not in the first release.
- Andrew: Prototype detach. Add structural (layout) properties to the prototype set example.
- Andrew: Continue customer validation, including Salesforce.

## Links And Source References

- Raw transcript: [2026-11-06-weekly-product-design-review-transcript.txt](../../sources/2026-11-06-weekly-product-design-review-transcript.txt)
- Prior: [Design Sets Prototyping Strategy](2026-10-26-design-sets-prototyping.md), [Design Sets Prototype Review](2026-09-24-design-sets-andrew-zach.md)
