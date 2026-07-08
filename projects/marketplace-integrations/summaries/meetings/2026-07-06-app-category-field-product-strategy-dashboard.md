---
title: "App Category Field for Product Strategy Dashboard"
date: 2026-07-06
source_type: slack_excerpt
projects: [marketplace-integrations]
people: [Ben Golden, Craig Dickson, Karsten Winkler, Zachary Yankiver]
customers: []
topics: [marketplace apps, app categorization, product strategy dashboard]
status: processed
confidence: high
---

# App Category Field for Product Strategy Dashboard

## Executive Summary

Craig Dickson shared the new Product Strategy Dashboard (Tableau) in #product-all, which tracks app usage/adoption/depth. Ben Golden flagged that the dashboard's "Contentful App" vs. third-party app distinction (based on a static `is_contentful` flag / hardcoded app list) is outdated now that Compose/Merge/Studio no longer carry that meaning, and asked for more useful categories instead: 3PI, Utility, Agent (with a possible future "Contentful Agents" bucket). Craig removed the old "Contentful App" metric and needs a reliable, maintainable way to categorize marketplace apps for the new buckets. Ben proposed a more durable approach than a hardcoded list: add a `type`-style field directly on each app's Contentful App Entry (each Marketplace app detail page, e.g. contentful.com/marketplace/braze, is generated from a Contentful space entry). Zach agreed to look into it.

## Key Context

- Dashboard: Product Strategy Dashboard (Tableau), maintained by Craig Dickson — tracks app usage, adoption, and depth.
- Craig currently identifies "Contentful apps" via an `is_contentful` flag tied back to a static Contentful Apps list of unclear/unmaintained provenance.
- Ben: the Contentful-app-vs-3rd-party distinction mattered more in the Compose/Merge/Studio (app) era; questions whether it's still useful. Wants to see how 3rd-party apps are growing over time to support investment decisions there.
- Proposed new categories: 3PI, Utility, Agent (Zach floated a future "Contentful Agents" bucket as a 3rd category).
- Craig removed the old "Contentful App" metric from the dashboard on 2026-07-07 as a short-term fix.

## Requirements

- Need a reliable, maintainable signal to categorize marketplace apps into: 3PI, Utility, Agent (and potentially future categories).
- Durable approach favored over a hardcoded App ID list: add a category/type field on each app's Contentful App Entry (the entries that back Marketplace app detail pages).
- Craig needs Craig's dashboard query to be able to depend on this field (or on a Contentful space) — feasibility of Craig's dashboard depending on the Contentful space is still open.

## Decisions

- Short-term: Craig removed the "Contentful App" metric from the dashboard (done, 2026-07-07).
- Medium-term direction: prefer a field on the Contentful App Entry over a hardcoded/static app-ID list for categorization.
- Zach owns: create the new categorization field on app listing (App Entry) records in Contentful, and assign/populate the field value across existing app listings.

## Open Questions

- How feasible is it for Craig's Tableau dashboard to query/depend on the Contentful space directly (vs. a static list export)?
- Exact field name/values to standardize on (working categories: 3PI, Utility, Agent — possibly + Contentful Agents later).
- How is the current static "Contentful Apps list" maintained today (Craig was unsure, offered to find out)?

## Action Items

- [Zach] Create a new field on app listing (App Entry) records in Contentful to categorize each app (e.g., 3PI, Utility, Agent).
- [Zach] Assign/populate that new field's value across all existing marketplace app listings.
- [Zach] Provide Craig with a first-pass list of app IDs per category (3PI / Utility / Agent) as an interim input while the durable field is built.

## Links And Source References

- Slack thread (root): https://contentful.slack.com/archives/C07D8U1R4T0/p1783319580634889
- Thread channel: #product-all (C07D8U1R4T0)
