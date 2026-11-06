---
title: "Applied AI Solutions Matrix Planning"
date: 2026-11-06
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions", "salesforce-integrations", "marketplace-integrations"]
people: ["Zachary Yankiver", "Mitch Goudy", "Tyler Collins", "Michael Kivisto", "Ben Golden", "Emily McCammon", "Jared Jolton", "Ryun Song", "Chase Poirier"]
customers: []
topics: ["staffing", "pipeline-manager", "DSI", "DSI-skill", "self-serve-extensibility", "translations", "MCP-2.0", "SDK-generation", "Marketing-Cloud-Next", "OAuth", "auto-sync", "FullStory", "design-sets", "Hyperforce", "app-section-IA"]
status: processed
confidence: medium
---

# Applied AI Solutions Matrix Planning — ~November 6 2026

> Date estimated — transcript had no date. Recording was in two parts because the host dropped mid-meeting; both parts are merged in the raw source.

## Executive Summary

Mitch ran the Applied AI Solutions staffing/pipeline session as engineers roll off DSI ahead of the ExO private beta. Three buckets were agreed: **DSI beta-response rotation**, **Secure Self-Serve Extensibility (SSFSE)**, and **Translations**. TW moves to SSFSE with Tyler Collins starting Monday; Ryun straddles DSI and Translations while Michael Pinero takes fuller DSI ownership; Harika goes to Translations; Chase and Tyler Pena are on MCP 2.0 and generated SDKs. Jared ("the Fixer," ~37% free) will investigate **auto-sync for OAuth-based Salesforce integrations** (Marketing Cloud Next), and the MCN deliverable date was pushed a week or two (release still Nov 17). Zach proposed a new pipeline item to **wrap the DSI CLI flow into a skill**. Tyler asked for a lightweight agent-generated implementation plan, shared in the DSI channel, with options for CMA-token handling. That plan should look at one skill per CLI function rather than one big CLI-wrapper skill.

## Key Context

