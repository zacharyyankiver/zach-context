---
title: "Contentful + Hallmark — ExO Demo"
date: 2026-09-01
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Ethan Winger, Emily McCammon, Brandon Wimberly, Taryn Coleman, travis, jessi kamler, Uriel Reyes]
customers: [Hallmark]
topics: [ExO, Design System Import]
status: processed
confidence: high
---

# Contentful + Hallmark — ExO Demo — 2026-09-01

## Executive Summary

Enterprise sales/product demo of Experience Orchestration (ExO) for Hallmark, run by Ethan Winger (enterprise accounts) and Emily McCammon (senior product design manager, ExO), with Zach supporting on component/design-token import questions. Emily walked through the CMS-evolution narrative (legacy → headless → ExO's "structured presentation" + "structured content" combined via binding), then live-demoed the design-system import flow (CLI reads a GitHub repo, extracts components/properties/tokens into Contentful), component/template editors with content-binding and design-property management, slots for flexible-vs-rigid templates, and the experience canvas (hydrating a case-study template, adjusting design properties within governed bounds). Targeting a November public beta. Hallmark's team (Brandon Wimberly, Taryn Coleman, designers travis and jessi kamler, and implementation-side Uriel Reyes) reacted positively to the core concept — a clear upgrade over their current Salesforce Page Designer tool — but repeatedly probed the line between what a non-technical publisher/designer can change (manual token/hex overrides, provided the value also exists on the front end) versus what still requires developer involvement (new component styling, spacing systems not already tokenized). The recurring theme was Hallmark's "in-between" use case: ~75–80% of their initiatives fit existing components with configuration, ~20% are fully custom builds requiring product/tech anyway, but a meaningful middle slice (a designer wanting a UI tweak in Figma that's not quite a new component) currently has no good path without a full dev cycle. Hallmark is not currently on Contentful (had a past instance), is leaning toward a single-space, multi-channel architecture (with Crayola, a separately branded Hallmark property, as a likely future multi-space candidate), and requested sandbox access — which Ethan clarified would cover core CMS only, not the full ExO/design-system-registration flow, pending a scoping session to define requirements.

## Key Context

- Contentful attendees: Ethan Winger (enterprise accounts, session coordinator), Emily McCammon (senior manager, product design — ExO), Zach (PM, Applied AI Solutions — owns component/design-token import into Contentful from customer codebases).
- Hallmark attendees: Brandon Wimberly (primary voice, product/tech process owner), Taryn Coleman (Product Mgmt), travis (design), jessi kamler (design/publishing), Uriel Reyes (technical/implementation partner — raised front-end framework considerations).
- Positioned explicitly as the successor to Contentful's legacy "Studio" product, which Ethan described as an appendage SDK not integrated with personalization/analytics/optimization and mostly useful for one-off landing-page spin-ups. ExO is core product, actively in private beta with current customers/partners, targeting November public beta.
- Core narrative: legacy CMS (content + presentation locked together) → headless (content reusable, presentation still locked to the front end) → ExO (both content and presentation reusable and stitched together — "experience assembly" governed by pre-approved, on-brand building blocks).
- New data model: content types/entries (existing) plus a new presentation-management layer — imported design system components and tokens, managed/governed in Contentful, assembled into templates, and used to create "experiences" (which can be a website, app, kiosk, text message, etc.). Binding = stitching content + presentation together.
- New Experience Delivery API stitches the full content + presentation + reference tree into a single payload, reducing client-side stitching.
- Dynamic experiences (in progress): parameterized formulas that resolve presentation at runtime based on market/audience/product — targets the "template at scale" problem (e.g., reusable product/SEO pages with variations).
- Experience generation agent (private preview): currently builds experience blocks from a prompt; roadmap includes agent-facilitated content binding and presentation management.

## Customer Signals

