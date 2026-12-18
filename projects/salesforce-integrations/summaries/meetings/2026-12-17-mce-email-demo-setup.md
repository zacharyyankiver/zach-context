---
title: "Contentful-Salesforce Sync Email Demo Setup"
date: 2026-12-17
date_estimated: true
source_type: meeting_transcript
projects: ["salesforce-integrations"]
people: ["Zachary Yankiver", "Steve", "Teddy", "Alexandra", "Gavin", "Eric Weiss"]
customers: []
topics: ["Marketing Cloud Engagement", "MC Next", "content sync", "data extensions", "AMPscript", "Content Builder", "demo enablement"]
status: processed
confidence: medium
---

# Contentful ↔ Salesforce Sync: Email Demo Setup — ~December 17 2026

> Date estimated — transcript had no date (saved 2026-12-18). Steve is a Salesforce Marketing Cloud solutions person.

## Executive Summary

Steve reported the MCE and MC Next sync demos are landing well with SEs, but AEs want to see the **next step**: an email in Content Builder whose script (AMPscript lookups) references the synced data extension / marketing object and renders for a recipient. Steve has been hand-walking this via a copied Slack snippet with a fictional data extension. Plan: rather than use the MCE org Teddy gave Zach (which is out of user licenses), Zach logged into the org Steve provisioned (password reset + MFA during the call) and will **sync a few Contentful data extensions into it** so Steve can build the email demo on top.

## Key Context

- Steve encourages SEs to get their own Contentful org connected to their demo MC instance instead of relying on recorded demos.
- The existing demo deck ended at showing synced data, with no email usage.
- Teddy's MCE org hit its user limit (~10 users); users can't be deleted, only disabled to free entitlements.
- Steve's org users include Alexandra (MC SE) and Gavin (Contentful SE); Eric Weiss also has access.
- Contentful terminology clarified: org = company-wide; spaces within.
- Holidays: Steve out after Tuesday, back Jan 4; Zach working through the holidays (integrations + Salesforce laptop setup).

## Customer Signals

- AEs asking how synced Contentful data is actually used in an email (script ↔ data extension lookups).

## Requirements

- End-to-end demo: Contentful entry → synced data extension → AMPscript in Content Builder email → rendered email.

## Decisions

- Use Steve's MCE org for the email demo rather than Teddy's.

## Open Questions

- Should a recorded end-to-end email demo be added to the enablement deck?

## Action Items

- **Zach**: Sync a few Contentful data extensions into Steve's MCE org (today) and tell Steve when done.
- **Steve**: Build the email + script referencing the synced data extension.

## Links And Source References

- Raw transcript: [2026-12-17-mce-email-demo-setup-transcript.txt](../../sources/2026-12-17-mce-email-demo-setup-transcript.txt)
