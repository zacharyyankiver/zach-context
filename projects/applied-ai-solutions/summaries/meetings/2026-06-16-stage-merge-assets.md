---
title: "Stage/Merge and Assets Strategy"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Zachary Yankiver
  - Prashanth Veeranki
  - Ahmed
  - Xavi
  - Manuel
  - Tyler Collins
  - Carl
  - Michelle
  - Adam
customers: []
topics:
  - experience-orchestration
  - stage-and-merge
  - design-system-import
  - component-import
  - assets
  - dam
  - brand-audit
  - brd
  - rfc
status: processed
confidence: high
---

# Stage/Merge and Assets Strategy

## Executive Summary

Zach and Prashanth discussed how stage/merge capabilities intersect with Experience Orchestration/XO design system import, component type updates, publishing safety, UI library work, and new assets/DAM strategy. The core concern is that imported component changes can create breaking downstream effects if they are already used in production experiences. Current import flows can flag potential issues, but do not yet provide a full resolution path. Prashanth shared that the staging work has restarted, an RFC is expected, and the likely direction may involve release-based staging primitives where the web app resolves against a staging release while delivery only resolves published state.

The second half of the conversation covered the new assets BRD, external DAM integrations, Bynder/partnership ownership, Salesforce-related asset questions, and possible overlap with brand audit and AI context opportunities.

## Key Context

- Design system import was previously called out as a dependency in the fractional EXO PRD because component changes can affect existing production usage.
- The current workaround flags component issues through terminal/import UI flows, but the system still lacks a resolution model for designers or developers to accept, adjust, stage, or merge changes safely.
- Prashanth is working with Ahmed on the staging RFC and expects more clarity after the team chooses the primitive/container for staged changes.
- UI library work has related staging approaches; Xavi from Content Ops may have more detail on that component-specific path.
- Manuel is currently the connecting point across the related staging, UI library, and publishing conversations.
- The preferred staging shape may use releases, similar to Timeline, with a persistent staging release where component type updates and related changes can be staged before publishing.
- Publishing currently feels risky because users may not clearly know what will happen after pressing publish.
- Design partner feedback has increased the priority of staging/publishing clarity.
- New assets work is expected to continue via a resubmitted BRD with stronger justification and additional inputs from calls about Contentful plus external DAMs.
- Salesforce does not remove the need for DAM integration; it may increase the strategic value of Contentful acting as governed, ready-to-use content and asset layer.
- There may be strategic movement from referencing assets in external DAMs toward Contentful owning more asset delivery through Contentful APIs.
- Brand audit and AI context work may overlap with assets and DAM metadata, since managed asset context can inform brand governance and downstream AI workflows.

## Customer Signals

- Users need to know what will happen before publishing or merging staged changes.
- Design partners are asking how they can understand the impact of a change before it goes live.
- Component import needs more than detection; users need a guided path to resolve or safely accept breaking changes.
- Asset UX remains a persistent pain point.
- Enterprise customers and Salesforce-related conversations reinforce the need for governed, ready-to-use content and assets that can flow into downstream experiences.

## Requirements

- Detect when imported design system component changes may break or materially affect existing production usage.
- Provide a stage/merge flow that allows users to inspect, accept, adjust, or defer component type changes.
- Align design system import behavior with the staging primitive chosen by the broader XO/publishing RFC.
- Support a staging container that the web app can resolve against without changing published delivery state.
- Ensure delivery only resolves published state, while the web app can preview staged state.
- Coordinate with UI library staging patterns so component-type-specific behavior does not diverge unnecessarily.
- Incorporate staging and publishing clarity into BRD/RFC work so scope and implementation weight are explicit.
- Revisit the new assets BRD with stronger justification, external DAM context, and Salesforce implications.
- Consider whether asset ownership/delivery should move closer to Contentful APIs rather than remaining only external DAM references.
- Explore overlap between new assets, brand audit, and AI context opportunities.

## Decisions

- No final staging primitive/container decision was made.
- Prashanth and Ahmed are actively working on the staging RFC.
- Zach should stay looped in as the RFC develops so design system import can align with the chosen staging direction.
- The new assets BRD should be resubmitted with stronger justification rather than abandoned.

## Open Questions

- What primitive/container should XO use for staged changes?
- Can releases serve as the staging container for component type updates and broader staged changes?
- How will design system import resolve breaking component changes once stage/merge is available?
- What has the UI library team already implemented or decided for staging component-specific changes?
- How should delivery and web app preview differ when staged changes exist?
- What implementation scope is realistic given limited time and competing XO fast-follow priorities?
- What new evidence should be added to the assets BRD?
- Should Contentful move from referencing external DAM assets toward owning more asset delivery through Contentful APIs?
- How should assets and DAM metadata support brand audit and AI context use cases?
- How do Salesforce-related questions change the strategic value of Contentful-managed assets?

## Action Items

- Prashanth to share the staging RFC draft once Ahmed has an early version.
- Zach to have Tyler Collins review the RFC for design system import implications.
- Zach and Prashanth to coordinate with Manuel as the cross-thread connector for staging, publishing, and related XO work.
- Zach to reach out to Xavi from Content Ops to understand UI library staging approaches.
- Prashanth to continue strengthening the new assets BRD with additional evidence and DAM-related inputs.
- Zach to coordinate with Adam on Bynder/partnership implications for new assets.
- Zach to consider overlap between new assets, brand audit, and AI context BRD work.

## Links And Source References

- Raw transcript: [2026-06-16-stage-merge-assets-transcript.md](../../sources/2026-06-16-stage-merge-assets-transcript.md)
- Original local source: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/transcript.txt`
