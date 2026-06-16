---
title: "DPP CTFL Phase 2 Technical Kickoff"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Zachary Yankiver
  - Leah Shankland
  - Ben Golden
  - Denise Stokowski
  - Tim Corden
  - Will Matos
  - Lara Isak
  - Ivan Teso
  - Rodolphe Bouygues
  - Lucas Bresson
  - Michael Pineiro
  - Dev
customers: []
topics:
  - experience-orchestration
  - design-partner-program
  - contentful-dot-com
  - xo-phase-2
  - design-system-import
  - component-modeling
  - content-modeling
  - preview
  - delivery-sdk
status: processed
confidence: high
---

# DPP CTFL Phase 2 Technical Kickoff

## Executive Summary

Contentful ran a Phase 2 technical kickoff for the Contentful.com / CTFL design partner engagement around Experience Orchestration/XO. Leah framed this as a reset from earlier scrappier onboarding into a more structured design partner program: technical deep dive, content modeling, presentation and component modeling, templates, operations, and an eventual POC review. Ben then walked the team through XO's value proposition, domain model, design system import, preview setup, and API/SDK resources.

The meeting is important Applied AI Solutions context because it shows how internal design partners are expected to adopt XO hands-on, what kinds of questions arise when teams map real design systems into XO, and which enablement assets are needed for successful onboarding. The strongest signals centered on governance, design system import review workflows, atomic versus composite component strategy, breakpoint/layout flexibility, preview configuration, and choosing a realistic first use case such as Campaign Hub or selected product landing pages.

## Key Context

- Phase 2 of the XO Design Partner Program is intended to move from prototype feedback into hands-on use of the private preview release, POC building, and eventually production use.
- The program structure includes a kickoff/technical deep dive, content modeling training, presentation/component modeling, templates, operations, and a POC review/feedback session.
- The team emphasized using the shared Slack channel for questions, support, and feedback as CTFL builds with XO before external customers.
- XO was positioned as a way to let marketers assemble full experiences from governed components, templates, and content while keeping brand consistency and reducing engineering dependency.
- The technical model centers on content management, presentation management, and experience assembly, with a single delivery API request returning a JSON payload containing components and hydrated content.
- Components include design properties, content properties, and slots; slots are the main mechanism for choosing where editors get flexibility versus constraint.
- Design tokens intentionally use opaque identifiers so Contentful can expose governed choices such as named colors or spacing without owning channel-specific implementation values like CSS or mobile-native color values.
- Coded components are rendered directly by application code, while composite components can be assembled in the platform from smaller coded components.
- The ideal long-term state is for application code to map mostly to atomic coded components, with larger composite components assembled in XO, but transition states may use larger coded components to get moving faster.
- Content binding has two layers: binding configuration defines what content types or entries are allowed, and actual binding happens when editors create experiences from templates.
- Preview setup for XO reuses familiar content preview concepts but adds entity type selection for components and templates, with templates mapping to experience preview and component types mapping to fragment preview.
- Delivery SDK resources are live, management API reference is public by URL, and a management SDK pre-release can be shared carefully.

## Customer Signals

- Design partners need structured onboarding rather than scattered access and partial context; earlier scrappy enablement did not give the team enough information to understand XO or know what to do next.
- Internal partner teams want clarity on what to build first and which use cases fit current XO capability versus functionality that should wait.
- Teams need design system import tooling to be reviewable and correctable, not a black box that pushes components directly into an active environment.
- Designers and developers expect design system import to accommodate real-world JavaScript/TypeScript frameworks and design-system differences.
- Editors need flexibility for layout and responsive behavior, but teams are cautious about exposing too much low-level control.
- Teams want governance options that allow full sections or templates to be controlled while avoiding low-governance page building from tiny atomic components.
- Preview behavior remains a critical adoption requirement because teams need to see responsive/layout effects and experience output before publishing.

## Requirements

- Provide a structured Phase 2 onboarding path for design partners, including technical deep dive, content modeling, component/presentation modeling, templates, operations, and POC review.
- Enable the CTFL / Contentful.com space for XO and ensure required feature flags are active.
- Provide clear onboarding materials, technical links, API references, SDK references, and design system import documentation.
- Support design system import from JavaScript/TypeScript and common frameworks such as React and Vue.
- Preserve review and correction steps before imported components are pushed into Contentful.
- Support both CLI/TUI import flows and a later GitHub-to-Contentful UI integration for reviewing JSON output from codebase scans.
- Clarify best practices for atomic versus composite components, including acceptable transition states.
- Support template and slot configuration patterns that let teams decide where editors have freedom and where the system enforces constraints.
- Clarify how responsive behavior, breakpoint-specific values, layout shifts, and design-property-driven behavior should be handled.
- Support preview configuration for experiences/templates and fragments/components.
- Align on a first CTFL use case before deeper content modeling, likely Campaign Hub or selected product landing pages.

## Decisions

- Phase 2 should be treated as a structured onboarding/reset rather than continuing the earlier scrappy start.
- The shared Slack channel remains the primary async support path during the design partner work.
- Campaign Hub appears to be a strong starting candidate, though the team also discussed product landing pages and still needs to align on the first concrete use case.
- The team should align on a few pages before the modeling session so the group can start thinking about how to break them down.
- The engagement brief should be used to outline the design partner use case and goals.

## Open Questions

- Which CTFL use case should be the first XO build target: Contentful.com broadly, Campaign Hub, selected product landing pages, or another scoped slice?
- Which pages should be chosen before the content modeling session?
- What exact functionality should CTFL build now versus wait on as XO capabilities land over time?
- How much breakpoint-specific editor control should XO support, especially for simple mobile/desktop layout shifts?
- Should editors be able to reorder atomic components directly, or should most governance happen through section-level templates and slots?
- What best-practice guidance should Contentful give for teams with existing composite components in code?
- What design-system hygiene or mapping guidance should teams perform before using design system import?
- How should the management SDK pre-release be shared without creating support confusion around unreleased experience APIs?

## Action Items

- Leah to tag Stephen Gormley to ensure the XO feature flag is enabled for Applied Digital / the relevant space.
- Leah to share the engagement brief with the kickoff deck so CTFL can outline the use case and goals.
- Ben to share the technical resources from the kickoff, including domain model material, API references, SDK links, and design system import documentation.
- CTFL team to go through onboarding guide steps, design system import, and data/control dump import.
- CTFL and the XO/design partner team to align over Slack on a few candidate pages before the modeling session.
- XO/design partner team to set up the next content modeling session once the use case is aligned.
- No clear Zach-owned action tracker item identified from this transcript; Zach contributed design system import context during the call, but explicit follow-ups were owned by Leah, Ben, CTFL, or the broader team.

## Links And Source References

- Raw transcript: [2026-06-16-dpp-ctfl-phase-2-transcript.md](../../sources/2026-06-16-dpp-ctfl-phase-2-transcript.md)
- Original local source: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/DPP CTFL Phase 2.txt`
