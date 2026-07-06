---
title: "Figma Widget Sync with Scott Rouse — July 6 2026"
date: 2026-07-06
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Scott Rouse", "Jared Jolton", "Jeff Eaton", "Bob"]
customers: ["TJ Maxx", "Amazon", "CVS"]
topics: ["figma-integration", "oauth", "data-storage-policy", "figma-variables", "marketplace-listing", "resourcing"]
status: processed
confidence: high
---

# Figma Widget Sync with Scott Rouse — July 6 2026

## Executive Summary

Follow-up to the [2026-07-01 Figma Widget Sync](2026-07-01-figma-widget-scott-rouse.md). Scott found a path through the data-storage blocker that stalled him last week: instead of a database, he's storing binding/content-type metadata inside Figma's native "variables" feature (~8MB stored so far), which is covered under Contentful's existing third-party arrangement with Figma and — as a bonus — travels automatically with published component libraries. Scott gave Jared a full walkthrough of the widget (binding, deep/nested binding, JSON-driven styling, failure-mode handling). The new near-term ask is a second-pair-of-eyes OAuth/security review of Scott's login workaround (Figma widgets run in an isolated iframe and can't share Contentful's session directly); Jared proposed pulling in Bob. Longer-term, the group flagged that the Figma-variables approach is a good interim solution but may not hold at true enterprise scale (large components × spaces × content types, or once XO integration adds more data) — TJ Maxx has already signed after seeing the widget, and Amazon/CVS have both asked about it, so scale pressure may arrive sooner than planned.

## Key Context

### Data Storage — Blocker Resolved (interim)
- Scott was previously told he could not use a database (Postgres) to store content-type binding metadata (see 2026-07-01 sync). He iterated over the following week and found an alternative.
- **New approach**: store binding data in Figma's "variables" feature (originally meant for design tokens, but can hold arbitrary JSON). Scott has ~8MB stored this way; the Figma UI struggles with volume but the data persists.
- Rationale for why this is allowed: Figma is already covered under Contentful's third-party data policy as a connected tool, whereas an external database (e.g., the previously-used Vercel/Postgres instance) introduced a legal third-party-data complication. Storing inside Figma is being treated as more transparent/self-contained.
- Bonus benefit: variables are packaged with published component libraries, so bindings travel automatically when a library is published and reused — including one-to-many across multiple spaces. This wasn't possible with the earlier node-based storage approach.
- Manual backup exists (dumping state to a Contentful asset file) but requires a human trigger and is not considered reliable long-term.
- Scale risk flagged but not urgent: a customer with hundreds of components across multiple spaces and content types could bloat the Figma variable/canvas space. Not seen as a near-term problem, but also not validated as a full enterprise-scale ("give it to all 7,000 users") solution yet.
- Fallback option raised: let customers "bring their own database" (connection-string based) for those wanting to own storage directly — plausible, not yet designed, would look similar to the database Scott already built and shelved.

