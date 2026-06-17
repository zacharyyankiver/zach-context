---
title: "Zach / Stephen 1:1"
date: 2026-06-17
source_type: meeting_transcript
projects: ["Applied AI Solutions"]
people: ["Zachary Yankiver", "Stephen Gormley", "Carl", "Ben", "Michelle", "Prashanth", "Tyler"]
customers: ["Canva", "Microsoft"]
topics: ["Design System Import", "Agents API", "ExO", "Figma Integration", "Google Docs Importer", "Connected Agents", "Agent Observability", "Agent Evals"]
status: processed
confidence: medium
---

# Zach / Stephen 1:1

## Executive Summary

Zach and Stephen discussed the next phase of Design System Import and how it should use the Agents API without over-rotating on worst-case scale assumptions. The main product need is to connect imported components with design tokens and richer context from source code, design libraries, and eventually Figma, while keeping deterministic parts of the workflow deterministic.

Stephen clarified that Agents API already has some observability and support coverage, including alerts, but not yet a polished enterprise dashboard. The team may use a pragmatic eval approach while waiting for longer-term Salesforce-related platform capabilities. Both agreed that Zach's team should bring concrete workflow requirements and lean on Stephen's team for agent architecture guidance.

The conversation also surfaced reusable artifacts Stephen already has: prompts, classifiers, and code for recognizing composites from screenshots or coded components. These could support future Figma Integration / ExO work, especially if paired with a labeled dataset that shows how known Figma files map to ExO entities.

## Key Context

- Design System Import M1 currently uses agents mainly to classify component types while importing coded components and design tokens separately.
- The next phase should gather enough context to bind components to the correct design tokens during import, potentially by inspecting UI code or design-library usage.
- Zach challenged the assumption that every imported component needs its own sub-agent. A more realistic design may batch work across fewer agents or reserve agentic work for classification/mapping while keeping JSON conversion and space-environment propagation deterministic.
- Initial import may involve 300+ components, but ongoing design-system maintenance is expected to be far smaller: usually a component or token at a time.
- Stephen flagged that space environments should probably not multiply agentic workload. A design system can be processed once, then pushed into multiple environments through deterministic workflow.
- Scale risks are primarily cost, model throughput, network reliability, retries, and queuing. Stephen quoted a back-of-envelope concern of 2,604 sub-agents per second as a useful signal to ground, not necessarily a real requirement.
- Stephen's team plans a more formal checkpoint where agent teams present current work and the platform team presents roadmap/context.
- A working POC with real design-system inputs is the best way to answer the appropriate agent granularity, context size, and latency tradeoffs.

## Customer Signals

- Canva has provided Google Docs importer feedback, including UI issues, crashing, and failure scenarios. Zach plans to share that context with Stephen because it may overlap with Stephen's Google Drive / Docs importer findings.
- Stephen tested the Drive integration app and saw both failures and successful runs. One important product signal: when mapping fails, the UI should still let users manually map source text to entry fields and proceed, while capturing that user correction as eval/training signal.
- Figma Integration, Brand Guidelines Audit, Compliance / Regulatory Audit, Localization, Content Ops, and ExO analytics all appear to share context dependencies. If they do not coordinate, one agent may optimize for a requirement that conflicts with another.

## Requirements

- For Design System Import, separate deterministic processing from agentic judgment so agent usage is targeted, observable, and scalable.
- Provide the Agents API / platform team with concrete requirements and workflow boundaries before asking them to design the architecture.
- Build or identify a POC dataset for Figma Integration using Forma 36 components/tokens and Figma designs built with Forma 36, potentially including Marketplace designs.
- Evaluate Stephen's existing screenshot/code-to-composite prompts and classifiers as a starting point for ExO composite inference.
- For Google Docs / Drive import, preserve a manual recovery path when automated mapping cannot confidently complete the task.
- Capture user corrections during manual mapping as structured data that can feed future evals or suggestion workflows.
- Frame connected-agent work as a dependency across concrete customer-facing BRDs rather than as a purely platform-only initiative.

## Decisions

- Treat Stephen's team as the architecture authority for how agents/sub-agents should be applied once Zach's team provides the product workflow and requirements.
- Keep Stephen looped into the Design System Import RFC.
- Use a POC and real design-system examples to validate agent granularity and composite inference rather than deciding from theoretical scale calculations.
- Position connected agents through customer-facing dependencies across agent BRDs, especially where brand, compliance, localization, Figma, Content Ops, and ExO analytics need shared context.

## Open Questions

- What exact parts of Design System Import need agentic reasoning versus deterministic processing?
- What is the right batching/concurrency model for classifying components and mapping design tokens?
- What labeled dataset can prove whether Figma or screenshot/code inputs can accurately predict ExO composites?
- Should Figma Integration consume screenshots, Figma file metadata, Code Connect outputs, or some combination?
- Where should cross-agent context live: shared context layer, direct agent-to-agent interaction, or both?
- How should conflicting guidance from brand, compliance, regulatory, localization, and content agents be prioritized?
- What eval approach is good enough for near-term importer work while longer-term platform eval tooling matures?

## Action Items

- Stephen: send over his existing project/code/prompts/context files for composite classification and Figma/ExO experiments.
- Stephen: write up Google Drive / Google Docs importer feedback by end of week or early next week.
- Zach: share Canva importer feedback with Stephen in Slack.
- Zach: keep Stephen looped into the Design System Import RFC.
- Zach: bring concrete Design System Import requirements and proposed workflow to the agent/platform group instead of framing the ask as a generic capability gap.
- Zach and Stephen: continue pressure-testing connected-agent use cases and dependency framing for upcoming BRDs.

## Links And Source References

- Raw transcript: [2026-06-17-zach-stephen-1-1.md](../../sources/2026-06-17-zach-stephen-1-1.md)
- Original source file: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Zach - Stephen 1-1 6.17`
