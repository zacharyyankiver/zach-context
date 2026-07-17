---
title: "Bynder / Contentful - Use Cases + Integration Roadmap"
date: 2026-07-17
source_type: zoom_transcript
projects: [marketplace-integrations, assets]
people: [Zachary Yankiver, Adam Weinstein, Meghan Dussault, Toni Aquino, Karl Vassallo]
customers: [Bynder, FIFA]
topics: [bynder, salesforce-acquisition, dam-connect, data360, experience-orchestration, gen-ai-transformation, federated-search, mcp, agentic-workflows, video-streaming, bynder-connect]
status: processed
confidence: medium
---

# Bynder / Contentful - Use Cases + Integration Roadmap

## Executive Summary

Recurring partner sync between Contentful (Adam Weinstein, Zach Yankiver) and Bynder (Meghan Dussault, plus two new stakeholders — Toni Aquino, Group PM for Integrations/Content Distribution & CX Omnichannel, and Karl Vassallo, Head of Strategy). Covered a FIFA integration retrospective (clean, no issues), a detailed history of Bynder's parallel integration paths with Salesforce (asset picker vs. DAM Connect vs. structured/Data360 approach), and how the pending Salesforce acquisition of Contentful (targeted close first week of September 2026, pending regulatory approval) is shaping both companies' thinking about future integration strategy. Also covered Contentful's unannounced "Experience Orchestration" (XO) product (targeting a November launch), Bynder's Gen AI asset-transformation and image-modification roadmap, video/adaptive streaming updates, metadata/permissions friction in the current UCV integration, and a substantial discussion of agentic workflows and MCP — both companies have live but unannounced remote MCP servers. Ended with a plan to set up a dedicated technical follow-up call on MCP/agentic integration, bringing in Nico (Contentful, Zach's teammate) and MK (Bynder solutions architect who built the Adobe GenStudio integration).

## Key Context

- **New Bynder stakeholders introduced**: Toni Aquino (Group PM, Integrations & Content Distribution / CX Omnichannel — significant overlap with Contentful/Salesforce work) and Karl Vassallo (Head of Strategy, focused on customer/tech positioning of the DAM within integration landscapes).
- **FIFA retrospective**: Deployed just in time for the World Cup; both sides confirm it was a success with no major hiccups. Karl noted FIFA's integration is relatively basic (media/photo selection, no complex data pipelines) since it's largely publisher-driven.
- **Salesforce acquisition of Contentful**: Close targeted for the first week of September 2026, pending regulatory approval — **not to be shared externally**. Both Adam and Toni acknowledged an awkward "limbo phase" where Contentful and Salesforce can't yet plan jointly at a product level pre-close.
- **Bynder–Salesforce integration history** (~5-6 years of work): started with a traditional asset-picker approach, then built DAM Connect (announced by Salesforce at Dreamforce) for direct content serving into Salesforce — but Salesforce pivoted to Data360/Headless360 by the time DAM Connect shipped. In parallel, Bynder had already built a structured-data approach copying content into Bynder and using CX Omnichannel reference URLs as the asset reference inside Salesforce. Toni believes the structured/reference-URL approach is likely the direction things converge on long-term, especially given agentic trends.
- **Contentful's XO (Experience Orchestration)**: Internal codename for a new product; originally hoped to share externally by July 1, now targeting a November launch. Not locked enough yet to share details externally — Adam deferred a deeper walkthrough to a future call.
- **Asset variation / Gen AI**: Bynder is investing in asset-variation/creation capabilities (image-on-the-fly, video) and a Gen AI transformation agent, and wants Contentful's input on where in the CMS workflow that should be invoked.
- **Search & discovery**: Adam raised the idea of a federated search experience across Contentful and Bynder (many customers have assets split across both systems). Toni noted Bynder has invested heavily in AI search and enrichment/auto-tagging within Bynder, but that doesn't solve federation with Contentful-native assets. Federated search from within Contentful would require exposing a search endpoint and solving auth/authorization across systems — complicated given the current iframe-based integration model.
- **Adobe GenStudio precedent**: Karl described a recent Bynder partner integration where Bynder's UCV was fully rebuilt as a native Adobe Experience Manager Sites / GenStudio app — visually indistinguishable from Adobe, using Adobe's own design system, with full search/filtering functionality and Bynder metadata surfaced selectively. Adobe pushed the partner to do this (no visual Bynder branding allowed). Karl has a screenshot to share with Adam.
- **Metadata & permissions in the current UCV/Contentful integration**: All metadata visible to a user in the compact view is gated by that user's Bynder permissions when logging in through Contentful. Friction point: Contentful's content-author permission model is far less granular than Bynder's per-user permissions, and the compact view can't show full asset-record detail without navigating into Bynder itself (breaking the "native" feel). Advanced filters and AI tagging visibility depend on when a customer's integration was last touched — pre- vs. post-5.0/AI-search rollout (AI search became broadly available toward the end of last year).
- **Video/streaming roadmap (this quarter)**: Adaptive streaming coming to the UCV; video derivatives being added alongside traditional public links; derivative lists (which get long as customers configure more) will be broken into preset groups for a cleaner UI.
- **Gen AI image-modification proof of concept**: Bynder is running a POC now to let users invoke Gen AI image modification for a specific page/use case, likely piloting first in CXUC (CX User Community, Bynder's presentation layer). Bynder explicitly wants Contentful's input on workflow/permission placement — e.g., should this happen before content reaches a page, at a specific point in the content editor, or differently for programmatic content flows. Zach flagged this is an interesting capability but that direction depends on decisions above his level.
- **Agentic workflows & MCP**: Adam described Contentful's shift from single-shot "AI Actions" toward enabling external platforms/agents to invoke Contentful functionality directly (updating content, assembling entire experiences/sites), and flagged that iframe-based marketplace apps are generally not agent-friendly. Both companies confirmed they already have **live remote MCP servers** that are unannounced (Contentful's public announcement expected this month; Bynder's is out but being selectively shared with partners since outputs aren't fully polished yet). Adam suggested a compelling demo story: an agent (e.g., Claude) taking actions across both MCP servers together. Zach noted Contentful's broader strategy is about enabling agents — both internal and external — to support content/asset creation happening outside Contentful and bringing it back in, but no finalized direction or standards yet. Toni proposed a dedicated tech-focused follow-up call, suggesting Bynder bring their PM for integrations/API extensibility plus **MK**, the Bynder solutions architect who built the Adobe GenStudio integration. Adam proposed bringing **Nico** (Zach's Contentful teammate building out MCP) to that same call.
- **Logistics**: Bynder Connect is in Amsterdam, September 9–10; Contentful is a Gold sponsor with a speaking slot, and Bynder marketing (via Meghan/Shannon Kelly) wants to align messaging toward the "future state" of the partnership. Adam/Zach will be in Berlin in ~3 weeks (2026-08-07ish, for a product offsite); Toni will be in Bynder's Barcelona office the week before that (~2026-07-31). Adam mentioned enablement material (an internal project referred to as "CIA") is in flight and expected ready within the next week — likely the gating factor for scheduling the next call, with his sense being it lands end of this month (late July 2026).

