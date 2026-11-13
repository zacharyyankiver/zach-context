---
title: "Snap & Contentful — ExO Design Part 2"
date: 2026-11-12
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Tyler Collins", "Andrew Westgard", "Denise Stokowski", "Gil Weil", "Rodolphe", "Josh Purcell", "Tanya", "Steve", "Victor", "Jason"]
customers: ["Snap"]
topics: ["ExO", "design-sets", "code-first-variants", "inspector-mode", "design-libraries", "tree-navigation"]
status: processed
confidence: medium
---

# Snap & Contentful — ExO Design Part 2 — ~November 12 2026

> Date estimated. It's a follow-up to the 2026-09-30 Part 1 call ("a few weeks ago"), and the transcript was exported 2026-11-13. Speaker labels: "BER Hopper" covers Rodolphe and Gil; "Randy's Donuts room" is Jason (Snap).

## Executive Summary

Zach and Tyler Collins presented the **code-first alternative** to UI Design Sets. Components expose a small semantic interface (`variant`, `size`, `emphasis`) and map it to granular tokens in code. Wrappers handle third-party systems, and merged properties keep a single marketer dropdown. They asked Snap whether to invest in the designer-owned UI or keep ownership with developers.

Snap's reaction:

- **Steve:** a hybrid. Button primary/secondary stays in code. Composed-level groupings like primary card / secondary card are configurable in Contentful.
- **Jason** confirmed design sets should map per component/experience, and both code and Contentful paths exist.

Snap will respond in Slack after Andrew's Loom and Tyler's doc are shared.

The rest of the call covered:

- Tanya's ExO UX feedback: tree navigation, search, preserving selection across tabs, preview in a new tab, and a searchable token list.
- Gil's **Inspector Mode** POC: bi-directional tree ↔ canvas highlighting.
- Josh's **Design Libraries**: versioned, lockable distribution of components, templates and tokens from a source space.

## Key Context

- Code-first trade-off (Tyler): a clean, minimal component contract but less flexibility. Delivery API returns the token or manual value per design property either way.
- Snap currently uses **fragments as layout templates** and detaches them to edit, which they called "not the way to go." Merging text alignment across three nested content cards wasn't possible today. Denise is taking this away.
- Denise: consider higher-level compositions (templates, sections) where grouped values should move together.
- Tanya: separating content from design is a big improvement. The design side is hard for content editors because of deep nesting.
- Steve: consider a different view for content editors vs. designers. Hide blocks with no design properties from editors.
- **Jason:** wants both extremes. Blog authors want the fewest toggles possible (clone, paste copy, publish). The SEM/design team wants high flexibility. User-selectable default views, persisted in local storage.
- Inspector Mode is mostly handled by the Experiences SDK, with no hand-written integration. It will extend to fragments. Later phases: drag-and-drop, then inline edit. Jason asked about staging-site quick edits (not explored yet).
- Design Libraries: one source space/environment, snapshot versions, share to spaces, local install, lock, rollback. APIs are already available. Duplication was chosen over reference.
  - Jason wants to clone a library template and repoint it to a space-specific content type without duplicating it into the core library.

## Customer Signals

- Hybrid ownership: atomic variants in code, composed-level sets configurable in Contentful.
- Search and filter the tree by component name; preserve selection and expand state across Content/Design tabs; aliases for blocks.
- Searchable token dropdown in the component editor.
- Open preview in a new tab or external window for wide layouts.
- Merge properties across multiple nested children (three cards' alignment) without detaching fragments.
- Editor vs. designer views with persisted preference.
- Design Libraries: space-specific content-type binding on shared templates.

## Decisions

- None final. Snap to give async direction (UI sets vs. code-first) after reviewing both artifacts.

## Open Questions

- UI Design Sets investment vs. code-first guidance: which does Snap (and DPP broadly) prefer?
- How to merge alignment across three nested cards today?
- Can Inspector Mode work on a staging site for quick edits?
- Design Libraries: reference vs. duplication for space-specific content types?

## Action Items

- **Zachary Yankiver:** Share Tyler's code-first doc and Andrew's Design Sets Loom in the Snap channel, and follow up on Snap's preferred direction.
- **Andrew Westgard:** Record and share a Loom of the Design Sets prototype.
- **Denise Stokowski:** Investigate merging text alignment across nested content cards for Snap.
- **Gil Weil:** Share the Inspector Mode video for async feedback, and look into staging-site use.
- **Josh Purcell:** Share Design Libraries API docs and offer a POC contact.

## Links And Source References

- Raw transcript: [sources/2026-11-12-snap-exo-design-part-2-transcript.txt](../../../../sources/2026-11-12-snap-exo-design-part-2-transcript.txt)
- Related: [Envoy Design Variants/Sets](2026-11-03-envoy-exo-design-variants-sets.md), [Design Sets Arch Review](../meetings/2026-10-29-exo-design-sets-arch-review.md)
