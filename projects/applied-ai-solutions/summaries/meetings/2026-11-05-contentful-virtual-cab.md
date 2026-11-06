---
title: "Contentful Virtual Customer Advisory Board (CAB)"
date: 2026-11-05
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions", "salesforce-integrations", "assets"]
people: ["Karl Rumelhart", "Pete Pedersen", "Todd Watts", "Eric Zenz (Salesforce)", "Rodolphe Bouygues", "Alex Wood", "Zachary Yankiver"]
customers: ["Kaplan", "CMI France", "Harley-Davidson", "MLB", "Align Technology", "Toast", "Knauf", "Snap", "Aritzia", "Vodafone", "Guardian Life", "State of Ohio", "Lactalis"]
topics: ["Salesforce-acquisition", "next-gen-CMS", "experience-orchestration", "destinations", "dynamic-experiences", "Marketing-Cloud-Next", "Marketing-Cloud-Engagement", "Figma-integration", "DAM", "assets", "PIM", "federated-content", "agents", "MCP", "skills", "taxonomy", "context-layer", "content-modeling"]
status: processed
confidence: medium
---

# Contentful Virtual CAB Meeting — ~November 5 2026

> Date confirmed by Zach as 2026-11-05 (transcript undated). This was a two-hour virtual CAB that replaced the Paris in-person event.

## Executive Summary

This was the first CAB since the Salesforce acquisition closed (~2 months ago). Karl's headline: **Contentful remains composable and open**, with no pullback on non-Salesforce integrations, and Eric Zenz (Salesforce Marketing Cloud PM lead) reinforced it. The roadmap spans the next-gen CMS (separate content and presentation models, experience assembly, dynamic experiences, destinations), cross-channel/messaging, an expanded content domain (federated content, DAM, PIM), integrated intelligence, agents and governance, and a context layer (taxonomy → knowledge graph). **Zach demoed the Marketing Cloud Next integration** (content-type → marketing object sync, edit → sync → email preview with recipient personalization). He said MCN and Marketing Cloud Engagement are targeted for the Marketplace **mid-to-late November**, and he explained the manual Sync button as an OAuth constraint. Karl positioned Zach as "king of integrations" who will also drive the Figma integration. CAB members validated many roadmap areas: Figma → ExO → Commerce, PIM/product info, a native DAM ("you should have done it two years ago"), content syndication across spaces, content-modeling best practices, AI governance, and space-level taxonomy.

## Key Context

- **Org**: Todd Watts's CX team comes over intact and reports to David Hong (Marketing Cloud CS). Customer contracts migrate by mid/late April. Renewals on Salesforce paper start around May 27.
- **Salesforce vision (Eric)**: Contentful fills the content gap between Salesforce's data (CRM, Data 360) and channels. Priorities are Marketing Cloud first, then Commerce Cloud (unify separate marketing and commerce content stores), then knowledge bases (Service Cloud), then Sales Cloud distributed marketing. Four shared layers: Contentful, AI Force (headless into any app/agent incl. Slack), Agentforce, Data 360. No forced migrations off native Salesforce content features. Claude marketing skills are coming ~Nov/Dec, with other LLMs to follow.
- **Next-gen CMS (Rodolphe)**: semantic content models (testimonial, not "hero left aligned"), a design system space (atomic → composed → templates), a visual template workspace, **destinations/nodes** (one experience published to .com and .co.uk routes), and **dynamic** sections driven by request parameters. Timeline: private pre-release (DPP), then **beta preview in November** with an expanded cohort, then public beta in 2027.
- **Karl's key line**: the front end no longer depends on the content model. The contract is the experience layer and the design system, so the content model serves editors, not developers.
- **Figma**: the first drop is design system import from GitHub. The Figma integration (Figma layout → Contentful layout using the same components) is on the roadmap and owned by Zach. Main challenge: keeping Figma and code in sync.
- **Marketing Cloud demo (Zach)**: the page-level app lists content types, syncs selected fields (short/long text for v1), and creates marketing objects across locales. Field-type expansion, a form picker, and asset management are coming next.
- **Assets**: strengthen native assets, then reorient DAM integrations (e.g., Bynder) to present through the same native asset model. This is a top project next year, not this year. Karl floated becoming a full DAM.
- **Federated content**: double down on external references (DAM, PIM, other CMS, knowledge bases) so agents can orchestrate across everything.
- **Intelligence**: analytics module, experience optimization, Palmata (AEO; "flying off the shelves"), Snowflake connectors, ABM (6sense, Demandbase), recommenders, Data 360, and SF Personalization.
- **Agents**: the optimization agent ships today, content ops agent is in beta (Alex demoed page assembly, product rename staged in a release, taxonomy tagging, missing translations), plus translations module beta, an experience-generation agent, brand voice, MCP + skills, and governance/guardrails. Many DPP partners start in Claude.
- **Context layer**: taxonomy available in automations, taxonomies applied to spaces (brands/markets), and eventually a knowledge graph (content ↔ products ↔ markets).
- Next CAB is planned for late Jan / early Feb.

