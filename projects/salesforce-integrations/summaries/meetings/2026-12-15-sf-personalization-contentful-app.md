---
title: "Salesforce Personalization in Contentful App"
date: 2026-12-15
date_estimated: true
source_type: meeting_transcript
projects: ["salesforce-integrations"]
people: ["Zachary Yankiver", "Teddy", "Aubrey", "Uriel/Yuri"]
customers: []
topics: ["Salesforce Personalization", "Contentful Personalization", "Ninetailed", "Data360", "decisions", "personalization points", "rules", "app framework"]
status: processed
confidence: medium
---

# Salesforce Personalization in a Contentful App — ~December 15 2026

> Date estimated — transcript had no date (saved 2026-12-18). Follows an earlier call the same day with the Salesforce personalization product team.

## Executive Summary

Zach, Teddy (Salesforce), and Aubrey (Contentful demo team) designed a Contentful app for Salesforce Personalization (SP). Core insight (from the SP product team and Uriel's field experience): **content authors want to live in Contentful, not SP**; a customer who saw Contentful Personalization's flow asked how to get that with SP. Aubrey demoed Contentful Personalization (Ninetailed-built: optimization field on an entry, audience content type with a JSON rules field, variant selection) and Teddy demoed SP (personalization points, decisions that are manual / rules-based / AI recommenders, targeting on Data360 attributes, calculated insights, segments, and context). The concepts map closely. Three personas were defined, and **Zach wants to focus on Persona 3**: build rules/decisions in Contentful and push them to SP via API, the heavy lift with the most value.

## Key Context

- **Contentful Personalization**: Ninetailed was founded by ex-Contentful people on the app framework; config stored as JSON blobs in fields; two API calls today (personalization API returns variant entry IDs, then Contentful for content).
- **Salesforce Personalization**: catalog of content or manual decisions; rules or AI targeting; can return a content ID or full content. Data360 profile richness is a differentiator: Contentful today relies on knowing traits or AI suggestions. SP is "super powerful, super hard to use".
- Naming: mirror SP vocabulary (decisions, personalization points) to differentiate from Contentful's optimization/audiences.
- SP is omnichannel via API but web/app delivery relies on local storage; email requires knowing the person before send.
- **Personas**:
  1. Content and personalization mastered in Salesforce; Contentful just references a personalization point (form-picker-style selector).
  2. Author in Contentful, push the decision JSON to SP, then fetch back via SP API.
  3. Personalization delivered by SP, content in Contentful, authoring experience in Contentful (rules UI on top of SP rules).
  (Teddy's original framing swapped 2 and 3; the team agreed the build-rules-in-Contentful persona is the priority.)
- Zach: serve all personas in one app via a config toggle; don't ship four apps. Store config as one JSON blob like the form picker. Building this way should scale to ExO.
- Stretch goal (Zach): surface SP suggestions inside Contentful so authors can adjust content.

## Customer Signals

- Customers on SP like Contentful Personalization's authoring flow and want it for SP (via Uriel).

## Requirements

- Single app with configuration for persona/mode.
- Select existing SP personalization points from Contentful.
- Author decisions + targeting rules in Contentful, push to SP via API.
- Expose Data360 attributes/segments for targeting in the Contentful UI.

## Decisions

- Prioritize the Contentful-authored rules experience (heavy lift, highest value); other personas follow as lower-hanging fruit.
- One app, not several.

## Open Questions

- Exact SP API surface for creating decisions/rules programmatically.
- How to present Data360 attributes in the Contentful rules UI.
- Fit with ExO experience-level personalization.

## Action Items

- **Teddy**: Share his app repo and personalization-enabled site repo; give Zach access to the SP environment.
- **Zach**: Prototype the Contentful-authored SP rules app over the next week, using the Contentful Personalization (Ninetailed) app framework code as a reference.
- **Group**: Reconvene after the holidays to evolve personas (possibly recurring).

## Links And Source References

- Raw transcript: [2026-12-15-sf-personalization-contentful-app-transcript.txt](../../sources/2026-12-15-sf-personalization-contentful-app-transcript.txt)
- Related: [ExO / Commerce Cloud alignment](2026-12-17-exo-commerce-cloud-alignment.md)
