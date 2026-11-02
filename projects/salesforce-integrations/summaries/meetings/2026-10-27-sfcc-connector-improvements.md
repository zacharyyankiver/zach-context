---
title: "SFCC Connector Improvements"
date: 2026-10-27
date_estimated: true
source_type: zoom_transcript
projects: ["salesforce-integrations"]
people: ["Zachary Yankiver", "James O'Brien", "Deborah Herzberg", "Karsten (BER) Liskov", "Luke", "Karl", "Alice", "Andy"]
customers: []
topics: ["Commerce Cloud", "SFCC Connector", "Storefront Next", "JPD signals", "Amplience", "personalization"]
status: processed
confidence: medium
---

# SFCC Connector Improvements — ~October 27 2026

> Date estimated — source transcript had no date (saved 2026-11-01).

## Executive Summary

James O'Brien and Deborah Herzberg (with Karsten) are running early commerce discovery with SEs/CSMs and wanted to sync with Zach on the Salesforce Commerce Cloud (SFCC) connector, which Zach and Luke (Salesforce-side PM) recently improved. Zach believes the recently merged enhancements already cover most of their early findings and favors a **reactive, signal-driven** approach: let SEs log signals in JPD, ping Zach, and he'll triage between low-hanging fixes and larger investments — especially with PMM/GTM planning a relaunch alongside other Salesforce integrations. Karsten agreed. Deborah and James are working longer-term toward a BRD for a more productized integration and want to use the app work as an input. Next steps: Zach and Luke produce a demo video of Luke's app by end of week, Zach digs into ISV partner-org data, and the group will ask Luke about the Amplience connector.

## Key Context

- **Two complementary apps** (James/Karsten): Contentful's app connects to the commerce back end (Business Manager, product selection); Luke's app connects Contentful directly into the storefront and targets Storefront Next. Zach reviewed Luke's PR but hasn't installed it — enhancements include Storefront Next enablement plus low-hanging-fruit improvements.
- **Luke** is effectively an adoption PM (moving customers to new storefronts) and a strong Contentful advocate; his enhancements were driven by his own gap analysis post-acquisition, not documented customer signals.
- **App-on-each-side** is emerging as the standard "speedboat" proof-of-life integration pattern (per Manuel); open question is whether more is needed.
- **Personalization** is likely more complex and would need support from that team; neither James nor Andy understands how Salesforce Personalization plugs into SFCC yet.
- **Zach's admin access**: now an admin in the partner community / ISV org (for publishing install packages for other Salesforce integration apps); Adam remains. Stephanie (partner/PMM) was let go.
- **Revenue context (Karsten)**: Karl is pushing a "big hairy" ~$1B-in-3-years goal; Commerce Cloud may be more interesting than Marketing Cloud for shared revenue. Karsten had proposed slow-rolling the Commerce Cloud discussion; Karl hasn't agreed and keeps raising commerce.
- **Signal skew**: Zach wondered if commerce is the biggest signal simply because it's the integration already built; Deborah suggested recency bias in which customers they're talking to.
- **Alice (App Foundations)** will later look at system-of-reference by software category, with commerce as the #1 use case.
- **Amplience**: pre-acquisition, Salesforce had a close relationship with Amplience, which has a sophisticated connector (slots, etc.) — worth lessons learned, but further down the road.

## Customer Signals

- Early SE/CSM findings on SFCC connector gaps (doc shared in thread; treated as preliminary) — Zach believes most are covered by recent merges.
- Joint customer interviews planned by James/Deborah for richer findings.

## Requirements

- SE/CSM feedback should flow through JPD signals (with a ping to Zach) rather than ad hoc.
- Need documentation of how the apps deliver Contentful content into the storefront (data flow) — Karl has asked how data flows.

## Decisions

- Take a reactive, signal-driven approach to further SFCC connector investment; relaunch with PMM/GTM first.
- Funnel SE/CSM feedback into JPD signals.

## Open Questions

- Is the app-on-each-side pattern sufficient, or is a productized integration needed (BRD)?
- How does Salesforce Personalization plug into SFCC/Contentful?
- What does a seamless "all under one Salesforce" integration look like? Zach wants to get ahead of any leadership direction.
- Are there other Salesforce PMs (e.g., Page Builder, possibly under Katja) to involve?
- What can be learned from the Amplience connector?

## Action Items

- **Zach**: Create (or have Luke create) a demo video of Luke's SFCC app by end of week — already reached out to Luke.
- **Zach**: Dig into the partner community / ISV org for deeper data on how the integration performs.
- **Zach**: Research the Amplience connector and share findings with James.
- **Zach**: Let Deborah/James know when Luke's app is ready / PMM relaunch timing so they can set up a deep-dive with Luke (optionally inviting Luke's VP for visibility and asking about Amplience).
- **James**: Send recap of next steps; dig into Amplience connector capabilities.
- **Deborah/James**: Encourage SEs to log JPD signals; identify other Salesforce PMs to talk to and loop Zach in if relevant.

## Links And Source References

- Raw transcript: [2026-10-27-sfcc-connector-improvements-transcript.txt](../../sources/2026-10-27-sfcc-connector-improvements-transcript.txt)
- Related: [Contentful Demo for Salesforce — 2026-08-28](2026-08-28-contentful-demo-for-sf.md)
