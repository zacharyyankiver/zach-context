---
title: "James O'Brien / Zach — Brand Guardian Opportunity Sizing & Figma Integration Check-in"
date: 2026-07-13
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, James O'Brien]
customers: []
topics: [brand-guardian, brand-audit, opportunity-sizing, tam-sam-som, monetization, ai-actions, figma-integration, design-system-import]
status: processed
confidence: medium
---

# James O'Brien / Zach — Brand Guardian Opportunity Sizing & Figma Integration Check-in

## Executive Summary

Prep call ahead of Zach's 2026-07-14 BRD review with Carl. Focus was primarily on sizing the Brand Guardian (brand audit) opportunity — reviewing James's comments on the BRD, working through a TAM/SAM/SOM approach, and debating enterprise/regulated-industry segment cuts vs. other cuts (personalization customers, AI Actions usage, multi-channel/translation-heavy orgs). Also covered monetization angles, bookings-vs-strategic-impact classification, and whether this is really a spin-off of an AI Actions adoption blocker. Closed with a shorter check-in on the Figma Integration BRD (component-mapping/design-system-import approach), and org context: Denise (co-owner of Figma Integration work) is on PTO for three weeks and will miss Prod Dev Summit overlap with Zach; James now has Deborah to help split BRD sizing work going forward.

## Key Context

