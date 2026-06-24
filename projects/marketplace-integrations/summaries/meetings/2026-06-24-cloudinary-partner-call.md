---
title: "Cloudinary Partner Call — June 24 2026"
date: 2026-06-24
source_type: zoom_transcript
projects: ["marketplace-integrations"]
people:
  - Zachary Yankiver
  - Ran Rubinstein
  - Jonathan Wilhite
  - Daniel Cohen
  - Udi Li-Hod
  - Jim Bennette
customers: []
topics:
  - cloudinary-integration
  - marketplace-app
  - partner-relations
  - asset-management
  - support-routing
  - app-analytics
status: processed
confidence: high
---

# Cloudinary Partner Call — June 24 2026

## Executive Summary

Introductory alignment call between Zach (Contentful Marketplace PM) and Cloudinary's ecosystem team (Ran Rubinstein, Jonathan Wilhite, Daniel Cohen, Udi Li-Hod). Cloudinary is actively investing in their Contentful app and wants to strengthen the partnership — better support routing, app install analytics, short-term UX enhancements, and longer-term deep integration (DAM-as-native-surface). Zach agreed to summarize existing support tickets and loop in Adam (partnerships counterpart) before formalizing any data-sharing or support handoff.

## Key Context

- **Relationship history**: Contentful and Cloudinary have partnered for 10+ years. The Contentful Image API is powered by Cloudinary. Hundreds of customers use Cloudinary as an external DAM through the Marketplace app.
- **App origin**: The Cloudinary Contentful app was originally built by a Contentful engineer (Michael Durr) ~10 years ago. Cloudinary was not involved originally and has only recently taken ownership.
- **Cloudinary's new group**: Ran runs an internal Ecosystem group focused on agentic, deep interoperability — the strategy being that integrations multiply value exponentially, not additively.
- **47 support tickets**: A Contentful engineer flagged that ~47 support tickets have mentioned Cloudinary since the start of 2026, but Cloudinary has no visibility into these.
- **Get Support link**: The Cloudinary listing on the Contentful Marketplace currently routes support to Contentful's support team rather than Cloudinary. Ran confirmed they'd prefer to own those tickets.

## Customer Signals

- Customers using both Cloudinary and Contentful's built-in media library get confused about where assets live — they mix up the two surfaces constantly.
- Customers want to use Cloudinary as their primary DAM but the JSON field constraint (vs. native image/video fields) creates friction with existing content items.
- Multi-account Cloudinary customers (e.g., separate sub-accounts for marketing vs. e-commerce) can't connect both accounts to a single Contentful space today.
- When an AI agent creates a blog post using an image field, users struggle to swap to a Cloudinary JSON field without disruption.

## Requirements

### Short-Term (Cloudinary-led, PR to repo)
- **Lightweight asset picker**: Replace the full media library modal with a fast (~1s load) lightweight picker for common asset selection.
- **Multi-account support**: Allow connecting multiple Cloudinary sub-accounts/clouds to a single Contentful space.
- **Video camera UX**: Make the video recording surface inline rather than a popup overlay.
- **Quality baseline**: Standardize the Contentful integration to match the UX quality of Cloudinary's other integrations.

### Near-Term (Requires Contentful platform support)
- **App install analytics/webhooks**: Cloudinary wants a webhook on app install with customer email, org ID, and account ID so they can trigger onboarding outreach and route support tickets to the right queue.
- **Support ticket routing**: Shared channel or email alias so Cloudinary-related support tickets surface directly to Cloudinary's team in near-real-time.

### Longer-Term (Requires Contentful roadmap alignment)
- **Contentful app inside Cloudinary DAM**: A tab in the Cloudinary media library showing which Contentful entries reference a given asset (back-reference visualization).
- **Image/video field support**: Allow the Cloudinary app to manage native Contentful image and video fields, not just JSON fields.
- **Bulk migration tooling**: A migration flow that uploads an existing Contentful media library to Cloudinary and replaces references in place.
- **Unified asset surface**: Cloudinary assets surfaced directly in the Contentful Media Library tab alongside native assets.

## Decisions

- **PR process confirmed**: Cloudinary will submit changes to the app via pull requests to the existing repo. Zach will review and release.
- **Listing updates**: Cloudinary can send updated screenshots, descriptions, and changelog entries; Zach's team will apply them.
- **Defer data-sharing formalization**: Any support routing handoff, install webhooks, or analytics sharing must go through Adam (partnerships) first to establish the legal/commercial framework. Not blocking short-term app work.

## Open Questions

- Does Contentful have a mature app install webhook/analytics capability today, or does it need to be built?
- What does the partnership agreement with Cloudinary currently cover in terms of data sharing?
- What's the right cadence for ongoing syncs — monthly or quarterly?
- Is there an existing Contentful roadmap item around unifying external DAM and native media library surfaces?

## Action Items

- [ ] **Zach**: Compile and summarize existing Cloudinary-related support tickets (historically) and share with Ran.
- [ ] **Zach**: Loop Adam in on the next Cloudinary follow-up call; share recording/notes from this call.
- [ ] **Zach**: Fix the Get Support link on Cloudinary's Marketplace listing to point to Cloudinary support.
- [ ] **Zach**: Investigate whether Contentful has (or can build) app install webhook/analytics capability — bring to Adam.
- [ ] **Zach**: Review and release short-term enhancement PRs from Cloudinary as they are submitted.
- [ ] **Cloudinary (Ran)**: Send a summary of this call; schedule follow-up ~1 month out.
- [ ] **Cloudinary**: Submit short-term enhancement PRs to the Contentful app repo.

## Links And Source References

- Raw transcript: `/Users/zachary.yankiver/personal-context/sources/cloudinary-call-2026-06-24.txt`
- Cloudinary Marketplace listing: (check Contentful Marketplace for current state)
