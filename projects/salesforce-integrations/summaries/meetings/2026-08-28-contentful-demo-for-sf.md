---
title: "Contentful Demo for Salesforce — Better Together Integration Exploration"
date: 2026-08-28
source_type: zoom_transcript
projects: [salesforce-integrations]
people: [Zachary Yankiver, Jonathan Phillips, Lauren Burroughs, Vikram Chellappa]
customers: []
topics: []
status: processed
confidence: high
---

# Contentful Demo for Salesforce — Better Together Integration Exploration

## Executive Summary
- Internal Contentful (JP/Jonathan Phillips, Lauren Burroughs, Zach) + Salesforce (Vikram Chellappa, SMB org lead for "digital"/marketing platform covering financial services, health & life sciences, retail/CPG, and Canada) working session exploring the post-acquisition "Better Together" integration story between Contentful and the Salesforce product suite.
- Lauren gave Vikram a live demo of the Contentful platform (structured/atomic content model, live preview/inspector editing, content reuse across channels, per-component analytics/personalization/experimentation), framed around how a CPG-style marketing site is built and how content is distributed to channels like Marketing Cloud/Braze.
- JP shared that pre-acquisition Contentful pitched Salesforce leadership using a three-pillar integration framework: (1) Content Infrastructure Layer, (2) AI-Native/Agentic (MCP, Agentic workflows), (3) Enterprise-grade global scale — and offered to share that original acquisition-pitch demo deck/diagram as a reference asset.
- Beyond Marketing Cloud, the group identified several other integration surface areas worth pursuing: Commerce Cloud/B2C Commerce (a prior Salesforce e-commerce integration was already built pre-acquisition by John Graham), a dormant Web2Lead form integration (built by a contractor on JP's team, sitting in Zach's backlog, blocked on sandbox access), and a Slack/MCP-driven "natural language to content creation" story (marketing manager tells Claude/Slack to draft a campaign, content gets pulled/created in Contentful) — which Lauren said is the #1 request she's hearing from SEs staffing the Dreamforce booth.
- Discussed where personalization logic should live: existing Braze/Klaviyo integrations are one-directional (content blocks pushed out, personalization logic stays in Contentful) due to current integration limitations; Vikram flagged this as a "CMS education" gap for Salesforce's SE/AE org, who are used to being "CMS agnostic." Group agreed the answer likely varies by customer (all-in-on-Salesforce vs. best-of-breed/composable customers need two different stories).
- Everything is currently blocked on an internal "green light" (likely ~10 days out per Vikram) before Salesforce can provision a demo/sandbox environment for both sides to actually build and test integrations; in the meantime this is being run as an unofficial "skunk works"/innovation project since the teams are under strict advisement not to do anything resembling co-selling pre-close (deal expected to formally close ~December/February).
- Dreamforce is coming up and seen as a forcing function/inflection point — the group plans to observe Salesforce's own Dreamforce messaging/keynotes and build enablement assets off of whatever positioning comes out of it.

## Key Context
- Lauren's team (Contentful demo/platform team) is going through org uncertainty due to the acquisition — team members' reporting lines post-close are unclear, contributing to a rough "mood check" at the top of the call; JP clarified this uncertainty is universal across roles, not specific to her team.
- Salesforce stock jumped ~10-14% around the CloudForce announcement / acquisition-related news the day before this call.
- Zach's background context shared with Vikram: PM for Applied AI Solutions, also owns marketplace/integration apps; built the original Braze and Klaviyo integrations and had proposed (but shelved, due to prior partnership direction) a Marketing Cloud integration — now resurfacing that work given the acquisition.
- Vikram has been looped into the Contentful/Salesforce conversation for about a month and a half, working alongside Sara and Caleb; 11.5 years at Salesforce, first as an SE, last 5 years in SE leadership.
- Demo environment provisioning: Contentful side uses an internal Slack bot ("Demo Create") to clone a maintained source space + matching front-end repo (currently themed as a "Manta" shoe brand). Contentful's L&D team recently finished an onboarding course covering this demo process, offered to Salesforce as a reference. Salesforce has an equivalent easy demo-environment spin-up capability with SEs.
- Contentful is building a self-service demo model to extend demo capability to partners/external resources — a separate, not-yet-finalized initiative mentioned in passing by JP.

## Customer Signals
- N/A — this is an internal cross-company (Contentful/Salesforce) strategy session, not a customer call. Salesforce's SE org is the "customer" of the eventual enablement/positioning materials being discussed.

## Requirements
- Need sandbox/demo infrastructure access from Salesforce (Commerce Cloud + Marketing Cloud integrated with Contentful) before any concrete integration or joint demo work can proceed — currently blocked pending internal go-ahead.
- Need a clearer two-way (bidirectional) personalization data flow between Contentful and Marketing Cloud/Braze-class tools to differentiate from existing one-directional Braze/Klaviyo integrations.
- Need customer-facing evidence/signals (both Contentful's own customer requests and any Salesforce product-team data on Contentful integration asks) to ground the "Better Together" story in real demand rather than assumptions.

## Decisions
- Proceed as an informal "skunk works"/innovation-project effort until the acquisition gets a formal internal green light, avoiding anything that could be construed as co-selling pre-close.
- Explore additional integration surface areas beyond Marketing Cloud: Commerce Cloud, Web2Lead, and a Slack/MCP natural-language content creation flow.
- Wait for Salesforce's Dreamforce messaging/keynotes before finalizing "Better Together" positioning and enablement assets, to stay aligned with however Salesforce publicly frames the acquisition story.

## Open Questions
- Where personalization/audience logic should ultimately live (Contentful vs. Salesforce CDP/Marketing Cloud) — likely varies by customer archetype (all-in-Salesforce vs. best-of-breed), no single answer yet.
- What the actual process/timeline is to activate demo-environment access on the Salesforce side once the "green light" is given.
- Who owns/leads enablement on the Salesforce side (Vikram to identify a single point of contact — enablement requests have been coming from multiple people).
- Whether Salesforce's product team already has data on inbound Contentful integration requests that could help prioritize which integration to build first.

## Action Items
- **Zach**: Compile a list of Contentful-side people who need access once Salesforce demo/sandbox environments are provisioned (align with Lauren's team, who is already compiling a similar list).
- **Zach**: Look into Contentful's own customer signals/requests calling out Salesforce integration needs, to help ground the integration story in real demand (pending green light for deeper access to any Salesforce-side data on this).
- **Vikram (Salesforce)**: Provision Contentful demo/sandbox access (Commerce Cloud + Marketing Cloud) once the internal green light is given; identify a single enablement point of contact and share with Lauren/JP; check for existing Salesforce user/customer stories referencing Contentful integration needs; consider forming a small "tiger team" of SEs to validate integration work ahead of broader rollout.
- **JP**: Share the original pre-acquisition "Better Together" pitch deck/diagram (three-pillar integration framework) with the group as a reference asset.

## Links And Source References
- Raw transcript: `salesforce-integrations/sources/2026-08-28-contentful-demo-for-sf-transcript.txt`
