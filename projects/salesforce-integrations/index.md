# Salesforce Integrations

## Current Context

Tracking the internal "Better Together" integration exploration between Contentful and the Salesforce product suite following the pending Salesforce acquisition of Contentful (deal expected to formally close ~December/February). Currently run as an informal "skunk works"/innovation project since teams are under strict advisement not to do anything resembling co-selling pre-close. Everything is blocked on an internal "green light" before Salesforce can provision demo/sandbox environments for joint integration work.

## Key Sources

- [SF Personalization in Contentful App — ~Dec 15 2026](summaries/meetings/2026-12-15-sf-personalization-contentful-app.md) — Zach/Teddy/Aubrey: authors want to live in Contentful; Contentful Personalization vs. Salesforce Personalization concept mapping; 3 personas; focus on authoring SP rules/decisions in Contentful pushed via API; one app with config toggle. (Date estimated.)
- [ExO ↔ Commerce Cloud Alignment — ~Dec 17 2026](summaries/meetings/2026-12-17-exo-commerce-cloud-alignment.md) — Dynamic PDP/PLP experiences, native external references (SFCC app doesn't use them yet), ExO personalization demo, SFCC customer groups ≠ Contentful audiences (key CSM signal), MRT/SCAPI, Experience Optimization rebrand (MAP pricing); workstreams: page building, backend data (Zach/Alice), personalization (Andy). (Date estimated.)
- [Nestle Service Cloud Integration Prep — ~Dec 17 2026](summaries/meetings/2026-12-17-nestle-service-cloud-integration.md) — Hero use case: AI agent product carousel from Contentful (localized); knowledge stays in Service Cloud; Teddy's Data360/Agentforce prototype; Zach named Contentful PM; DSR + Peter Chung (chat) next. (Date estimated.)
- [MCE Email Demo Setup with Steve — ~Dec 17 2026](summaries/meetings/2026-12-17-mce-email-demo-setup.md) — AEs want the email/AMPscript step after sync; Zach to sync data extensions into Steve's MCE org. (Date estimated.)

- [Contentful Demo for Salesforce — Better Together Integration Exploration — August 28 2026](summaries/meetings/2026-08-28-contentful-demo-for-sf.md) — Internal Contentful (JP, Lauren Burroughs, Zach) + Salesforce (Vikram Chellappa) working session: live Contentful platform demo, pre-acquisition three-pillar "Better Together" pitch framework (Content Infrastructure Layer / AI-Native-Agentic / Enterprise-grade scale), integration surface areas beyond Marketing Cloud (Commerce Cloud, Web2Lead, Slack/MCP natural-language content creation), one-directional Braze/Klaviyo personalization limitation flagged as a "CMS education" gap for Salesforce's SE/AE org, blocked on Salesforce sandbox/demo-environment green light (~10 days out per Vikram), and Dreamforce as a forcing function for finalizing positioning.
- [SFCC Connector Improvements — ~October 27 2026](summaries/meetings/2026-10-27-sfcc-connector-improvements.md) (date estimated) — Sync with James O'Brien, Deborah Herzberg, and Karsten on early SE/CSM commerce discovery; recent Zach/Luke connector enhancements likely cover most findings; reactive JPD-signal approach ahead of a PMM/GTM relaunch; Contentful app (Business Manager) and Luke's app (Storefront Next) complementary; Zach + Luke demo video, ISV-org data dig, and Amplience connector research as next steps.
- [Contentful Virtual CAB — November 5 2026](../applied-ai-solutions/summaries/meetings/2026-11-05-contentful-virtual-cab.md) — Eric Zenz's Marketing Cloud → Commerce → Service → Sales Cloud better-together vision; Zach's MCN integration demo (MCN + MCE to Marketplace mid-late Nov; manual sync due to OAuth); Todd Watts on CX org and Salesforce-paper renewals (~May 27).
- [Applied AI Solutions Matrix Planning — ~November 6 2026](../applied-ai-solutions/summaries/meetings/2026-11-06-applied-ai-solutions-matrix-planning.md) — Jared to investigate OAuth auto-sync for MCN (no app identity; auditability); MCN deliverable pushed 1–2 weeks, release Nov 17; Commerce Cloud app moving to internal apps repo for FullStory; Hyperforce migration uncertainty.
- [Zach / Emily Monthly 1:1 — ~November 2 2026](../applied-ai-solutions/summaries/meetings/2026-11-02-zach-emily-monthly-1-1.md) — MCN external client app stuck in AgentExchange security review (payment step); app works but shows unapproved warning.

- [Zachary / Tom Burgess — Studio Science Product Roadmap Prep — ~Nov 12 2026](summaries/meetings/2026-11-12-tom-burgess-studio-science.md) - Studio Science (top Storefront Next migration partner) positioning Contentful as content layer; ~5–6 joint opps in 4 weeks (Sonos, Zepp, Hallmark, Conair, SharkNinja); Dec 7 Denver product breakout owned by Zach (ExO, 4 upcoming Marketing Cloud integrations, translations, Luke Johnson for Commerce Cloud/Storefront Next). (Date estimated.)

## Decisions

- Lead the Nestle Service Cloud story with an AI-agent product carousel; keep knowledge governance in Salesforce (~2026-12-17).
- Build one Salesforce Personalization app; prioritize authoring SP rules/decisions in Contentful (~2026-12-15).
- Split ExO ↔ Commerce follow-ups into page building, backend data/referencing, and personalization workstreams (~2026-12-17).

- Take a reactive, signal-driven approach to further SFCC connector investment; SE/CSM feedback goes through JPD signals with a ping to Zach (2026-10-27).

- Proceed as an informal "skunk works"/innovation-project effort until the acquisition gets a formal internal green light, avoiding anything that could be construed as co-selling pre-close.
- Explore additional integration surface areas beyond Marketing Cloud: Commerce Cloud, Web2Lead, and a Slack/MCP natural-language content creation flow.
- Wait for Salesforce's Dreamforce messaging/keynotes before finalizing "Better Together" positioning and enablement assets.

## Requirements

- Need sandbox/demo infrastructure access from Salesforce (Commerce Cloud + Marketing Cloud integrated with Contentful) before any concrete integration or joint demo work can proceed.
- Need a clearer two-way (bidirectional) personalization data flow between Contentful and Marketing Cloud/Braze-class tools to differentiate from existing one-directional Braze/Klaviyo integrations.
- Need customer-facing evidence/signals (both Contentful's own customer requests and any Salesforce product-team data on Contentful integration asks) to ground the "Better Together" story in real demand.

## Open Questions

- Where personalization/audience logic should ultimately live (Contentful vs. Salesforce CDP/Marketing Cloud) — likely varies by customer archetype (all-in-Salesforce vs. best-of-breed).
- What the actual process/timeline is to activate demo-environment access on the Salesforce side once the "green light" is given.
- Who owns/leads enablement on the Salesforce side (Vikram to identify a single point of contact).
- Whether Salesforce's product team already has data on inbound Contentful integration requests that could help prioritize which integration to build first.
- Is the app-on-each-side SFCC pattern sufficient, or is a productized integration (BRD, James/Deborah) needed?
- How does Salesforce Personalization plug into SFCC/Contentful?
- What does a seamless "all under one Salesforce" integration look like?
- What lessons does the Amplience connector offer?

- Should the SFCC app adopt native external references, and how do SFCC customer groups map to Contentful audiences?
- Knowledge-references-Contentful vs. agent-fetches-Contentful for Nestle; which messaging client (V1/V2)?
- What SP APIs support programmatic decision/rule creation?

## People

- **Jonathan Phillips (JP)** — Contentful; shared the pre-acquisition three-pillar "Better Together" pitch framework used with Salesforce leadership.
- **Lauren Burroughs** — Contentful demo/platform team; gave the live Contentful platform demo.
- **Vikram Chellappa** — Salesforce; SMB org lead for "digital"/marketing platform (financial services, health & life sciences, retail/CPG, Canada); 11.5 years at Salesforce, last 5 in SE leadership; looped into the Contentful conversation ~1.5 months, working alongside Sara and Caleb.
- **Zachary Yankiver** — Contentful; PM for Applied AI Solutions, owns marketplace/integration apps; built the original Braze and Klaviyo integrations, previously proposed (shelved) a Marketing Cloud integration.
- **James O'Brien** — Contentful; leading early commerce/SFCC discovery with SEs/CSMs; working toward a productized-integration BRD.
- **Deborah Herzberg** — Contentful; co-leading commerce discovery with James.
- **Karsten (BER) Liskov** — Contentful; James's manager; relaying Karl's revenue-goal context.
- **Luke** — Salesforce; adoption PM for new storefronts (Storefront Next); built the Salesforce-side Contentful connector app enhancements.
- **Tom Burgess** — Contentful partnerships; owns the Studio Science relationship.
- **Luke Johnson** — Salesforce Commerce Cloud Director of Product; recommended contact for Storefront Next + Contentful partner conversations.
- **Aaron / Jim** — Studio Science CTO / DXP practice lead.

- **Teddy** — Salesforce Marketing Cloud solutions; built MC integrations with Zach, SP app and Data360 knowledge prototypes.
- **Steve** — Salesforce Marketing Cloud SE enablement; MCE email demo.
- **Aubrey** — Contentful demo team; Contentful Personalization expert.
- **Ishani (Shani)** — Salesforce Commerce, Page Designer.
- **Leonard (Lennart)** — Salesforce Commerce storefront/MRT lead, Drew's manager. **Drew** — MRT PM.
- **Peter Chung** — Salesforce chat PM (V1/V2 clients). **Patrick** — Salesforce messaging PM.
- **Max (Maxime), Vera/Mira, Sofian** — Salesforce Nestle account team.