## Customer Signals

- **Aritzia (Zameer)**: wants Figma → Contentful → Commerce Cloud via MCP/skills, with Contentful as the "content glue." Karl and Deborah to follow up.
- **Kaplan (Jonathan)**: customer of both Salesforce and Contentful. Wants **asset library love**. Yes to Contentful being a DAM.
- **Harley-Davidson (Manu)**: dealer-website ecosystem, wants deep integration architecture conversations now.
- **Toast (Carl Desberg)**: wants to know where synergies are, since Salesforce users are sales/RevOps and Contentful users are GTM marketing/eng.
- **Guardian Life (Douglas)**: uses SFMC Personalization outside Contentful and wants it integrated like Ninetailed.
- **Vodafone (Patrik)**: wants Figma integration (joined ExO program) and PIM/product-info best practices. Asked why there's a manual sync (Zach: OAuth). Integrating Adobe DAM now and says Contentful should've been a DAM two years ago, citing missing permissions and pagination. Suggested recommending a content model from a GitHub design system. Content teams resist semantic models because they want presentation control.
- **Snap (Jason)**: wants content-modeling best-practice recipes for moving from nested, presentation-tied models to flat semantic ones. Wants space-level taxonomy and non-admin taxonomy control (not imminent per Karl).
- **Knauf (Ana-Maria)**: 90+ markets in separate spaces need to share content, templates, and pages. The "collections"/design libraries project is in progress.
- **Toast (Kharis)**: wants to import org-wide AI agent governance policies.

## Requirements

- MCN / MCE integrations on the Marketplace mid-to-late November. Expand syncable field types, then add form picker and asset management.
- Explain the manual sync rationale (OAuth) clearly in docs/listing. Auto-sync is a known gap (see Matrix Planning).

## Decisions

- Public position: Contentful stays composable and open. Non-Salesforce integrations stay supported.

## Open Questions

- Will auto-sync for MCN arrive before customers expect it (Vodafone's question)?
- Figma integration timing relative to beta cohorts (Vodafone, Aritzia interest).

## Action Items

- **Zach**: Ship the MCN and Marketing Cloud Engagement integrations to the Marketplace by mid-to-late November.
- Karl/Rodolphe/Deborah: Follow up with Aritzia (Figma → Commerce), Vodafone (Figma, PIM, DAM), Harley-Davidson (integration architecture), Guardian (SFMC Personalization), Snap (content modeling recipes), Knauf (collections), and Toast (AI governance).
- Pete/CAB team: Publish CAB notes.

## Links And Source References

- Raw transcript: [2026-11-05-contentful-virtual-cab-transcript.txt](../../sources/2026-11-05-contentful-virtual-cab-transcript.txt)
- Related project: [Salesforce Integrations](../../../salesforce-integrations/index.md)