- Org/team note: Zach is now on a combined **Solutions and AI Platform** team under a new matrix resourcing model; still product-owns Marketplace (Denver/Prod/Dev shared for build resourcing) plus Applied Solutions work. Alex Wood now reports to the same manager as James/Zach.
- Zach already gave Carl an initial pitch/first-stage-gate review of the Brand Guardian BRD; this call is prep, not the review itself.
- The original one-pager pitch was broader (this is the third time a brand-related BRD has surfaced); Carl asked Zach to narrow scope specifically to **tone of voice** first.
- Rationale for tone-of-voice-first: not primarily a customer-signal-driven choice, but a product/feasibility one — Contentful already captures the necessary context via the existing content model, making it the easiest problem to solve with the most existing signal behind it. Visual/component-level brand compliance (tied to EXO's incoming visual elements) is a logical *next* BRD/break-off, not in scope now.
- New framing vs. prior rounds: customer scaling of AI-generated content creates a bigger governance case — need a "toll gate" / stage-gate check for brand compliance before content (manually or AI-created, internal or external) publishes.
- Product is two-sided: **proactive** (once brand guidelines are loaded, scan existing content and surface what's off-brand) and **reactive** (at entry-creation/edit time, grade new content and flag issues), with entry-level visibility rolling up to org/space-level dashboards on brand-guideline performance.
- James: no direct competitor is doing the reactive/stage-gated-governance side. Proactive-side tools exist (e.g., in adjacent creation-tool competitors like Storyblock indirectly); standalone tools like **Jasper AI** and **Markup AI** do offer brand-guardian-style scanning/audit but aren't Contentful's direct CMS competitors.
- Working theory (James, initially rejected then partially reinstated by end of call): this BRD may actually be a **spin-off of an AI Actions adoption blocker** — customers hesitant to adopt AI Actions for fear of off-brand output. If so, Brand Guardian could *drive* more AI Actions adoption among the existing base rather than target net-new AI Actions customers. Zach's initial read was that this drives adoption within the existing base rather than acquiring new AI Actions customers; by the end, both agreed it could work either direction.
- Existing "opportunity context" artifact: Zach has compiled a GitHub file with all research, market research, and linked artifacts (not all of which made it into the BRD to keep it from becoming massive) and built an **Ask Me Anything skill/prompt** against it so others (e.g., James) can query specifics without manual digging. First attempt at this kind of skill; James didn't expect to have time to try it before the 07-14 review but Zach encouraged using it for narrow signal/segment questions.
- Underlying signals file: pulled not just from JPD/Jira Discovery but externally from Chorus and Slack messages too — the 47-signal count referenced in the BRD is **not necessarily the complete count** (there may be more; the 47 was described as specifically from Jira Discovery).

## Customer Signals

- ~47 account signals currently cited in the BRD (sourced primarily from Jira Discovery / JPD), compiled originally by **Alex Wake** via a Glean query pulling anywhere "brand consistency check," "brand audit," or "scaling with AI" was mentioned. Zach was not part of that original research and would need to confirm validity with CSMs/account managers — flagged as more assumption than confirmed at this point.
- Retention-related signals are weak: requests exist to add this capability, but no signal of anyone threatening churn without it — James/Zach agreed this is the weakest of the three value pillars (bookings / strategic impact / retention).
- Zach leans toward classifying this as **strategic impact** (though open to near-term bookings — has seen it tracked both ways across different spreadsheets/conversations, including with Alex Wood). James leans strategic impact specifically because of the "new persona" criterion: brand managers (who historically don't touch Contentful) could be pulled in as a new user type, distinct from content editors — though Zach notes marketers can sometimes already be the brand owners depending on org structure.
- Action item from this call: Zach to pull a **unique total count of all underlying signals** (and if feasible, associated customer/ARR total) from the GitHub opportunity-context file ahead of the 07-14 review, in case 47 undercounts the real signal base.

## Requirements

- Brand Guardian v1 scoped to **tone of voice only** (per Carl's direction), leveraging existing content-model context rather than new visual/component-level context capture.
- Needs both proactive (bulk scan of existing content against loaded brand guidelines) and reactive (point-of-creation grading/flagging) capabilities.
- Needs entry-level flagging plus rollup visibility at org/space level (dashboard).
- Longer-term: multi-org (not just space-by-space) visibility, continuously updated/personalized or regionalized context by market/segment, and configuration to ensure the right context applies to the right content/persona.
- Sizing inputs needed for 07-14: price-point assumption, volume/segment assumption, and a defensible (if rough) TAM/SAM/SOM cut.

## Decisions

- Scope for the upcoming BRD round: **tone-of-voice-only** Brand Guardian, framed as a strategic-impact opportunity, with heavy caveats/disclaimers on sizing given time constraints ahead of 07-14.
- James will build/adjust a **TAM → SAM → SOM** model:
  - **TAM**: price point × all Contentful customers.
  - **SAM**: price point × regulated-enterprise-only customers — computed as enterprise cut ($953... likely a scaled dollar/customer-count figure) → industry-filtered (financial services, government/public services, etc.) cut of 626.
  - **SOM**: price point × the ~47 signal accounts (highest-confidence near-term need).
  - Price benchmark: ~$15K enterprise deal size, drawn from competitive analogues (Markup AI, Jasper AI, and a third comparator referred to as "Palmata" in the transcript — name unclear/possibly a mishearing, needs verification). James explicitly flagged this as directional, not final, since Brand Guardian won't be "Palmata-scale."
  - Pool is confined to existing Contentful (S&P) customers, not self-serve/free — this is not planned as a standalone monetizable product line.
- **Segment-cut pivot**: Zach pushed back on leading with "regulated industries" as the target cut — argued regulated/highly-governed industries need very high confidence/precision before onboarding, and getting it wrong there is reputationally risky this early. James agreed to potentially drop the industry-regulation cut in favor of segments more likely to adopt early: multi-channel/personalization-heavy customers and (potentially) high-usage AI Actions customers, since those orgs already have complex operational workflows around content output and want visibility.
- Translation was raised as a possible angle but reframed as an **AI Actions use-case lens** (Contentful doesn't have a standalone Translations product), with uncertain adoption numbers for AI Actions to date.
- Monetization: no final decision. Options discussed: (1) AI-usage/token-based pricing tied into the agent platform (flagged as historically painful but potentially reframable), (2) no direct monetization — treat as a sales/expansion and retention lever for both net-new and existing customers, (3) native product inclusion with AI-usage pricing layered in similar to current practice. James noted existing AI Actions committed-use expansion deals run ~$10K, roughly in line with the $15K benchmark.
- Given time constraints, both agreed to submit "back of napkin," clearly caveated sizing for 07-14 rather than a fully solidified model — using the Palmata-style benchmark is acceptable/"defensible" per James even if directionally imprecise.

## Open Questions

- Is the "Palmata" competitor/benchmark name transcribed correctly, and are its deal-size benchmarks actually appropriate comparables?
- Is 47 signals a complete/accurate count, or does the GitHub opportunity-context file contain meaningfully more (task: Zach to check ahead of 07-14)?
- Should segmentation lead with regulated industries (James's original cut) or with personalization/multi-channel/AI-Actions-usage segments (Zach's counter-proposal)? Not fully resolved — James is adjusting volume assumptions based on the discussion.
- Is this BRD really best understood as an AI Actions-adoption unlock (existing base) or an independent capability whose demand happens to correlate with AI Actions usage? Not resolved.
- What's the real expectation for BRD completeness/rigor at the 07-14 review — first-stage-gate polish vs. rough sizing? Neither Zach nor James is certain; James won't have time to review the AMA skill before the meeting.
- Should the AMA-skill / opportunity-context approach (GitHub file + prompt) become a repeatable pattern for other BRDs going forward? Open — this is Zach's first attempt at it.

## Action Items

- **Zach**: Pull a unique count of all underlying signals (and customer count / associated ARR if feasible) from the GitHub opportunity-context repo ahead of the 2026-07-14 Carl review, in case the 47-signal figure undercounts the real base.
- **Zach**: Share the Brand Guardian one-pager directly with James (in progress/completed during the call).
- **James**: Adjust the TAM/SAM/SOM volume assumptions based on the segment-cut discussion (moving away from a pure regulated-industry cut) and add updated sizing/disclaimers into the BRD ahead of 2026-07-14.
- **James**: Review the Brand Guardian BRD and add comments/edits the morning of 2026-07-14 (time permitting).
- **Zach**: Try the Ask-Me-Anything opportunity-context skill against specific segment/signal questions (e.g., industries represented in enterprise signals) to speed up narrowing ahead of the review.

## Links And Source References

- Raw transcript: `sources/2026-07-13-brand-audit-opportunity-sizing-transcript.txt`
- Referenced (not directly linked in transcript): Brand Guardian BRD, Zach's original one-pager, James's TAM/SAM/SOM sizing spreadsheet, Zach's GitHub opportunity-context file + Ask-Me-Anything skill, Figma Integration BRD/PRD, James's Figma plugin walkthrough video.
- Related prior context: `2026-07-01-karl-brd-1-pager-reviews.md` (Karl's tone-of-voice narrowing direction and Figma P0 framing), `2026-06-30-alex-wood-brand-brd-prep.md` (review-by-exception framing), `2026-06-30-alex-brand-audit-context-platform.md` (context platform mapping), `2026-06-29-sukanija-brand-audit-style-guides.md` (style guide expertise).

---

## Figma Integration Check-In (Secondary Topic)

### Executive Summary

Shorter follow-up discussion after the Brand Guardian sizing conversation. James hadn't yet read Zach's Figma Integration PRD; conversation covered the core workflow (importing larger design pieces — layouts/templates — from Figma into EXO), the relationship to Scott Rouse's existing Figma widget, and technical questions about matching Figma-interpreted visual designs to existing coded components.

### Key Context

- Core BRD scope: workflow for bringing larger visual pieces (layouts, templates) from Figma into EXO, positioned largely as **big EXO enablement** and a competitive differentiator.
- Distinct from Scott Rouse's existing Figma widget, which is one-directional: binds Contentful content into Figma so designers can visualize content in context as they adjust components/layers. Scott's widget is heading to the Figma Marketplace soon and is complementary — designers build in Figma first, then import the finished template/layout via the Figma Integration.
- Goal: leverage Figma's native design-to-code conversion (coded + visual layers of a design) mapped against components already imported via Design System Import, to reconstruct a full page/template visually in EXO — rather than requiring manual reconstruction from atomic components.
- Diffing concept: system identifies which components in a Figma-designed template already exist in Contentful vs. which are net-new and need to be imported via Design System Import, then assembles the full visual template in EXO once gaps are filled.
- James raised a technical concern (based on Storyblock's known weakness): interpreting nested component hierarchy from Figma is hard, and matching hard-coded front-end structure to an AI-interpreted visual screenshot is non-trivial. Zach's response: nested hierarchy interpretation is already solved via Design System Import (reads front-end code to determine component/subcomponent hierarchy); the open question is mapping that against Figma's design/version — expected to require AI-driven mapping plus human-in-the-loop to close any gaps. Not yet validated — flagged as needing deeper proof-of-concept work.
- Future/adjacent use cases mentioned: content authored/collaborated on in Figma before import into Contentful (Google-Drive-integration-style pattern), and eventual visual-layer brand compliance (once tone-of-voice Brand Guardian work is established) using the Figma integration as the delivery mechanism.

### Open Questions

- How exactly will Figma's design-to-code output be reconciled against existing hard-coded front-end components/design-system structure — needs proof-of-concept validation.
- Denise (co-owner of Figma Integration BRD/prioritization) is on PTO for three weeks starting around 2026-07-13, overlapping with Zach's own upcoming PTO and the Prod Dev Summit — creates alignment risk since Zach and Denise haven't fully synced on the shared BRD before both being out.

### Action Items

- **James**: Read Zach's Figma Integration PRD/BRD (not yet reviewed as of this call).
- **Zach**: Continue driving Figma Integration BRD forward and loop back with James once further along, given Denise's three-week PTO overlap with Zach's own upcoming PTO.

### Links And Source References

- Raw transcript: `sources/2026-07-13-brand-audit-opportunity-sizing-transcript.txt`
- Related prior context: `2026-06-23-figma-integration-denise.md`, `2026-07-01-figma-widget-scott-rouse.md`, `2026-07-06-figma-widget-scott-rouse.md`, `2026-06-30-alex-1-1.md`.
