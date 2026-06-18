---
title: "Every Customer Corrects Our AI. The Product Learns Nothing."
date: 2026-06-18
source_type: confluence_page
projects:
  - applied-ai-solutions
people:
  - Tyler Washington
customers: []
topics:
  - Design System Import
  - Agents API
  - prompt optimization
  - continuous learning
  - evaluation pipeline
  - customer correction signals
status: processed
confidence: high
---

# Every Customer Corrects Our AI. The Product Learns Nothing.

## Executive Summary

This Confluence page makes the case for prioritizing a prompt optimization and continuous learning data pipeline on Agents API. The core argument is that DSI already creates high-value ground truth when customers review AI-generated component classifications, but Contentful currently loses that signal instead of turning it into eval assets, failure analysis, and validated prompt improvements.

The proposed first implementation is Design System Import in Experience Orchestration onboarding. DSI is a practical starting point because it already has a customer review loop, close platform-team adjacency, and clear product impact: lower review burden, faster time-to-value, and stronger confidence that Contentful AI improves between customers.

## Key Context

- DSI's select-agent classifies customer design-system components as authorable during onboarding.
- Customer accepts, rejects, and overrides are treated as the strongest available signal for prompt quality.
- The existing Agents API eval harness is not enough on its own because it lacks reliable, versioned inputs from real product behavior.
- The document frames the current DSI maturity status as unknown and higher risk until instrumentation, eval asset lineage, and re-baselining are fixed.
- Synthetic labels are explicitly not treated as a replacement for real customer corrections.

## Customer Signals

- Customers already create correction data during onboarding by accepting, rejecting, or overriding DSI classifications.
- The product currently solves each corrected case locally but does not preserve broader patterns for future customers.
- Repeated correction work shows up as higher review burden, slower time-to-value, and weaker customer confidence in Contentful AI.

## Requirements

- Capture structured review events in DSI for each reviewed component.
- Include original AI decision, final customer decision, action type, coded reason for change, component/design-system context, and run metadata.
- Define a shared Agents API review-event contract with stable run IDs, lineage fields, privacy/retention rules, and segmentation dimensions.
- Build a dataset pipeline that converts raw feedback into versioned eval assets with human calibration for ambiguous cases.
- Add failure analysis that surfaces top failure modes, disagreement categories, recurring errors, and regression signals.
- Create a prompt optimization workflow with candidate prompt generation, dataset-based testing, baseline comparison, thresholds, regression detection, and promotion records.

## Decisions

- No final ownership or staffing decision is captured.
- The document recommends DSI as the first implementation point for a reusable Agents API continuous learning capability.
- Overall effort is estimated as XL and up to three people.

## Open Questions

- Who owns the continuous learning pipeline across DSI, Agents API, and the eval platform?
- What is the realistic timeline to first usable signal?
- What data can be captured under legal/privacy constraints, and what needs anonymization or retention limits?
- How should the coded taxonomy for customer correction reasons be defined?
- What pass/fail thresholds should gate prompt promotion?

## Action Items

- Proposed: hold a focused working session with Ben Golden and Alex Wood to align ownership, priority, timeline, and staffing.
- No explicit Zach-owned action item was identified in the source.

## Links And Source References

- [Confluence page](https://contentful.atlassian.net/wiki/spaces/~71202083b07db4b7a24c8ca8961885e5dddd9c/pages/6700400812)
- [Source copy](../sources/2026-06-18-every-customer-corrects-our-ai.md)
