---
title: "Assets BRD Alignment — June 26 2026"
date: 2026-06-26
source_type: zoom_transcript
projects: [assets, marketplace-integrations]
people: [Zachary Yankiver, Ilyas Guerroui, Michelle Proksell, Prashanth Veeranki, Adam Weinstein, Alex Wood, Rodolphe Bouygues, Alice Pelletier]
customers: []
topics: [assets, DAM, BRD, asset-model, video, Bynder, Cloudinary, Mux, references, mobile, federated-search, DXP, agents]
status: processed
confidence: medium
---

# Assets BRD Alignment — June 26 2026

## Executive Summary

Cross-functional sync to align on the state and direction of the Assets BRD before the next planning cycle. The previous PRD slipped and is being resubmitted. The BRD will expand (not shrink) with more DAM market insight. The immediate PRD scope will be narrower. Key unresolved strategic question: do we want to *be* a DAM, and if so, what does that mean? Video is punted for this cycle but must not be architecturally foreclosed.

## Key Context

**BRD / PRD Status**
- The previous assets PRD was prioritized but slipped — nothing shipped yet.
- It is being resubmitted for the next cycle.
- The BRD itself will *grow* with sharper DAM market insights (Prashanth + Michelle working on this).
- The PRD (implementation slice) will be smaller and more focused.

**Strategic Positioning — Elevator Pitch**
- Prashanth: competing as a DXP with a credible asset story when prospects already have something in-house.
- Alex Wood (from Salesforce conversations): prospects assume Contentful has assets or plays nicely with DAMs — but we're not there yet. Agents are expected to operate on assets; the current model blocks that.
- Adam: we should commit to *not* being a DAM. We are composable / one channel. But with potential multi-channel expansion (Salesforce context), "one channel" may no longer be true.
- Rodolphe: crisper strategic line needed — AEM customers expect CMS to include DAM, so sending them to a separate procurement is a friction point.

**Core Priorities Identified**
1. Fix the asset model — most foundational step; unlocks agents working on assets.
2. Eliminate the content "wraparound" issue so agents can assemble experiences from assets directly.
3. Improve first-party assets to "good enough" to compete — not trying to be a full DAM.
4. Build hooks/federation for external DAMs to improve the "better together" story.
5. Unified/federated search across internal and external assets — longer-term, not in this PRD.

**DAM Positioning — Three Options (no final decision)**
- Build ourselves (incremental investment path).
- White label (e.g., Cloudinary) — solves licensing friction for customers.
- Bet on third-party integrations — customers bring their own DAM, we make that seamless.
- Rodolphe's framing: the BRD needs to answer this clearly, or we risk incremental investment that doesn't meet market-ready requirements and wastes time.
- Adam's closing take: build the primitives to point to external things first; do it in-house later if/when warranted.

**Bynder Integration**
- Current UX: iframe / modal — limited pixels, limited UI control.
- Immediate PRD goal: make Bynder work with the new asset model. An asset is an asset regardless of source; the fork happens after, not at content type selection.
- Federated search across DAMs is a longer-term aspiration — requires reference architecture work.
- Zach confirmed: Bynder is eager and willing to build toward the new model.
- Adam: federated search is the right long-term investment; technical thinking should start even if no bandwidth to build now.

## Customer Signals

- **Salesforce conversations (Alex Wood):** Prospects assume Contentful assets + DAM integration works well and that agents can operate on assets. Neither is true yet. This is a deal-risk signal.
- **DocuSign call (Adam Weinstein):** Customer asked about reverse image search; Cloudinary supports it. Could we wire it in? Signals demand for cross-DAM, cross-first-party search.
- **Mobile research (Ilyas Guerroui):** Asset bandwidth is a top customer pain — assets are not reformatted/optimized for mobile. Images are the only type we currently optimize; video is the gap.
- **AEM customers (Rodolphe):** Used to CMS + DAM being bundled (AEM includes DAM). Having to buy separate software is an uncomfortable conversation and a competitive friction point.

## Requirements

- Fix the asset model to make assets model-agnostic and source-agnostic.
- Support agents assembling experiences from assets without content wraparound.
- Update the Bynder integration to work with the new asset model.
- Architecture must not foreclose future video support (even if video is out of scope this cycle).
- Improve integration surface for external DAMs (better together story).

## Decisions

- **Video is out of scope for this PRD cycle.** Kept in BRD as acknowledged-but-below-the-line. Current complexity: live streaming, stored video, player infra, SDK management, multi-platform delivery.
- **Video should be explored through a third-party lens** (Mux, Brightcove, Wistia, API Video are existing partner options) rather than native build.
- **BRD will be refined, not reduced.** Needs a crisper strategic stance on DAM positioning and where the line is drawn.
- **No separate video BRD.** Keep it within the Assets BRD as a clearly scoped section with higher-confidence language.
- **References BRD (Alice Pelletier) stays separate.** Scoped to cross-space reference parity. External referencing is a future-cycle BRD.

## Open Questions

- Where exactly do we draw the line between "good enough first-party assets" and a true DAM? What are the minimum table-stakes features?
- Is video below the line because of resources, or because it's genuinely a different product? Does not doing video invalidate the business case for the BRD?
- Can we white-label video (e.g., via Cloudinary) in a way that avoids the separate-procurement licensing friction?
- What does a federated/unified search architecture look like technically? Adam wants early thinking even if no build planned.
- How do the Assets BRD and References BRD intersect on external asset referencing? (Alice + Prashanth to sync.)
- How does mobile channel expansion (Nico's BRD) change the asset bandwidth / format requirements?

## Action Items

- **Zach:** Connect Nico (mobile BRD owner) to the assets/mobile overlap, specifically Ilyas's mobile research on asset bandwidth pain.
- **Prashanth + Michelle:** Add sharper DAM market insights to the BRD; provide higher-confidence language on the video stance.
- **All BRD owners:** Share WIP with Michelle, Alex Wood, and Ilyas to avoid siloed work (explicit ask from Ilyas).
- **Rodolphe:** Push for crisper strategic positioning in the BRD on the three DAM options (build / white-label / third-party).
- **Adam (stretch):** Facilitate Mux and Cloudinary conversations as video third-party options — both are eager to work with Contentful.

## Links And Source References

- Source transcript: `~/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Assets BRD convo 6-26.txt`
- Related: [Stage/Merge and Assets Strategy — 2026-06-16](../../applied-ai-solutions/summaries/meetings/2026-06-16-stage-merge-assets.md)
- Related: [Contentful as Front-End ERP — 2026-06-18](../../applied-ai-solutions/summaries/meetings/2026-06-18-contentful-front-end-erp-external-content-reference-strategy.md)
- Related: [Cloudinary Partner Call — 2026-06-24](../../marketplace-integrations/summaries/meetings/2026-06-24-cloudinary-partner-call.md) — DAM integration vision overlaps