## Customer Signals

- Bynder is proactively seeking Contentful's input on workflow/permission placement for their Gen AI image-modification feature before finalizing it — a chance to shape the integration ahead of general availability.
- Bynder's Adobe GenStudio precedent (native-feeling, fully rebranded UCV-as-app) is a concrete existence proof that a similar "native Contentful app" version of the Bynder integration is technically possible.
- Metadata/permission granularity mismatch (Bynder per-user permissions vs. Contentful's coarser content-author roles) is a recurring friction point worth tracking as a requirement.

## Requirements

### Short-Term
- Contentful input needed on where in the authoring/publishing flow (and under what permission gating) Bynder's Gen AI image-modification feature should be invocable.
- Clarify whether/how a federated search experience across Contentful and Bynder assets could work, including auth/authorization across the iframe boundary.

### Near-Term
- Evaluate whether a native "Contentful app" rebuild of the Bynder UCV (similar to the Adobe GenStudio precedent) is worth pursuing, including which metadata fields would need to be configurable/surfaced.
- Assess how Contentful's emerging external-agent/MCP strategy should interoperate with Bynder's integration — via the existing app/iframe, or via direct API calls into Bynder bypassing the UI layer entirely.

### Longer-Term
- Track how the Salesforce acquisition reshapes the DAM/marketing-cloud partner story post-close (expected first week of September 2026), including whether Data360/Headless360 remains the primary Salesforce-side integration layer or whether agentic/API-first approaches bypass it.

## Decisions

- No formal decisions made this call; this was primarily an information-sharing and roadmap-alignment session.
- Agreed informally to schedule a dedicated technical follow-up call focused on MCP/agentic integration, bringing in Nico (Contentful) and MK (Bynder).
- Contentful will not share XO (Experience Orchestration) details externally until closer to its November launch.

## Open Questions

- How will the Salesforce acquisition affect Bynder's integration strategy — will Contentful get its own "marketing cloud" lane, and how much will route through Data360 vs. direct APIs/agents?
- Should Contentful pursue a native app rebuild of the Bynder UCV (Adobe GenStudio-style), and if so, which metadata fields need to be configurable?
- Where should Bynder's Gen AI image-modification feature be invoked within the Contentful authoring flow, and how should permission gating work?
- Is a federated search experience across Contentful and Bynder assets technically and organizationally feasible, and who owns solving the auth/authorization problem?
- What are Contentful's eventual standards/direction for enabling external agents to create content/assets outside Contentful and bring them back in?
- Exact timing for the joint MCP/agentic tech call — dependent on Adam's in-flight enablement material ("CIA") and both sides' late-July/August travel (Berlin product offsite, Barcelona).

## Action Items

- [ ] **Adam Weinstein (with Zach Yankiver / Nico)**: Help coordinate and attend a dedicated technical follow-up call on MCP/agentic integration with Bynder's integrations PM and MK (Bynder solutions architect who built the Adobe GenStudio integration); likely end of July/early August 2026, pending Adam's enablement material and travel schedules.
- [ ] **Karl Vassallo (Bynder)**: Share GenStudio integration screenshot with Adam Weinstein.
- [ ] **Adam Weinstein**: Finish and share Contentful MCP enablement material (internal "CIA" project); expected within the next week, gating factor for scheduling the next call.
- [ ] **Meghan Dussault (Bynder)**: Coordinate next-call scheduling with Aaron once enablement material and attendee availability are confirmed.

## Links And Source References

- Raw transcript: /Users/zachary.yankiver/personal-context/sources/bynder-contentful-call-2026-07-17.txt
- Related project index: /Users/zachary.yankiver/personal-context/projects/marketplace-integrations/index.md
- Related project index (assets/DAM strategy): /Users/zachary.yankiver/personal-context/projects/assets/index.md
- Prior related partner call: /Users/zachary.yankiver/personal-context/projects/marketplace-integrations/summaries/meetings/2026-06-24-cloudinary-partner-call.md
