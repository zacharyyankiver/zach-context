---
title: "Zachary / Calvin — ExO / DSI Troubleshooting"
date: 2026-08-31
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Calvin Kodian]
customers: [Design Partner Program - Calvin Kodian's org]
topics: [Design System Import, ExO]
status: processed
confidence: high
---

# Zachary / Calvin — ExO / DSI Troubleshooting

## Executive Summary

1:1 working session with Calvin Kodian, a DPP customer contact, to clarify the difference between the Design System Import (DSI) CLI tool and the newer Upgrade tool, and to live-troubleshoot binding an author/person reference inside an ExO template. Calvin had previously recommended Upgrade as an "enhancement" to DSI, not realizing they solve different use cases — largely due to being in a region (EMEA-adjacent but functionally isolated) without access to enablement sessions and struggling to find current documentation. Zach walked through the CLI-vs-Upgrade distinction, then spent most of the call screen-sharing to work through a confusing content-property binding flow for a nested reference (blog post → author/person card) inside a template and experience. Ends with Zach granting Calvin member access to his personal ExO environment so Calvin can explore the working configuration directly, and an action item for Zach to track down a single source of DPP documentation.

## Key Context

- Calvin's history with DSI: first used it early in the DPP with the "colorful demo" — it found ~250 components but only successfully imported ~140, with the rest failing. A DSI engineer partially fixed issues and imported more. After going on leave, Calvin returned to find the new Upgrade tool, which has an ETL that recompiles skills and successfully imported components for him, so he assumed Upgrade was simply a better version of DSI.
- Zach clarified the actual product split: **DSI** is for customers who already have (or are building toward) a structured design system, works well with monorepos, and is meant to keep improving toward monolith support (an active near-term investment, informed heavily by MYOB's feedback). **Upgrade** is for customers starting fresh without a structured design system, and its primary job is re-mapping an existing Contentful content model into new ExO entities (fragments, templates, etc.) — it may build some components along the way and, going forward, will likely use DSI under the hood for any repo-based component import step within that flow.
- Root cause of Calvin's documentation confusion: DPP-specific documentation appears to live at unlisted/un-navigable Confluence URLs (no discoverable index), Slack has 10+ overlapping channels, and Calvin is not part of the EMEA/America enablement session cadence, so information doesn't reach him naturally. Calvin doesn't fully trust Glean search results either, since it also surfaces outdated/obsolete-tagged Exo docs.
- DSI update since Calvin's first attempt: the CLI can now let users selectively pick which discovered components to import (previously an all-or-nothing pull), including visibility into nested/parent-child component relationships — this was feedback originally surfaced by the Upgrade team, who couldn't use the CLI without it.
- Design System Import will not build templates on its own and Zach does not expect it ever will — a planned Figma integration (targeted Q4/Q1) is intended to help close that gap instead.
- Live debugging session (Calvin screen-sharing, using the "colorful demo 2.0" import): Calvin was building a demo blog template (banner + blog article + person/author card) and ran into two issues:
  1. An imported field (`body`) came in as a required string when the source is actually optional rich text — a DSI import-fidelity gap (required/optional and type mapping not matching source).
  2. Binding an author (person reference) into the blog post template did not surface as an available binding option by default. Root cause worked out live: the author relationship needed to be modeled as a one-to-many reference **collection** content property (not a simple one-to-one reference or plain field) before it appeared as a valid binding target; once Calvin added a proper "author collection" content property (mapped to first name/last name fields on the referenced Person content type, using the field's internal name), the binding worked and the author correctly populated in the experience preview.
  3. A second related nuance surfaced: composed (no-code, built-in-ExO) components did not expose the same rich binding parameter set as coded components imported directly from source — Zach's own working example used a coded person-card component with parameters like "hero flexible person card," implying binding depth may depend on whether a component was DSI-imported from code vs. hand-composed in ExO.
  4. Template vs. experience persona distinction reinforced during troubleshooting: the template/binding setup is the "designer" persona work (setting guardrails on what content types a slot can accept), while selecting an actual entry to populate that slot happens later as the "marketer" persona in the experience-building step — an entry with an author already attached would only visually populate once the correct binding config existed upstream.
- Both participants explicitly flagged the binding/reference UX as confusing even for Zach ("I'm learning something new here too," "a lot of people are struggling with it").
- Zach granted Calvin member-level access to his personal ExO environment (not Aubrey's demo space, to avoid overstepping) so Calvin can inspect a known-working binding configuration directly.

## Requirements

- (Implicit, product-fidelity gap) DSI-imported field types and required/optional flags should more reliably match the actual source code type (e.g., rich text imported as string, required imported when source is optional).
- A discoverable, single-source index of DPP-specific documentation is needed — current state relies on tribal knowledge of specific unlisted Confluence URLs.

## Decisions

- None finalized in this call; this was primarily an educational/diagnostic session, not a planning or scoping decision meeting.

## Open Questions

- Why does binding an author/person reference require modeling it as a reference-collection content property rather than surfacing directly as a bindable option on a simple reference field? Not fully resolved — workaround confirmed to work, but the underlying binding-model rationale (and whether that's expected behavior or a gap) is unclear.
- Does binding depth/flexibility genuinely differ between DSI-imported coded components and ExO-composed components, or was that specific to how Calvin's demo components were set up? Flagged as a hypothesis, not confirmed.
- What DPP documentation currently exists and is safe/appropriate to share externally with partners like Calvin? Zach was not sure what has already been shared with customers.

## Action Items

- **Zach**: Find out from the team whether there is a single, one-stop-shop source of DPP documentation (or compile one) and share it with Calvin.
- **Zach**: Compare whatever documentation Calvin already has (he offered to send what he's found) against internal docs to avoid duplicating and to identify gaps.
- **Zach**: Confirm Calvin's member access to Zach's personal ExO environment is working so Calvin can explore the binding configuration.

## Links And Source References

- Raw transcript: `sources/2026-08-31-zach-calvin-exo-dsi-raw.txt`
- Related: [DSI DPP Feedback Re-Alignment and Planning — August 31 2026](../meetings/2026-08-31-dsi-dpp-feedback-realignment-planning.md) — same-day team planning call referencing the broader DPP feedback themes (documentation discoverability, monolith support) touched on here.