- **DSI posture**: ship and support through the Nov 13 deadline, then let beta demand set next steps (Agents API integration, finishing GitHub integration). Zach clarified that extending DSI to Figma is a **separate project** under the approved Figma Integration BRD, not DSI follow-on work. DSI moves to skeleton crew/rotation; Emily flagged ExO private beta could raise bug volume, so the team keeps owning it through private beta. Mitch: ExO response "continues to be job one."
- **Secure Self-Serve Extensibility (Tyler Collins)**: already underway solo, scoped down to the PR level ("as shovel-ready as shovel-ready gets"), Jira initiative linked. Must-haves (~6–8 weeks): app storage rough edges, marketplace app security (get production code out of open source onto the golden path), and marketplace app monitoring (Bob's RFC, ongoing incidents). Nice-to-haves to revisit in new year: delegated access in front-end apps instead of user impersonation, delegated app access in app actions. Related to Hyperforce work ("while you're under the hood").
- **Staffing moves**: TW → SSFSE (wants a new domain); Ryun straddles DSI + Translations, first in line for Hyperforce/Salesforce-specific work; Michael Pinero → more DSI ownership; Harika → Translations; Chase + Tyler Pena → MCP 2.0 discovery + generated SDKs; Lisa partially on Render SDK fast-follows/optimization-team support (Chase to add as a pipeline item).
- **Salesforce apps**: Jared's platform SLOs nearly done; Salesforce apps done next week per Jared/Zach. New apps that trickle in become proposals.
- **FullStory**: apps brought into the internal apps repo get FullStory automatically. Zach will move the **Commerce Cloud** app there to track usability for its relaunch.
- **Marketing Cloud auto-sync**: Ben says it's hard to call MCN a real integration without auto-sync (like Braze). It's push-only today because of the OAuth/user-identity constraint: there's no app identity, and syncing as the configuring user breaks auditability. Ben suggested storing the OAuth token and refreshing it. Zach is open to a user-token placeholder. Tyler said a direct Hyperforce integration could solve it, but not soon. Likely needs another Salesforce security review and an updated OAuth ECA package after go-live. Zach says auto-sync is broadly valuable for every OAuth-based partner/platform integration. Ben has it on his next 1:1 with Zach.
- **App section IA (Emily)**: the UI Foundations team designed a fix for the Apps section's nested information architecture (page-level apps hidden in the sidebar). Zach asked Emily to log it as a Pipeline Manager proposal, since he may bundle it with larger Marketplace changes, and asked to see the designs.
- **Design Sets status**: Andrew presented to Karl that morning; questions were edge cases and scope. Ben: the next step is taking findings back to architecture-review skeptics to build alignment despite the code-only path, then deciding who builds it (maybe the core ExO team). Zach: DPP feedback shows the expected mixed signals. Designers want to stay in Figma, while others are excited about designer controls. Current lean: "if you want to do it in code, here are best practices; if not, we'll build a solution for you." Zach has 1–2 more DPP calls booked.
- **DSI → skill (Zach)**: Zach proposed it on the call. Tyler: the CLI composes many functions, so consider a skill per function with API calls handled by the MCP. He wants a rough plan, not an RFC. TW flagged CMA-token injection via a skill as a blocker. Version 2.0 vision: layer Figma on top (Figma + code + import via skill), already discussed with Dinesh and Andrew, and Ben is aware.
- **Hyperforce**: Tyler and Ben gave a heads-up on possible migration work in the new year. A business case is going to Benioff via Paolo because the "move to Hyperforce and make more money" promise hasn't held up. Expect a possible shutdown, slowdown, or course change. Michael Kivisto: other acquired companies pushed back, so it isn't settled.
- Zach is on PTO (Miami) during the ExO celebration.

## Customer Signals

- None directly. Internal reasoning: OAuth-based integrations without auto-sync "demo well" but don't deliver ongoing value (Ben).

## Requirements

- MCN/OAuth integrations need an auto-sync path (Contentful → partner) that preserves auditability. Interim user-token approach is acceptable to explore.
- DSI skill plan must address how CMA tokens are provisioned or injected.

## Decisions

- Three staffing buckets: DSI beta-response rotation, Secure Self-Serve Extensibility, Translations.
- TW moves to SSFSE with Tyler Collins starting Monday. Ryun straddles DSI + Translations. Michael Pinero takes more DSI ownership. Harika goes to Translations.
- ExO beta responsiveness stays the top priority; staffing shifts back if response capacity is insufficient.
- Jared investigates OAuth auto-sync options for Salesforce integrations. MCN pipeline item extended 1–2 weeks (release Nov 17 unchanged).
- Apps moved into the internal apps repo get FullStory automatically.
- The DSI-skill implementation plan should be lightweight (no RFC needed).

## Open Questions

- One CLI-wrapper skill vs. a skill per function (with MCP handling API calls)?
- How should CMA tokens be supplied to a DSI skill?
- Is a stored or refreshed user OAuth token an acceptable interim for MCN auto-sync, given auditability? What security review does it trigger?
- Will Hyperforce migration happen, and to what degree?
- Who builds Design Sets once alignment is reached (Applied AI vs. core ExO)?

## Action Items

- **Zach**: Have his agent map out an implementation plan for wrapping the DSI CLI flow into skill(s), including CMA-token options. Share it in the DSI channel early-to-mid next week and attach the doc to the Pipeline Manager item.
- **Zach**: Submit a PR to move the Commerce Cloud app into the internal apps repo (FullStory) ahead of its relaunch.
- **Zach**: Add new Salesforce apps as Pipeline Manager proposals as they come in.
- **Zach**: Review the UI Foundations app-section IA proposal and designs once Emily shares them, and consider bundling with Marketplace changes.
- **Zach**: Change the MCN deliverable date back if PMM pushes back.
- **Zach**: Finish remaining DPP Design Sets discovery calls.
- Emily: Log the app-section IA work as a Pipeline Manager proposal and share it with Zach.
- Jared: Investigate OAuth auto-sync options for Salesforce integrations.
- Chase: Add Render SDK fast-follow/support work to Pipeline Manager. Tidy up his and Morgan's allocations.
- Mitch: Talk to affected people about staffing moves and update the matrix.
- Ben: Discuss MCN auto-sync with Zach at their next 1:1.

## Links And Source References

- Raw transcript: [2026-11-06-applied-ai-solutions-matrix-planning-transcript.txt](../../sources/2026-11-06-applied-ai-solutions-matrix-planning-transcript.txt)
- Related: [Weekly Product Design Review — Design Sets](2026-11-06-weekly-product-design-review-design-sets.md), [Weekly Figma Check-in 2026-10-28](2026-10-28-weekly-figma-checkin.md) (DSI skill + CMA token origin)
