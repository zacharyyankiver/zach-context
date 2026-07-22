---
title: "Assets BRD Review — July 22 2026"
date: 2026-07-22
source_type: meeting_notes
projects: [assets, marketplace-integrations]
people:
  - Zachary Yankiver
  - Prashanth Veeranki
  - Adam Weinstein
  - Karl
  - Florian
  - Owen
customers: []
topics: [assets, DAM, BRD, cloudinary, fastly, mux, bynder, salesforce, video, caching, asset-model]
status: processed
confidence: medium
---

# Assets BRD Review — July 22 2026

## Executive Summary

The team reviewed Contentful's asset management strategy, debating whether to build a first-party DAM, partner deeply, or pursue a hybrid approach. Consensus leaned toward a partner-deeply model as the near-term path, with foundational asset model work as a shared first step regardless of final direction. A critical operational risk emerged: Cloudinary is behaving as a hostile partner and Salesforce has advised removing them, prompting active evaluation of Fastly as a replacement.

## Key Context

- Three strategic options on the table: build a first-party DAM, partner deeply, or a hybrid approach.
- Regardless of which direction wins, foundational asset model improvements and enhanced Bynder ("Binder" in source notes) integration proceed now.
- Caching/delivery layer investment is deprioritized unless Contentful commits to becoming a DAM outright — passing a URL to clients is sufficient for the partner path.
- Video will not be built natively; it must go through a partner (e.g., Mux, Fastly).
- Bynder's AI image generation capabilities are deferred until after the Salesforce close, due to consumption-based pricing complexity on AppExchange.
- A high-level philosophical conversation with Salesforce on DAM direction is appropriate now; a roadmap-level discussion is not.

## Decisions

- First step is the same regardless of build vs. partner direction: foundational asset model improvements and enhanced Bynder integration proceed now.
- Caching/delivery layer deprioritized unless Contentful commits to becoming a DAM; passing a URL to clients is sufficient for the partner path.
- Video will not be built natively; must go through a partner (e.g., Mux, Fastly).
- Bynder's AI image generation capabilities deferred to post-Salesforce close due to consumption-based pricing complexity on AppExchange.
- High-level philosophical conversation with Salesforce on DAM direction is appropriate; roadmap-level discussion is not.

## Pending Confirmation

- Build vs. partner deeply decision not yet finalized; fork can be made later after foundational work is underway.
- Cloudinary contract risk: unclear whether renewal is viable; they are claiming license abuse and threatening price increases of ~3x.
- Fastly feasibility for replacing Cloudinary (including potential video capabilities) being assessed by Florian and Owen.
- Whether Salesforce has existing DAM assets or partnerships that would affect Contentful's direction.

## Open Questions

- Does Contentful want to own delivery/caching long-term, or fully offload it to partners?
- What is Salesforce's preferred stance on Contentful building DAM capabilities vs. partnering?
- Full scope of Fastly's video capabilities (storage, streaming, live).

## Risks

- Cloudinary: actively hostile; claiming license violations, threatening price hikes, and Salesforce has flagged them as a bad actor — continuity risk is real.
- "Half-pregnant" asset strategy: current approach neither fully builds nor fully partners, leaving complexity on the customer side.
- Bynder DAM gap vs. Cloudinary: Bynder's transformation model (pre-generated URLs) differs from Cloudinary's on-demand parameter model — not a 1:1 replacement.
- Building a full DAM requires significant gaps to close: version control, metadata management, video, governance/collaboration, and creative tool connectors.

## Action Items

- **Florian & Owen**: Complete Cloudinary exit feasibility study; evaluate Fastly as replacement including video capabilities.
- **Prashanth**: Proceed with BRD focused on asset model foundation and Bynder app framework integration.
- **Adam / Karl**: Initiate high-level philosophical discussion with Salesforce on long-term DAM direction (no roadmap specifics).
- **Team**: Review Cloudinary contract terms for renewal risk and assignment rights.

## Links And Source References

- Source: meeting notes pasted directly by Zach on 2026-07-22; no raw transcript file available.
- Related: [Assets BRD Alignment — June 26 2026](2026-06-26-assets-brd-alignment.md)
- Related: [Cloudinary Partner Call — June 24 2026](../../../marketplace-integrations/summaries/meetings/2026-06-24-cloudinary-partner-call.md)
- Related: [Bynder / Contentful - Use Cases + Integration Roadmap — July 17 2026](../../../marketplace-integrations/summaries/meetings/2026-07-17-bynder-use-cases-integration-roadmap.md)

**Note:** Source notes referred to "Binder" throughout — assumed to mean Bynder given this project's existing Bynder integration context. Flag if this should be corrected.