- Brandon: ExO's component/template/design-system-collection model is "exactly what I was hoping to see" — direct contrast to Hallmark's current tool, Salesforce Page Designer, which he described as not robust and restrictive for the team.
- jessi kamler: compared the component/template tree structure favorably to Hallmark's internal tool "PDX"; wants to see more of the visual/interface layer once available (visual preview for components/templates isn't implemented yet — currently form-based).
- travis (designer) repeatedly probed the boundary of non-technical control: can a designer swap a button color for a seasonal campaign (e.g., dark gray → green for a Christmas page) via manual value entry? Emily confirmed yes, but only if that value also exists on the front end (not a true decouple) — new styling/spacing changes still require dev support if not already tokenized.
- jessi kamler: flagged that, based on the demo, Hallmark would likely need heavy dev involvement to set this up correctly (including previewing), and that this needs to be confirmed with "Kishore" (dev lead, not on the call) regarding his team's bandwidth/involvement.
- Uriel Reyes: raised that Hallmark's front-end framework choice is a major open variable — frameworks like SFRA tend to be far more limiting than something like Next.js (currently being evaluated for their blog), which materially affects how much design flexibility is realistically achievable.
- Brandon's framing of Hallmark's core tension: a spectrum from fully locked-down components to full drag-and-drop freedom. Roughly 75–80% of Hallmark's initiatives fit "existing components + configuration," ~20–25% are fully custom builds that would go through product/tech regardless — the real gap is the in-between case: a designer wants a UI (not functionality) tweak in Figma that falls just outside what the imported components currently support, today requiring a full dev/product-roadmap cycle for what feels like a small ask.
- Brandon: asked directly about inline CSS override capability for exactly these in-between cases; Emily confirmed it's not supported if the override doesn't already exist on the front end, but called it "a good, interesting request."
- Brandon: current higher need for component changes is driven by outdated/legacy components and a lack of an efficient process for small updates — he expects this need to drop substantially once components are properly configured (with the right tokens/options) from the start.
- Taryn Coleman: still processing/deferring to her team's technical experts; separately emailed Ethan requesting sandbox/trial access for team members (travis, Alex, some of Kendra's team) to explore hands-on. Noted Hallmark held an internal kickoff the week prior (week of 2026-08-25) and that marketing/data teams are compiling additional use cases, to be consolidated into a shared use-case document for Ethan.
- Architecture: Hallmark is not currently on Contentful (had a past instance); current lean is a single Contentful space, multi-channel. Crayola (a Hallmark-owned brand with its own design system/team) was flagged by Ethan as a likely future candidate for a separate space, though out of scope for the current conversation.

## Requirements

- Component/token grouping by theme (e.g., dark-mode token sets) so editors can apply a themed group at once instead of selecting tokens one by one — called out by Zach as in-flight, driven by early program-customer feedback.
- Auto-binding of design tokens to components based on the design system + front-end code, so the token dropdown for a given property only surfaces relevant options rather than the full token list — called out by Zach as in-flight.
- Explicit re-import/synchronization workflow to triage changes when a customer's coded components are updated (currently possible via re-running the CLI import; a more automated GitHub-App-based sync is planned but not yet available).
- A defined, scoped sandbox environment for prospects like Hallmark to trial core CMS capabilities ahead of full ExO/design-system registration — requires Hallmark to first supply a distilled set of target use cases/requirements before Contentful can stand it up.

## Decisions

- ExO will ship as core, integrated product (not a separately sold add-on) — explicitly reconfirmed to Brandon.
- Manual value overrides (e.g., hex codes) in component/template editors will remain supported alongside token-based values, since some customers want strict token-only governance and others want the flexibility — customer's choice.
- Contentful will not currently support front-end style overrides (e.g., inline CSS) for values that don't already exist in the customer's coded front end.

## Open Questions

- What is Hallmark's actual appetite/frequency for the "in-between" design-tweak use case, and can ExO's composed-components and token-grouping capabilities close that gap without a full dev cycle each time?
- What will Hallmark's front-end framework decision (e.g., SFRA vs. Next.js) mean for how much design flexibility ExO can realistically deliver for them?
- What is the right multi-space vs. single-space architecture for Hallmark long-term, especially once/if Crayola's separate design system needs to be onboarded?
- What is the defined scope, timeline, and requirement set for the sandbox environment Hallmark is requesting, and will it need to include design-system/ExO registration or just core CMS?
- Will "Kishore" and Hallmark's dev team confirm the bandwidth/involvement needed for the upfront design-system setup process?

## Action Items

- None specifically owned by Zach from this call; Ethan Winger owns following up with Taryn Coleman by email on the sandbox-access request and scheduling a deep-dive/scoping session once Hallmark's consolidated use-case document is ready.

## Links And Source References

- Raw transcript: [2026-09-01-hallmark-exo-demo-transcript.md](../../sources/2026-09-01-hallmark-exo-demo-transcript.md)
