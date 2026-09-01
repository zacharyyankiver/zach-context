---
title: "DSI DPP Feedback Re-Alignment and Planning"
date: 2026-08-31
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Mitch Goudy, Emily McCammon, Ben Golden, Ryun Song, Tyler Collins, Erin Sandoval]
customers: [Apply, Cigna, MYOB, Qlik, DoorDash]
topics: [Design System Import, ExO]
status: processed
confidence: high
---

# DSI DPP Feedback Re-Alignment and Planning

## Executive Summary

Team sync to align on DSI (Design System Import) M2 roadmap priorities based on ~10 customers' Design Partner Program (DPP) feedback plus learnings from the Berlin partner event. Emily and Ben walked through DPP feedback themes; Zach presented his prioritized list of five M2 focus areas, which the group affirmed with one adjustment (moving the design-token items above monorepo/monolith work as the immediate cut line). Key terminology clarification emerged: most DPP customer pain is about **monoliths** (design system commingled with application code) rather than true **monorepos** (design system in a separate package/folder within the same repo) — the CLI already handles monorepos fine since it just needs a path to crawl. The team agreed the top open problem is understanding what breaks when DSI analyzes monolithic/application codebases, and Zach was tasked with sourcing real monolith examples from DPP customers to test against.

## Key Context

- Feedback synthesized from ~10 DPP customers plus the recent Berlin partner event.
- One customer (Apply) explicitly said DSI/import was easy despite other product gaps — DPP customers are not blocked by DSI's current private-preview state, just wanting more from it.
- **Terminology clarification (critical)**: "monorepo" was being used loosely by the team to mean two different things. A **monolith** = component code and application code are smushed into one thing/repo. A **monorepo** = application and design system are separate packages within the same repository (functionally equivalent to a separate repo, since the CLI just needs a path to the design system folder). Tyler Collins raised this distinction; Ben confirmed the CLI likely handles true monorepos fine already — the real gap is monoliths/application-code analysis.
- Internal repos considered for monolith testing: Contentful's own apps repo, contentful.com marketing site (confirmed to be a monorepo, not a monolith), and the Contentful web application / "user interface" repo (closest internal monolith example — has Forma as a separable design system but application code commingled elsewhere). The upgrade team has been doing related work analyzing monolithic/application codebases and should be looped in.
- Idea floated (Emily) to vibe-code a sample monolith app (e.g., recreate a customer marketing case-study page) as a synthetic test case, rather than waiting on real customer repos.
- DoorDash previously discussed as a candidate for the "core user slice" experience focus, but Mitch flagged them as likely inactive; MYOB proposed as an alternative for this thread since they are a confirmed monolith example.
- Re-import / component lifecycle discussion: current CLI uses a local SQLite cache as source of truth (not the Contentful platform), which creates an edge case — if a user deletes components in Contentful and re-imports, the cache still thinks they exist and skips re-importing them, requiring manual user flagging. Ben flagged this as counterintuitive; team agreed this needs rework (platform should arguably be checked, not just local cache).
- The SQLite cache file is portable and could be persisted across CI runs (e.g., GitHub Actions), enabling a lightweight "developer owns their own automation" path to continuous/regular re-import without requiring the full Agents API + GitHub App investment.
- UI-based JSON import path exists (upload an already-generated import JSON via the web app) but currently only works for a first-time import into an empty design system — no repeat/reconciliation support yet. Ben flagged this as a near-term priority to unlock so DPP customers can use the full feature set DSI already has.
- AI ToS / Agents API question raised early: DSI's current bring-your-own-key CLI approach avoids the "accept AI terms" friction customers have pushed back on with General ExO. Ben confirmed the team should not let AI-hesitant customers block AI-forward feature development, but whether to invest in Agents API depends on whether current CLI-based AI steps (Claude sub-agent approach) are actually failing or just theoretically improvable.
- September 22 flagged as a bigger opportunity to test the monolith-related direction with a wider audience.
- Design partner comms cadence: DPP customers get official "monthly drops" (end of Aug/Sep/Oct) but the team also ad hoc announces incremental value (e.g., direct asset binding) outside those drops, moving toward roughly bi-weekly releases. Announcement process: post to XO release / XO announce channel, same convention as PRD releases.

## Requirements

