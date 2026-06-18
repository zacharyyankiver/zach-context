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

Source: https://contentful.atlassian.net/wiki/spaces/~71202083b07db4b7a24c8ca8961885e5dddd9c/pages/6700400812

Owner: Tyler Washington

Retrieved: 2026-06-18 via Glean, 100% retrieved

## Executive Summary

The document asks Contentful to prioritize a prompt optimization and continuous learning data pipeline on Agents API. The proposed pipeline would collect customer decisions from real product interactions, run them through a standardized workflow, and feed validated insights back into prompts so Contentful AI products improve over time.

The immediate proving ground is Design System Import (DSI), the AI decision layer in Experience Orchestration onboarding. DSI's select-agent reviews a customer's component library and classifies components as authorable. Customers already review, accept, reject, and override these decisions, which creates strong ground-truth signal about prompt quality. Today that signal is not captured structurally, does not become versioned eval data, and does not feed a repeatable prompt improvement workflow.

## Problem Statement

### Problem 1: Without customer signal, Contentful cannot make a credible quality claim

DSI produces customer review behavior that could serve as ground truth: accepts, rejects, and overrides of component classifications. The document frames this as the clearest evidence available for prompt quality, but the current product does not preserve it in a form the system can learn from.

The document connects this gap to Tyler Collins' Agent Maturity Framework. DSI lacks override and disagreement analytics, reviewer calibration data, and a shared, versioned definition of a correct classification. The eval harness exists, but the quality-eval inputs are missing.

Synthetic labels are called out as insufficient as the primary source of truth because they still require human validation, are less diverse than real-world data, and should come after real customer corrections where possible.

### Problem 2: Without a continuous learning pipeline, Contentful cannot systematically act on the data it receives

Capturing corrections is necessary but not sufficient. The missing layer above the eval harness is a pipeline that collects decisions at scale, normalizes them into versioned eval assets, identifies failure patterns, and feeds validated prompt improvements back into the agent.

Without that loop, each correction solves an immediate case but does not improve the broader product. Prompt changes remain manual, intuition-driven, and weakly verified, with no release gate proving a prompt, model, toolchain, or policy change preserved or improved quality.

## Why Now

Contentful is putting LLM-backed decision-making into more products. The DSI failure mode will generalize unless products ship with ground-truth capture, continuous learning loops, and re-baselining. The document argues that building this capability now benefits Experience Orchestration and future LLM-backed products.

DSI is positioned as the right first implementation because:

- The team is already close to the platform team.
- DSI has a customer review workflow where corrections naturally happen.
- There is a clear path to collecting the correction data.
- The work aligns with Applied AI Solutions' move toward an AI-first SDLC.

## High-Level Solution Proposal

The proposed solution is a prompt optimization data pipeline on Agents API, not another round of manual prompt editing. The missing pieces are:

- A capture layer that turns customer review behavior into usable signal.
- An analysis layer that turns that signal into recommendations.
- A release gate that proves prompt changes improved quality before shipping.

## Required Capabilities

### 1. In-product review signal capture in DSI

DSI review should become a structured labeling event. For every reviewed component, the document proposes capturing:

- Original DSI decision.
- Customer final decision.
- Action type.
- Reason the decision changed, using a small coded taxonomy.
- Component and design-system context.
- Exact run metadata, including prompt version, model version, toolchain version, and timestamp.

The document notes this is pending legal review and raises anonymization as a possible constraint-management path.

### 2. Shared event contract on Agents API

Review events should not remain ad hoc product logs. Agents API needs a shared contract with:

- Review-event schema.
- Stable run IDs linking product feedback to agent output.
- Lineage fields for prompt, model, toolchain, and policy version.
- Privacy and retention rules.
- Segmentation by cohort, use case, and ODD slice.

### 3. Dataset builder for eval assets

Raw accept, reject, and override events need to become versioned, reusable eval assets. The proposed pipeline should:

- Normalize product feedback into a canonical dataset format.
- Preserve expected outputs and structured labels.
- Support human review and calibration for ambiguous cases.
- Separate small CI datasets from larger regression datasets.
- Version datasets so scores are tied to known corpora.

### 4. Failure analysis layer

Once structured, the data should identify what is going wrong, including:

- Top failure modes by frequency.
- Disagreement reasons by category.
- Recurring errors by component type or design-system slice.
- Whether failures are prompt-related, context-related, or tool-related.
- Whether issues are new regressions or long-standing weaknesses.

### 5. Prompt optimization and release workflow

The workflow should generate candidate prompt changes against known failure patterns, test candidates against relevant datasets, compare them with the current baseline, and record which prompt version was promoted and why.

Required controls include:

- Candidate prompt revisions.
- Dataset-based testing.
- Baseline comparison.
- Thresholded pass/fail criteria.
- Regression detection.
- Change-triggered re-baselining when prompts, models, toolchains, or policies change.
- Promotion records for prompt versions.

## Product Impact

If built, DSI would stop treating customer corrections as disposable UI events and start treating them as product-quality inputs. The document identifies three product-level changes:

- Every onboarding contributes labeled signal that can improve the next one.
- Prompt changes can be evaluated against real customer corrections before production.
- The same platform capability can be reused by any Contentful product with an LLM-backed decision layer.

## Estimated Level Of Effort

Overall t-shirt size: XL.

Included work streams:

- DSI review instrumentation and event capture.
- Agents API review-event contract and storage.
- Dataset builder and calibration workflow.
- Failure analysis and reporting.
- Prompt optimization and gated release workflow.
- DSI integration into the eval platform.

## Proposed Next Step

The document proposes a focused working session with Ben Golden and Alex Wood to align on:

- Ownership of the pipeline.
- Where it lands relative to current priorities.
- Timeline to first signal.
- People investment, estimated at up to three people.
