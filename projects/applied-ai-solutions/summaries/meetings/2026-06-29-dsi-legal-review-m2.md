---
title: "DSI Legal Review for M2 Scope"
date: 2026-06-29
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Michael Pineiro, Colin Hinds, Matthew Fischer, Tyler, Lisa]
customers: []
topics: [design-system-import, DSI, M2, legal, data-handling, LLM, customer-source-code, GitHub-app, hashing, agent-output, telemetry, PRAQ]
status: processed
confidence: medium
---

# DSI Legal Review for M2 Scope

## Executive Summary

Zachary Yankiver and Michael Pineiro presented DSI M2's five proposed data-handling scopes to Contentful Legal (Colin Hinds, Matthew Fischer). The session confirmed that passing customer source code to an LLM is permissible as long as it is strictly for service provision. Short-term ephemeral storage (1-hr TTL) is acceptable. Hashed long-term storage requires more scrutiny because regulators may treat hashing as pseudonymization, not full anonymization. Agent output retention duration should map to service need, ideally with customer-visible transparency. CLI telemetry (accept/reject signals, not content) is "service data" and needs no opt-in. A per-customer-only prompt-refinement loop falls within service provision. Cross-customer analysis and product improvements using customer content do not.

## Key Context

**Background — M1 vs. M2:**
- M1 (current): CLI tool runs locally on the customer's machine; the customer uploads results to Contentful. All LLM steps use the customer's own model/LLM. No GitHub integration.
- M2 (future): Move the import pipeline onto the Contentful platform with agentic steps running inside Contentful, using a GitHub App for source access. LLM provider will be whatever Agents API already supports (likely OpenAI).

**Five proposed scopes reviewed:**

| Scope | Description | Legal Verdict |
|-------|-------------|---------------|
| 1 — Base LLM usage | Pass customer source code to OpenAI via Agents API; no storage, no evals | ✅ Acceptable — consistent with how other Contentful agents work |
| 2 — Short-term storage | Store customer input during multi-step run; 1-hr max TTL, cleanup on completion | ✅ Acceptable for service provision |
| 3 — Hashed long-term storage | Store hash of customer input for 7–30 days to skip redundant LLM runs on identical input | ⚠️ Likely OK but needs scrutiny — regulators may treat hashing as pseudonymization |
| 4 — Agent output retention | Store LLM step outputs for 7–30 days so customers can inspect what the agent did | ✅ More defensible if surfaced to the customer as a product feature |
| 5 — CLI telemetry | Track accept/reject signals and user workflow choices in the CLI (not LLM content) | ✅ Service data — no opt-in required under current policy |

**Key legal framing (Colin/Matthew):**
- Customer source code is customer data — Contentful can only use it to provide the service to that customer.
- The dividing line is **service provision vs. product improvement**. If a use benefits only the customer whose data was used, it can fall under service provision. Cross-customer use = product improvement, which requires different legal basis.
- Contentful's latest AI ToS explicitly carves out per-customer improvements as permissible.
- If customers can see and access the stored agent output, it is much easier to argue the storage is part of the service.

**GitHub App consent flow:**
- Colin requested a screenshot of the GitHub App authorization screen showing what customers consent to share. Michael will provide once the app is out of early testing.

## Customer Signals

None directly — this was an internal legal review. Indirect signal: customers expect transparency into what the LLM did at each step (drives the agent output retention requirement).

## Requirements

- Agent output storage duration must be tied to demonstrable service need (not arbitrary).
- Hashed storage implementation must be documented with the specific algorithm for legal to assess pseudonymization risk.
- Any prompt refinement loop using customer data must be strictly per-customer — no cross-customer aggregation.
- CLI telemetry must not capture LLM input/output content — only workflow signals (step completion, accept/reject).
- GitHub App auth screen must be reviewed by legal before M2 launch.
- If agent output is stored, customers should have a UI to view it (strengthens service provision argument).

## Decisions

1. **Passing customer source code to an LLM is permissible** under Contentful's AI ToS as long as it is for service provision to that customer. No special approval needed beyond standard data handling.
2. **1-hr TTL short-term storage is acceptable** for operational continuity of multi-step runs.
3. **Hashed storage is not automatically anonymized** — regulators treat it as pseudonymization; legal needs the algorithm details before signing off.
4. **Per-customer-only prompt refinement falls under service provision**, not product improvement, per Contentful's latest AI ToS carve-out.
5. **CLI accept/reject telemetry is "service data"** — opt-out (not opt-in) is the appropriate model. Including what was rejected/accepted moves it toward product improvement and needs more analysis.
6. **A separate M2 PRAQ is needed** — Colin will fill it out using M1 PRAQ as a base. Michael will supply architecture diagrams and data flows.

## Open Questions

- Does the specific hashing algorithm (to be documented by Michael) satisfy regulators' anonymization threshold, or does it remain pseudonymization?
- If LLM analysis of rejected output is anonymized/generalized before storage, does it qualify as service provision or product improvement? (Matthew's initial read: product improvement. Michael to re-document and revisit.)
- When other Contentful agents store agent output for customer observability, what is the current retention policy / precedent?
- Will direct user upload (non-GitHub) in M2 require separate consent language?

## Action Items

- [ ] **Michael Pineiro** — Share GitHub App authorization screenshot with legal once app is out of early testing (add to existing legal support ticket)
- [ ] **Michael Pineiro** — Share architecture diagrams and data-flow docs with Colin for PRAQ completion
- [ ] **Michael Pineiro** — Document the specific hashing algorithm proposed for Scope 3 and share with Matthew Fischer
- [ ] **Michael Pineiro** — Re-document the "LLM analysis of rejections → prompt refinement" use case more precisely and bring back to legal
- [ ] **Colin Hinds** — Fill out M2 PRAQ (leveraging M1 PRAQ as base); coordinate with Stephanie and Jess on M2 roadmap timing
- [ ] **Zachary Yankiver** — Follow up with Colin/Matthew if team needs to pause M2 development pending PRAQ outcome (current expectation: proceed on proposed path)

## Links And Source References

- Raw transcript: `sources/2026-06-29-dsi-legal-review-m2.txt`
- Related: M1 PRD (contains future-state language that covers some M2 context)
- Related: AI Agent Evaluation Platform RAPID doc (template that Michael's RAPID doc was based on)
- Related: Michael's M2 RAPID doc (shared during call; link not captured in transcript)