- Improve the CLI to reliably handle monorepo (and especially monolith/application-code) codebases — the #1 priority gap per DPP feedback.
- Design token grouping — #2 priority.
- Design token metadata — #3 priority; the group's agreed cut line for "must do before M2" work.
- GitHub integration — #4 priority (below the M2 cut line for now).
- Agents API import from the Contentful web app — #5 priority; lowest confidence this work is even necessary, pending evidence current AI steps are inadequate.
- Unlock repeat/reconciliation support for the UI-based JSON import flow (not just first-time import into an empty design system).
- Rework the re-import/caching logic so deleted-in-Contentful components are correctly re-importable rather than silently skipped due to stale local cache state.
- Instrumentation/telemetry to detect whether a given DSI run is against a "clean" design system folder vs. a commingled/monolith codebase, to inform prioritization data (modeled on prior CMA waterfall-vs-plain-client and SDK-language usage tracking as prioritization justification).

## Decisions

- Zach's prioritized order of five M2 focus areas was affirmed by the group: (1) monorepo/monolith CLI support, (2) design token grouping, (3) design token metadata, (4) GitHub integration, (5) Agents API import from web app.
- Mitch's refinement: the two design-token items (grouping + metadata) are the immediate, fully-staffed cut line for near-term work; everything below (GitHub integration, Agents API) is deprioritized and any staff currently on those gets reassigned.
- Continuous/incremental delivery to DPP customers as work completes (not waiting for monthly drop boundaries) is explicitly endorsed — minimal downside since only DPP is on it today, and it only adds value.
- Team will not build "automatic" continuous re-import (per Emily's semantic correction) — customers want easy, explicit re-import on a regular cadence, not silent automation, partly due to governance/tag-based-permission risk of auto-imported components bypassing review.
- Getting the UI-JSON-import path working for repeat imports (not just first-time/empty-space) was called out as a near-term priority to capture and schedule.

## Open Questions

- What specifically breaks when DSI's AI steps process application/monolith code vs. a clean design system repo? No one has a concrete failure-mode list yet — this is the core unknown driving the next round of investigation.
- Which DPP customers are actually monoliths (vs. mislabeled "monorepo") — team believes the phrase has been used loosely and the actual monolith customer list needs to be re-derived.
- Is the Agents API investment worth it, or does the current CLI-based Claude sub-agent approach already work well enough for pruning/property-assignment steps? No evidence yet that current approach is inadequate.
- What does re-import/steady-state component lifecycle management look like end-to-end (loop of: user builds molecules/experiences in ExO → wants to push back into repo → re-import)? Ryun raised this as still fuzzy.
- What quantitative metrics/instrumentation would help prioritize monolith vs. monorepo vs. design-system-only investment (Ben proposed an exploration spike on this)?
- What does a successful DSI launch look like 3 months post-launch, qualitatively and quantitatively (Tyler's forward-looking question, not an immediate action item)?
- Has the team adequately defined the steady-state (post-initial-import, ongoing design-system-update) use case, or is all current DPP feedback biased toward initial-import only (Ben's parting concern)?

## Action Items

- **Zach**: Reach out to the upgrade team to see if they have good internal monolith examples DSI can test against.
- **Zach**: Work with Ben/Emily to identify which DPP customers are actual monoliths (not just "monorepo"-labeled) and get access to example repos or telemetry; continue logistics discussion in a Slack thread after the call.
- **Zach**: As work unfolds, proactively flag any risk/concern to the M2 timeline immediately and transparently.
- **Zach / Erin**: Think through what "steady state" (post-initial-import, ongoing design-system-update) support looks like and identify any gaps — no rush, but a standing thread to develop.
- Ben/Emily (support role): Help Zach narrow down the DPP customer list to true monoliths and provide Slack channel access to reach them.
- Ben: Scope an exploration/spike on instrumenting DSI runs to detect clean-design-system vs. commingled/monolith codebases (quantitative prioritization input).
- Ryun: Rework the re-import caching logic so it doesn't work against users when components are deleted from Contentful and should be re-importable.
- Mitch: Kick off a spike using Jared's existing analytics/telemetry infrastructure to understand the monolith/monorepo feature gap.
- (Whole team, no owner named): Prioritize unlocking repeat use of the UI-based JSON import flow, not just first-time import into an empty design system.

## Links And Source References

- Raw transcript: `sources/2026-08-31-dsi-dpp-feedback-realignment-planning-raw.txt`
