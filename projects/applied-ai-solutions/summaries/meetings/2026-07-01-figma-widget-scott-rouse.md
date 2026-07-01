---
title: "Figma Widget Sync with Scott Rouse"
date: 2026-07-01
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Scott Rouse", "Jeff", "Mitch", "Jared", "Denise Stokowski", "Alex Wood", "Stephanie"]
customers: []
topics: ["figma-integration", "oauth", "data-storage-policy", "extensibility", "marketplace-listing"]
status: processed
confidence: high
---

# Figma Widget Sync with Scott Rouse

## Executive Summary

Working session between Zach and Scott Rouse on Scott's Figma-to-Contentful widget (the internal testbed referenced in the 2026-06-23 Figma Integration sync with Denise). Scott is close to feature-complete but has hit a hard blocker: he was told he can't store the data he needs (space ID, user ID, content-type binding info) anywhere, and needs guidance on what's actually allowed under Contentful's third-party data policy. Also raised: replacing his personal-scoped OAuth app with Contentful's extensibility OAuth capability, and marketing/launch mechanics for the companion webpage and eventual Marketplace listing. Zach's next step is scheduling a follow-up with Mitch and Jared to work through the storage question.

## Key Context

### OAuth
- Scott currently uses a personal/self-scoped OAuth application to bounce users through a login flow and hand the session back into the Figma widget (Figma widgets run in an isolated browser context with no shared cookies/session).
- Scott is uncomfortable having this tied to his personal account.
- Zach believes the extensibility team built an OAuth capability used for the Klaviyo and Google Drive integrations (both require OAuth) and that Contentful should be able to swap Scott's personal app for that once the widget is formally taken over. Needs confirmation from technical counterparts.
- Open question raised but unresolved: would owning this give more control over the iframe allow-list? Contentful's endpoint currently can't be opened in an iframe inside Figma, forcing Scott to bounce out to an external browser and hand off the session. Zach flagged this as outside his knowledge.

### Data Storage / Policy Blocker (primary issue)
- Scott was told (yesterday/today, i.e. ~2026-06-30/07-01) that he can't store certain information anywhere, and is now paring back what he stores.
- Current workaround: doesn't store a user ID; instead the login flow asks the user to "copy the session over."
- Space ID may be permissible ("nuzzle into Figma," falls under third-party data policy) but this is still being confirmed.
- **Core unresolved need**: bindings require storing information about a **content type** in Postgres. This is the piece with no current path.
- Status per Scott: space ID = likely-okay/pending, user ID = no-go, entry IDs = probably fine (not stored, loaded at runtime), content types = the actual blocker.
- Jeff is investigating the exact policy with Denise and Alex Wood.
- Scott separately asked policy/legal contacts directly and got a strong negative reaction; he's since found a partial workaround but still lacks a path for content-type binding storage.
- Zach has no precedent for this exact problem — the Google Docs app works within a Contentful space without storing anything, which is a different pattern.

### Fallback Plan (if no better storage path emerges)
- Store binding/content-type metadata as a JSON asset inside the *customer's own* Contentful space rather than in Scott's infrastructure.
- Risk: a user could see and delete the asset.
- Precedent Zach recalls (possibly the Phrase app pattern): create a dedicated content type on install, and mark auto-generated entries with "Do Not Delete" in the title as a soft safeguard.
- Both agree this is a workable fallback while a better long-term solution is pursued.

### Marketplace Listing / Launch Mechanics
- No Contentful app install is currently required to sync/bind content with Scott's widget — it's more loosely coupled than originally planned because there's no AI layer yet.
- Scott is trying to get marketing involved before submitting to Figma; asked how the Google Docs app launch worked (designer alignment, PMM involvement). Zach: Google Docs used PMM for marketing material.
- Scott's more immediate concern is a companion webpage (currently bare-bones, has docs) that he wants Figma to help route users to.
- Zach's current thinking: link out to that page from the Marketplace app listing for now, then swap the link for an install button once officially listed, with details in the listing itself.
- Zach flags this as "a new breed" of app — other externally-hosted Contentful apps still have an in-Contentful install component; this one may not, which is uncharted territory but not seen as a hard problem. Priority is solving storage first, listing mechanics after.

## Customer Signals

None — internal working session, no external customer discussed.

## Requirements

- Contentful needs a supported, policy-compliant way to store per-content-type binding metadata (Postgres or equivalent) for third-party Figma-hosted apps/widgets — currently no such path exists.
- Extensibility-team OAuth capability (used for Klaviyo/Google Drive) needs to be confirmed as reusable for the Figma widget's login flow, replacing Scott's personal OAuth app.
- Marketplace listing flow needs to accommodate an app with no traditional in-Contentful install step (link-out today, install button later).

## Decisions

- Zach will set up a follow-up call with Mitch and Jared (Mitch back from PTO next week) to dig into the storage/extensibility question.
- Fallback storage plan (customer-space JSON asset + "Do Not Delete" convention) accepted as a workable stopgap if no better path is found.
- Marketplace listing plan: link out to the companion webpage from the listing for now; revisit swapping to an install button once listed.

## Open Questions

- Can Contentful store per-content-type binding metadata for this widget anywhere without violating the third-party data policy? What exactly does the policy allow (space ID vs. user ID vs. entry ID vs. content type)?
- Is the extensibility team's OAuth capability (Klaviyo/Google Drive pattern) actually applicable to the Figma widget's login flow?
- Would Contentful owning/hosting the OAuth flow give more control over the iframe allow-list problem (Contentful endpoint currently can't open in an iframe inside Figma)?
- Is this storage limitation a hard platform stop for Scott, or is there a path Mitch/Jared can identify (similar to how Shopify or other external-platform integrations solved it)?
- How should the eventual Marketplace listing handle an app that requires no traditional Contentful-side install?

## Action Items

### Zach
- [ ] Set up a follow-up call with Mitch and Jared next week to work through the content-type/binding storage problem and OAuth/extensibility applicability.
- [ ] Confirm with technical counterparts whether the extensibility OAuth capability (Klaviyo/Google Drive pattern) can be reused for the Figma widget.
- [ ] Coordinate with Stephanie on linking the Marketplace listing to Scott's companion webpage, then plan the swap to an install button once listed.

### Scott
- [ ] Continue narrowing down what can/can't be stored per Jeff's policy findings; pursue content-type binding storage question in parallel.
- [ ] Keep building out the fallback (customer-space JSON asset) as a backup plan.
- [ ] Follow up with Mitch directly (already reached out, no response yet).

### Jeff (tracked for context, not owned by Zach)
- Investigating third-party data policy specifics with Denise Stokowski and Alex Wood.

## Links and Source References

- Raw transcript: [`sources/2026-07-01-figma-widget-scott-rouse-transcript.md`](../../sources/2026-07-01-figma-widget-scott-rouse-transcript.md)
- Related meeting: [Figma Integration Sync with Denise Stokowski](2026-06-23-figma-integration-denise.md) — Scott's widget introduced as the internal testbed for the broader Figma Integration BRD
- Related meeting: [Karl BRD 1-Pager Reviews — July 1 2026](2026-07-01-karl-brd-1-pager-reviews.md) — same-day confirmation that Figma integration is P0/must-have ("our triad" with Drive + GitHub)
