---
title: "Adobe DAM & Drive Integration Sync (Stephanie Diaz)"
date: 2026-08-26
source_type: zoom_transcript
projects: [marketplace-integrations]
people: [Stephanie Diaz, Zachary Yankiver, Scott Rouse, Denise, Dinesh, Avery]
customers: []
topics: [DAM Integration, Figma Integration]
status: processed
confidence: high
---

# Adobe DAM & Drive Integration Sync (Stephanie Diaz)

## Executive Summary
- Recurring 1:1 with Stephanie Diaz (now on Platform Foundations, still covering ecosystem/marketplace comms as a "keep the lights on" remit) covering Adobe DAM V2, Drive Integration, and Figma integration status.
- Stephanie confirmed Drive Integration was included in the developer newsletter; Drive Integration, Adobe DAM, and the Figma integration will all be bundled into the September partner newsletter, with Marketplace getting a standing monthly slot going forward.
- Figma integration "phase 2" (bidirectional content sync) is being held back from public announcement since it overlaps with the EXO launch timeline — Dinesh doesn't expect an engineering resource until October, so Stephanie and Zach agreed to just announce the existing Figma widget integration rather than create confusion with a second, separate announcement.
- Zach shared that the two-way Figma↔Contentful content sync (mirroring what Drive Integration does, but for Figma) has been deprioritized in favor of the EXO design-system-import use case (matching Figma design components to EXO templates), since most customers don't stage approved content in Figma the way marketing does.
- Zach and Stephanie reviewed Drive Integration adoption data live: 21 total installs, only ~10 active in August — well below expectations given strong customer demand signals. By contrast, the newly launched Content Exporter app hit 20 installs in under a month (vs. Drive Integration's slower ramp since its June release), suggesting a visibility/awareness gap rather than a product-market fit issue.
- Agreed to explore resurfacing Drive Integration messaging tied to the September release cycle, using the new import UX (list-based import history, in-progress/ready-to-review states, stability fixes) as the hook — since some early customers who churned on it due to instability/crashes may have a much better experience now. Stephanie will loop in Avery to evaluate a designated re-release/re-announcement.
- Working model agreed: PM-to-PM collaboration (Stephanie/Zach ↔ Dinesh) drives comms and prioritization, engineering (Scott, Mitch) stays focused on building; Zach will buffer/absorb friction with Scott Rouse given a prior interpersonal conflict between them.

## Key Context
- Stephanie's role has shifted to Platform Foundations ("all the things underpinning the platform"), though she still covers ecosystem/marketplace since no one else does; everyone at Contentful is mid-onboarding to the pending Salesforce acquisition, which is also freezing broader marketplace/integration prioritization ("idling until Salesforce comes into the picture").
- Adam has signaled that new Contentful-built marketplace integrations are on hold pending the acquisition outcome, except partner-built ones; the one exception in flight is an Asana integration Zach built as a side project, now being polished for the marketplace. A Marketing Cloud integration is anticipated as the likely first new integration, though it's undecided whether it ships as an installable marketplace app or an out-of-the-box capability baked into every new space.
- The Figma "widget" integration currently live in the Figma store was originally a lightweight, non-functional ask from the SE org (dating back to December) just to have *something* to point to in sales conversations — not the full bidirectional integration customers (especially the web marketing team) are hoping for. Stephanie has been managing expectations internally since many people confuse the current widget with the "real" future integration.
- A past conflict between Zach and Scott Rouse (engineer on the Figma integration) resulted in Scott telling Zach he didn't want to work with him; Zach apologized and re-established a working relationship. Stephanie separately experienced Scott yelling at her on a call, which was escalated and required Jeff to have Scott apologize. Both agreed to keep engineering (Scott/Mitch) insulated from the PM-to-PM comms process going forward.
- Content Exporter app comparison: launched in the August release, reached 20 installs within under a month — matching Drive Integration's total install count (21) that took roughly 2+ months (since its June release) to accumulate, reinforcing the visibility/awareness theory over a product-quality theory.
- Field/CSM enablement is currently deprioritized because the field org is focused almost entirely on the Salesforce acquisition and takeout campaigns, not on new feature enablement — reducing the odds of a September enablement session to plug Drive Integration awareness.

## Customer Signals
- Strong customer demand signals for Drive Integration were reported anecdotally (CSMs/managers acknowledging "yeah, I think I heard something about it" when asked directly), but this hasn't translated into installs or sustained usage — pointing to an awareness/discovery gap rather than lack of interest.
- Web marketing team (internal customer-zero-style feedback via "Webb") gave strong negative feedback that the current Figma integration is too limited/one-directional and doesn't meet their expectation of a bidirectional Figma↔Contentful sync.

## Requirements
- None new; reaffirms prior direction that Figma integration phase 1 = matching Figma design components to EXO templates (design-system-import driven), with bidirectional content sync deferred to a future phase.

## Decisions
- Announce Drive Integration, Adobe DAM V2, and the Figma integration together in the September partner newsletter; Marketplace gets a recurring monthly newsletter slot going forward.
- Do not separately announce Figma integration "phase 2" — just announce the existing widget integration as-is, since phase 2 (bidirectional sync) overlaps with the EXO launch and would create customer confusion if announced separately.
- Two-way Figma content sync is deprioritized in favor of the EXO-aligned Figma design-system-import use case.
- PM-to-PM working model (Zach/Stephanie ↔ Dinesh) will own comms/documentation; engineering (Scott, Mitch) stays focused purely on building.
- Explore resurfacing/re-announcing Drive Integration alongside the September release cycle, leveraging the new import UX and stability improvements.

## Open Questions
- Whether the Marketing Cloud integration should be a customer-installable marketplace app or an invisible, out-of-the-box capability shipped with every new space — no direction yet.
- Whether a designated off-cycle re-release/re-announcement of Drive Integration (similar to what was done previously when there were app issues) would meaningfully move install/usage numbers, pending Stephanie's conversation with Avery.
- Whether the ~50% of installs going inactive within a month is due to visibility, real usability gaps (e.g., non-Google-Drive shops declining to integrate over data risk), or something the upcoming CSV import feature will address.
- Whether there's a way to plug Drive Integration awareness into in-product triggers/flows, given the current trigger system isn't very sophisticated.

## Action Items
- **Zach**: Keep Stephanie posted on Adobe DAM prioritization/communication plans if the next version doesn't get prioritized.
- **Stephanie**: Talk to Avery about the feasibility of a designated re-release/re-announcement of Drive Integration tied to the September release cycle; follow up with Zach next week.
- **Stephanie**: Set up a biweekly sync with Denise/Dinesh to track Figma integration progress (Zach optional attendee).

## Links And Source References
- Raw transcript: `marketplace-integrations/sources/2026-08-26-adobe-dam-drive-integration-stephanie-sync-transcript.txt`
