---
title: "Weekly Figma Check-in"
date: 2026-12-16
date_estimated: true
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Andrew Westgard", "Denise Stokowski", "Nico", "Scott Rouse", "Tyler Collins", "Deborah"]
customers: ["Slalom", "UCB", "Orkin", "MYOB", "Snap", "Applied Digital"]
topics: ["Figma Integration", "agent-first", "Design System Import", "Storybook", "Claude Code", "MCP apps", "Storefront Next", "design-sets", "customer discovery"]
status: processed
confidence: medium
---

# Weekly Figma Check-in — ~December 16 2026

> Date estimated — source file is titled "12-26" but the content is pre-Christmas (Zach just back from PTO; Scott's last day is "Friday"). Saved 2026-12-18.

## Executive Summary

Andrew and Denise (after meeting Nico) propose broadening the Figma Integration into support for the whole **agentic designer workflow**: a mesh of skills in the Contentful MCP plus MCP apps covering Claude Code/Codex prototyping with the design system, prototype → Contentful, Figma DSI, and Figma → PR → DSI import. Influences: Storefront Next's MCP-centric Figma integration and Salesforce's Claude Design + Storybook flow. Zach is aligned but warned against designing workflows on assumptions and pushed for **customer discovery first**, without leading the witness. He split the problem into two workflows: **net-new components** (likely still Figma-rooted) and **assembling experiences from existing components** (lower-hanging fruit, likely skip Figma). Denise will reach out to Slalom, UCB, Orkin, and MYOB; Andrew will meet Scott before he leaves; Zach will check whether Tyler Collins's design-variants docs were published.

## Key Context

- Andrew: Figma is still used for component exploration (Figma → Claude builds → Storybook review/stress test → PR → import), but some teams may skip Figma entirely. Storybook may play the role Figma plays in Scott's widget (stress-testing components with real content).
- Andrew prototypes in Claude Code against a locally running Forma 36 repo, so components match exactly; Claude Design doesn't use the repo, so it's harder. Zach worried Claude Design output doesn't map to real UI.
- Applied Digital (Denver partner) prototypes in code against white-labeled design systems and promotes to production.
- Salesforce marketing shares XO homepage components via Storybook.
- **Storybook**: UCB raised sync with Storybook. Zach: components ultimately live in code, which is why Storybook integration was skipped early; the gap may be **variants and visualization**.
- Denise's sense: Figma signal is "softer" now vs. ~100% Figma usage in March/April research.
- **Design Sets**: on hold pending beta signals; the plan was to publish Tyler Collins's code-first variants docs as best practice (use variants in code). No re-architecture unless customers struggle.
- Scott Rouse's last day is Friday; he built a Figma/code → ExO Blueprints import.
- Holidays: Andrew in only ~2 days over two weeks; Denise taking a few days; Zach off only Christmas Eve, Christmas, and New Year's Day.

## Customer Signals

- UCB: wants Storybook syncing (component variants/visualization).
- Slalom (partner), Orkin: flagged in ExO call analysis as relevant to design workflows.
- Snap: earlier concerns focused on design sets control in ExO.
- MYOB: not yet asked about design workflow; aggressively ramping.

## Requirements

- Support both net-new component and existing-component experience assembly workflows.
- Ground workflow design in customer discovery before building.

## Decisions

- Lead with customer discovery; present both approaches without leading.
- Experience assembly from existing components is the likely starting point.
- Design Sets stays on hold pending beta feedback.

## Open Questions

- Why are customers pushing Storybook if components live in code?
- Are designers moving away from Figma, and should Contentful invest there?
- Are customers reusing design systems or building one-off components?

## Action Items

- **Zach**: Follow up with Tyler Collins on whether the design-variants best-practice docs were published.
- **Denise**: Reach out to Slalom, UCB (via Broadal), Orkin, and MYOB for discovery calls (likely January).
- **Andrew**: Meet Scott Rouse before his last day to capture his Figma → ExO import approach; time-box an hour mapping the workflow.

## Links And Source References

- Raw transcript: [2026-12-16-weekly-figma-checkin-transcript.txt](../../sources/2026-12-16-weekly-figma-checkin-transcript.txt)
- Previous: [Weekly Figma Check-in ~Oct 28](2026-10-28-weekly-figma-checkin.md)
