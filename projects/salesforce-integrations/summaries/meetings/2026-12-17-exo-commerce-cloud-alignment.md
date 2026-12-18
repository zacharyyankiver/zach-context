---
title: "Aligning Contentful Experience Orchestration with Salesforce Commerce Cloud"
date: 2026-12-17
date_estimated: true
source_type: meeting_transcript
projects: ["salesforce-integrations"]
people: ["Zachary Yankiver", "Denise Stokowski", "Karsten Liskov", "Alice", "Ishani (Shani)", "Leonard (Lennart)", "Drew", "Luke", "James O'Brien", "Andy (Ninetailed co-founder)", "John Megevna"]
customers: []
topics: ["ExO", "Commerce Cloud", "Storefront Next", "Page Designer", "native external references", "dynamic experiences", "personalization", "customer groups", "MRT", "SCAPI", "locales", "translations"]
status: processed
confidence: medium
---

# Aligning Contentful ExO with Salesforce Commerce Cloud — ~December 17 2026

> Date estimated — transcript had no date (saved 2026-12-18). Speaker labels in the transcript are generic; attributions below are best-effort.

## Executive Summary

Follow-up session between Contentful (Karsten, Denise, Alice, Zach) and Salesforce Commerce Cloud (Ishani on Page Designer, Leonard as MRT/storefront lead and Drew's manager, Drew as MRT PM) answering Ishani's follow-up questions on ExO. Topics: managing PDP/PLP pages via **dynamic (parameterized) experiences**, referencing external product data via **native external references** (NER), product image re-sequencing per SKU, and a demo of **ExO personalization and experimentation** at fragment and experience level, plus locale resolution and path-based routing (nodes). Biggest gap surfaced: **SFCC customer groups do not map to Contentful Personalization audiences** in the current connector, and joint CSM conversations say that sync is critical. Salesforce acknowledged its own personalization story is fragmented (Einstein recs, Marketing Cloud P13N, shopper agent "adaptive experience", Contentful). Next steps: a dedicated personalization session with Andy, a Denise/Ishani Page Designer vs. ExO 1:1, and a backend data/referencing workstream (Zach, Alice) with Commerce.

## Key Context

- **Zach couldn't demo the SFCC Marketplace app end-to-end**: no Commerce Cloud access of his own; he validated with Luke on the Commerce side. Luke's SFCC connector recording exists and should be shared in the joint Slack channel. Possible follow-up: get a Salesforce demo instance now that teams are "freshly harmonized".
- **Current SFCC app does not use native external references** (Zach confirmed). Contentful uses NER in ~3 marketplace apps (e.g., commercetools). NER gives editors a native-feeling product picker and resolves external data at delivery time into a single unified payload.
- **ExO + NER**: NER parity already exists in ExO; custom external references parity planned before GA. Supporting NER driven from a dynamic **request parameter** (product ID/SKU) end-to-end is active build work (~Jan–Mar). Alice: broader discovery on referencing PIM-type data without storing it in Contentful is slated for early 2027; docs to be shared.
- **Data assemblies**: ExO's mechanism for fetching content + data for an experience so the front end gets a finished payload. Drew flagged overlap: Commerce is also aggregating content/pricing near the storefront ("doing the same thing twice").
- **Front-end flexibility**: ExO supports more than React (Salesforce marketing uses Astro); Storefront Next Page Designer is React-only and runs on MRT.
- **Personalization demo (Denise)**: experiments/personalizations defined in the ExO canvas at **fragment** or **whole-experience** level; audiences (e.g., European visitors), traffic splits, results. Delivery assembles the full personalized payload, removing the old two-call stitch.
- **Contentful Personalization rebrand**: becoming **Experience Optimization**, a capability (not add-on), monetized on **monthly active profiles**. Contentful has no product recommendation engine.
- **SFCC audiences**: built around **customer groups** (drive Page Designer content, campaigns, promotions, price books), from shopper activity or pushed in from Data360. Recent connector enhancements include customer groups, but they aren't linked to Contentful Personalization audiences.
- **Locales**: resolved at delivery when locale passed in request; Ishani noted locale as a third dimension (product × visitor × locale). New translations product in beta.
- **MRT**: Salesforce-managed React runtime (Vercel-like) hosting Storefront Next; Contentful has no hosting surface (stopped reselling Vercel in October). Drew is the MRT PM.
- **SCAPI**: Commerce API layer; everything on the storefront goes through it and Contentful can use it. Product data APIs are mature with no dedicated owner.
- **Image re-sequencing per SKU** is a known Commerce gap; external DAMs (Bynder, Cloudinary) are common on both sides.
- Ishani: Commerce found experience-layer personalization "too flexible" and is adding guardrails (defaults, AND/OR targeting).

## Customer Signals

- Syncing SFCC customer groups (dynamically updating) with Contentful Personalization audiences repeatedly comes up in joint CSM conversations as a prerequisite for adopting Contentful Personalization.
- Merchandisers want per-SKU product image re-sequencing on PDPs.

## Requirements

- Personalization audiences in Contentful should be able to reference traits/membership from SFCC customer groups (and other CDPs).
- Dynamic PDP/PLP experiences parameterized by product ID/SKU, combined with visitor and locale dimensions.
- NER-based product referencing from SFCC, resolved via request parameter at delivery.

## Decisions

- Split follow-ups into workstreams: page building (Denise + Ishani), backend data/referencing (Zach, Alice + Commerce), personalization (session with Andy), plus MRT as a possible fourth (Drew).

## Open Questions

- Should the SFCC app move to native external references?
- How do customer groups map to audiences (definitions vs. membership sync)?
- Where does Commerce/Contentful fit in John Megevna's Contentful ↔ Salesforce Personalization guidance (it omits commerce)?
- Is there a Contentful hosting option on MRT, and who drives it?
- How to avoid duplicated payload-aggregation investment between ExO data assemblies and Commerce storefront aggregation?

## Action Items

- **Zach / James**: Share Luke's SFCC connector recording in the joint Slack channel.
- **Zach**: Explore getting a Salesforce Commerce Cloud demo instance to demo the app end to end.
- **Zach + Alice**: Backend data/referencing workstream with Commerce counterparts (NER, SCAPI, product data).
- **Alice**: Send NER and custom external reference documentation.
- **Denise + Ishani**: 1:1 comparing Page Designer and ExO.
- **Karsten**: Set up a personalization session with Andy; internal Contentful sync this week on next steps.
- **Denise**: Add MRT as a potential fourth workstream; involve Drew.

## Links And Source References

- Raw transcript: [2026-12-17-exo-commerce-cloud-alignment-transcript.txt](../../sources/2026-12-17-exo-commerce-cloud-alignment-transcript.txt)
- Related: [SFCC Connector Improvements](2026-10-27-sfcc-connector-improvements.md), [SF Personalization in Contentful App](2026-12-15-sf-personalization-contentful-app.md)
