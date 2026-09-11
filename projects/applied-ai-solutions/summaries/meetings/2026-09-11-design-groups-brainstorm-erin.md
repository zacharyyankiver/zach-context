---
title: "Design Groups Brainstorm with Erin"
date: 2026-09-11
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Erin Sandoval]
customers: []
topics: [ExO]
status: processed
confidence: medium
---

# Design Groups Brainstorm with Erin

## Executive Summary

Working session between Zach and Erin (design) to think through edge cases for
"design groups" — the mechanism for letting marketers apply design-token groupings
(e.g., primary/secondary, small/medium/large) to components in the Experience
Builder/Editor. Core tension: a component should be able to have multiple
independent groups applied at once (e.g., a color group AND a size group), but
today's model implicitly assumes one token per prop, which is too restrictive.
No final decision reached — Zach will capture the open questions in the
requirements doc (written with the "Grillby" skill) and the two will revisit next
week. Denise Stokowski reportedly reacted positively to the prototype as shown,
though hasn't yet seen these edge cases.

## Key Context

- Erin demoed the concept live in Figma (component variants: primary/secondary,
  small/medium/large) and in a working Experience Builder prototype (three-card
  selection use case).
- Multiple design groups need to be assignable to a single component
  simultaneously (e.g., "primary" group + "large" group), not just one group per
  component.
- Proposed conflict-resolution rule: whichever group has a **fixed-value prop**
  for a given property takes precedence. E.g., a "large" group's fixed sizing
  props supersede a "primary" group's (flexible) sizing, and vice versa for color
  props under "primary."
- Open design question on whether every design group needs at least one prop
  that maps one-to-one to a single design token (a "standalone" prop) — Zach's
  working hypothesis is that this shouldn't be a hard requirement, given
  state-vs-color and state-vs-variant scenarios.
- Discussed whether component **states** (hover, disabled) need to be modeled as
  design groups at all — working theory is that state styling is already handled
  by application/front-end code and doesn't need to be exposed as a configurable
  prop in Contentful. Flagged as an open question to dig into (how does the XO
  preview know how a button should look on hover if the component data has no
  state-related prop?).
- Erin raised an important conceptual distinction (echoing feedback Andrew has
  raised before): **defining a component's design groups (primary/secondary/etc.)
  is not the same as applying a theme** (e.g., a seasonal theme). A "primary
  button" stays the primary button across themes — only its token values change.
  Conflating "set up primary vs. secondary" functionality with "apply a theme"
  functionality risks breaking page-level best practices (e.g., "only one primary
  button per page") when a non-technical user (marketer) swaps themes.
- Proposed UX simplification: instead of exposing raw token values
  (`color.primary`) in the prop dropdown, expose the **group name** (e.g.,
  "hard"/"soft" or "small"/"medium"/"large") so marketers reason in their own
  vocabulary rather than token names.
- Proposed "group variants" idea (from Erin): within one parent design group, save
  multiple named combinations (e.g., "primary-small," "primary-large") as nested
  options in the dropdown, rather than requiring separate flat groups for every
  permutation. Zach agreed this seems like the right direction.
- Scope tension acknowledged directly by both: simple in theory, but picking it
  apart surfaces many edge cases. Working instinct (both agreed) — ship a
  reasonable initial-scope version, gather feedback, iterate rather than solving
  every edge case up front.

## Customer Signals

None — internal design/product working session, no direct customer input.
Denise Stokowski (mentioned, not present) reacted positively to the prototype as
demoed, but per Zach has not yet seen the edge-case scenarios discussed here.

## Requirements

- Design groups must support multiple simultaneous group assignments per
  component (e.g., a color/style group + a size group), not a single group per
  component.
- Need an explicit conflict-resolution rule when multiple applied groups both
  define a fixed value for the same prop (proposed: most-specific/fixed-value
  group wins; needs an error or disambiguation prompt if two groups conflict on a
  prop that's fixed in both).
- Consider allowing multi-token (non-one-to-one) props per group rather than
  requiring exactly one token per prop.
- Investigate whether component "state" (hover/disabled) needs any
  representation in design groups, or whether it is fully owned by application
  code and out of scope.
- Prop dropdowns in the Experience Editor should surface group/variant names
  (marketer vocabulary) rather than raw design-token names.
- Consider a "group variants" model: nested, named combinations (e.g.,
  primary-small, primary-large) saved under one parent group, rather than one
  flat group per permutation.
- Template-level restriction: templates should be able to constrain which design
  groups a given component instance may use, to preserve intended
  primary/secondary usage patterns when marketers reuse a template.

## Decisions

- No final decisions made; this was an exploratory brainstorm.
- Working agreement: keep the prototype simple for now; revisit the
  multi-group/group-variants question next week once both have had more time to
  think it through.

## Open Questions

- Does every design group need at least one prop that's a strict one-to-one
  token mapping, or can groups be purely multi-select?
- How does the XO preview currently determine button hover/disabled state
  styling — is it purely driven by application code with no dependency on
  Contentful component data? (Zach to investigate.)
- How should conflicting fixed-value props across multiple applied groups be
  surfaced to the end user (error vs. prompt to choose)?
- Where is the line between "design group setup" (primary/secondary/tertiary)
  and "theme application" — should these be modeled as separate systems to avoid
  a marketer inadvertently breaking page-level UX best practices?
- What does the actual Experience Editor UX look like for "group variants"
  (nested primary-small/primary-large options)?
- Is the initial (V1) scope of "one style applied at a time" valuable enough to
  ship, given design groups currently aren't fully exposed in the experience
  editor?

## Action Items

- Zach: Capture the multi-token-per-prop / group-variants concept in the
  requirements document.
- Zach: Investigate how the XO/Experience preview determines button
  hover/disabled state today (application code vs. component data) and bring
  findings back to the team.
- Zach & Erin: Revisit the design-groups/group-variants approach next week once
  Erin's current prototype changes are redeployed.

## Links And Source References

- Raw transcript: [Design Groups Brainstorm with Erin — Transcript](../../sources/2026-09-11-design-groups-brainstorm-erin-transcript.md)
- Original source file: `Meeting Notes Context/Operations/Design Groups Brainstorm with Erin.txt` (ecosystem-os workspace)