### OAuth / Login Flow — New Ask
- Recap of the workaround: Figma widgets run in an isolated iframe context that can't open Contentful's own auth (iframe restrictions), so Scott authenticates in a separate browser context and passes a heavily-encrypted string back to resync sessions. He no longer persists a user ID (previously stored a temporary session-linking ID; that's now removed).
- Scott believes the approach is sound but isn't confident it's implemented in a fully correct OAuth sense, and wants expert review before submitting to the Figma Store.
- Jared proposed borrowing some of **Bob's** capacity for a security/OAuth review, based on Bob's recent related integration work.
- Scott separately still needs to move the Figma-side auth app out from under his personal Figma account.

### Widget Demo Recap (for Jared, first time seeing it)
- Standard Figma component with custom properties (intro text, background image, logo, hover state) → drop in the "Contentful widget" → select a frame to bind to → auto-generates a content blueprint tied to an already-connected space.
- Deep/nested binding confirmed working (Jeff ties this to what the XO team calls "deep binding" — traversing relationships to pull nested field data), demoed ~3 levels deep.
- JSON-path-driven styling demoed (e.g., pulling a background color value from a Contentful entry).
- "Unit test" pattern: build a suite of component instances with varied real content to surface issues early (e.g., a bound bio field reading awkwardly when it starts with the same person's first name used elsewhere) — the same class of design-system coherence problem as mismatched tokens.
- Failure-mode handling demoed: elements auto-disable when bound data is missing (e.g., no logo); mismatched field bindings (title vs. a "challenge" field) are now visible at design time instead of surfacing downstream.

### Strategic Framing (Jeff)
- This is explicitly not meant to compete with XO's composition/authoring tools — it targets design-first teams doing fast, fluid ideation in Figma before round-tripping into Contentful, which XO isn't positioned to make feel "Figma-native."
- As XO's own binding/data model matures, intent is to converge with it rather than duplicate, but that's not a blocker for a V1 Figma Store submission.
- Scott validated the AI angle further: built a ~50-component design system this way and had AI generate matching code directly from Figma layout/binding data without deep binding usage yet — and it also works in reverse (AI can "rehydrate" a page in Figma from existing bound components).

### Scale / Customer Signal
- TJ Maxx signed since Scott pitched them the widget; Amazon and CVS have both independently asked about similar Figma integration capability.
- Scott is being asked to pitch this to companies larger than his original mid-market target, which changes the storage/scale risk calculus faster than anticipated.

### Marketplace / Submission Status
- Scott is close to submitting to the public Figma Store; still running internally under his own org for now.
- Public submission requires data-transparency documentation representing Contentful — needs sign-off before submitting.
- Scott is making explainer videos this week.
- A product-side team is coordinating alongside Scott, who intends to stay attached long-term given his SE background pitching design systems/Figma to customers.

## Customer Signals

- **TJ Maxx** — signed after seeing the widget; earlier grilled Scott on how the storage/architecture would work, which shaped some of the current design.
- **Amazon**, **CVS** — both have asked about similar Figma integration capability (mentioned as "another top 10" account).

## Requirements

- OAuth/security review of Scott's iframe-based session-handoff workaround before Figma Store submission.
- Move Scott's Figma-side auth app off his personal Figma account.
- Longer-term: a path forward for binding storage at scale (beyond Figma variables) once XO integration adds more data volume or a large customer pushes limits — options on the table include Figma variables (current), customer-space JSON asset (prior fallback), or bring-your-own-database.
- Data-transparency documentation needed for public Figma Store submission representing Contentful.

## Decisions

- Interim storage approach (Figma variables) accepted as the path forward for now; no database required.
- Jared to pull in Bob for an OAuth/security review of the login workaround.
- Zach to bubble up resourcing for the OAuth review based on urgency in his standing weekly sync with Jared; this is tracked in Zach's opportunity pipeline.

## Open Questions

- Does the Figma-variables storage approach hold up at true enterprise scale (hundreds of components × multiple spaces × content types), or will it need to be replaced by real storage (customer-space asset or bring-your-own-database)?
- Is Bob available/willing to take on the OAuth review, and does his prior integration work surface any shortcuts for Scott?
- What does Contentful's data-transparency documentation for the public Figma Store submission need to say, and who signs off?
- How should storage strategy evolve once XO integration begins sharing more binding/data with this widget?

## Action Items

### Zach
- [ ] Find someone (likely Bob) to support Scott with the OAuth/security review of the widget's login workaround.
- [ ] Bubble up resourcing/urgency for the OAuth review with Jared in their standing weekly sync.

### Scott
- [ ] Move the Figma-side auth app off his personal Figma account.
- [ ] Prepare data-transparency documentation and explainer videos ahead of public Figma Store submission.
- [ ] Continue validating the Figma-variables storage approach and consider bring-your-own-database as a future enterprise option.

### Jared
- [ ] Pull in Bob for an OAuth/security review of Scott's login flow.

## Links and Source References

- Raw transcript: [`sources/2026-07-06-figma-widget-scott-rouse-transcript.md`](../../sources/2026-07-06-figma-widget-scott-rouse-transcript.md)
- Previous meeting: [Figma Widget Sync with Scott Rouse — July 1 2026](2026-07-01-figma-widget-scott-rouse.md) — introduced the data-storage blocker this meeting resolves (interim) and the OAuth/extensibility question this meeting escalates
- Related meeting: [Figma Integration Sync with Denise Stokowski](2026-06-23-figma-integration-denise.md) — Scott's widget as the internal testbed for the broader Figma Integration BRD
