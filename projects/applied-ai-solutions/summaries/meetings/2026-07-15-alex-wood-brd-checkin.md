---
title: "Alex Wood / Zach — BRD Check-in (DSI/Upgrade Alignment + Figma & Brand Audit)"
date: 2026-07-15
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Alex Wood, Konstantin Shtondenko, Christian Bieneck, Mitch, Ben, Bethany, James, Denise Stokowski, Jill, Gormley, Sukanija Thillainadarasan, Prashanth, Rodolph]
customers: []
topics: [DSI, ExO Upgrade, Figma Integration, Brand Audit, brand review workflow, competitive differentiation, brand profile schema, continuous learning]
status: processed
confidence: medium
---

# Alex Wood / Zach — BRD Check-in (DSI/Upgrade Alignment + Figma & Brand Audit)

## Executive Summary

Recurring 1:1 with Alex Wood covering two threads: (1) a follow-up on the DSI/Upgrade product-alignment friction with Konstantin Shtondenko and Christian Bieneck's team (continuing from `2026-07-13-dsi-upgrade-alignment.md`), and (2) a working review of the Figma Integration + Brand Audit BRD ahead of further Carl-track review. Key outcomes: Alex will push Konstantin to align product scope with Zach *before* engineers solidify a technical solution, and wants a PRD-driven workshop mapping Upgrade's requirements against DSI's M1/M2 scope. On the Brand Audit BRD, Alex's core ask is an explicit "right to win" / competitive-differentiation section (vs. markup.ai) built around three hypotheses: continuous learning, extensibility/interoperability, and structured brand-profile modeling across region/channel — plus tightening the brand-review workflow around personas (governance/reviewer, creator, adopting-governance/buyer) and where review actually needs to happen (increasingly, on the finished experience, not just in-editor).

## Key Context

### DSI / Upgrade Alignment (continued from 2026-07-13)

- Alex has been struggling to align with Konstantin's team; they're mid-pivot and, per Alex, "throwing things at us" without dedicated workshop time. Recurring touchpoints (every other week, Konstantin/Christian/Zach + Mitch) have been unstructured and don't resolve anything.
- Background friction: Konstantin and Christian set up a meeting announcing DSI/Upgrade would "do their own thing," which blindsided Zach's team.
- Zach shared a PRD-adjacent doc with Roy Wiesen; feedback converged on the same concern Alex raised: "are we just building the same thing twice?"
- A same-morning engineering-to-engineering follow-up found DSI already covers **~75%** of what Upgrade needs (already built or in progress). The remaining gap is making that output **contribution-ready** — Zach estimates ~1 sprint for one engineer to make the code forkable/extensible so Upgrade's team can "rip it apart" and build on top.
- Composite-template misunderstanding clarified: Upgrade's team assumed DSI would represent a full coded page as a single organism/template. DSI currently only brings in atomic → mid-level components (per the new M1 demo video), not full-page layouts — full-page assembly is a further-out capability (post-Figma-integration context).
- Alex's diagnosis: Konstantin "talks past people" because he assumes atomic-to-template assembly is more solved than it is; Konstantin pushed back on Alex's nudge (interpreting it as scope creep around "composite templates").
- Alex's plan: tell Konstantin to align product scope with Zach directly, not let engineers "figure out the technical solution" first and back into product boundaries — "isn't that the wrong way around? Product should be opinionated."
- Proposed mechanism: a PRD from Konstantin's team, reviewed jointly in a workshop (ideally planning week), with a shared board/matrix walking each requirement and marking it "already built," "in progress," or "out of scope for DSI" (mapped to DSI's M1/M2 scope).
- Unified CLI/UX concern: both agree Upgrade should **not** stand up a separate CLI — bad UX if customers have to install a different tool that doesn't match DSI's TUI. If Upgrade needs to contribute or extend, it should happen within one experience (CLI, or an MCP for programmatic registration).
- History note Zach flagged to Alex/Ben: Konstantin's team initially resisted "looking at code" (pushed by Christian), then pivoted away from a scalable-ETL approach once that resistance broke down — contributing to the lack of a clear PRD today. If they do look at code, they should reuse the GitHub-integration workflow rather than rebuild it.
- Zach acknowledged it's been hard to push back on Konstantin (long Contentful tenure, treated as source of truth) but is now catching himself and looping Alex/Ben in — Alex explicitly welcomes this ("keep me and Ben in the loop... good, I appreciate it").
- Zach's proposed guest-sprint scope: 1 engineer / 1 sprint to make DSI output consumable/contribution-ready for Upgrade.

### Figma Integration BRD

- Zach reused prior BRD structure, restructured the competitor-research section to stack-rank and prioritize (what it does, where it falls short, why Contentful prioritizes accordingly) — addressing Alex's earlier note that the doc felt incongruous (leads with "no one solves tripartite sync" then deprioritizes bidirectionality in scope).
- Business-opportunity sizing pulled directly from James's customer-signal work; Zach has a fuller context repo (60+ customer detail spreadsheet) available as backup. Alex flagged general skepticism of AI-summarized customer-count claims (spot-checked some of Alex Wake's outputs and found them unreliable) but said it doesn't matter here since strategic importance for EXO is already clear — "we don't need to tie ourselves in knots."
- Review scheduling: Zach reached out to Jill; invite expected same day, meeting likely Monday or Wednesday the following week.
- **Figma widget (existing) vs. EXO bindings**: the current Figma widget doesn't know about EXO. Risk: if EXO defines its own component bindings separately from the widget's bindings, you get divergent binding definitions ("tripartite mapping" breaks) unless reconciled. Agreed this is a near-term quick-win gap (existing customer ask) with an open question on longer-term opinionation — replace vs. continue supporting the standalone widget for non-EXO customers.
- Prior designer workshop (JTBD-based) already used to rank milestones: pulling in templates/page layouts > components > content ingestion > widgets. Most critical workflow confirmed: take a coded page/component and determine "does this exist in Contentful already, or do I need to create it in code?"
- **Developer workflow concern (Alex)**: don't force developers to log into a UI to register components. Should support CLI/MCP-based registration so a developer working in Figma-to-code (or with an MCP-driven code-gen flow) can push the result into Contentful without leaving their codebase/terminal — mirrors today's TUI-first experience. Alex flagged this as PRD-level detail that needs an explicit user story, not just implied.
- Figma-to-code sequencing: if Figma's own platform handles code generation, EXO's role is (a) design-system-import to confirm the component already exists in Contentful, then (b) pull the design from Figma to complete the mapping.
- Determinism note: Figma's MCP returns the full component tree (IDs, parent/child relationships), which is more deterministic than image-based inference — though how well a customer *used* Figma (real component instances vs. "fancy paint") affects reliability; human-in-the-loop confirmation still expected.
- Possible reuse: Gormley has already built a Figma/page-scraper-to-components prototype that could be recycled into a planning-week prototype.

### Brand Audit / Brand Review Workflow

- Alex's macro question: what's Contentful's actual advantage vs. markup.ai, given reported poor outcomes there (bad rule adherence, bad copy, "AI slop")? Working answer: Contentful sits at the **publishing** layer (not yet the review layer, but moving there) and can gate content regardless of origin (agency-uploaded, etc.).
- **Three review stages/personas** Alex laid out:
  1. Original copy creator + external review, before it ever reaches Contentful (this is where an MCP-based brand check, or an agent doing first-pass review, could plug in).
  2. Content editor pasting into Contentful field-by-field — today's markup/AI-Action-style in-editor check, low usage, still beta.
  3. Final pre-publish review of the **assembled experience/page** — Alex's view is this is actually the higher-leverage stage most orgs need (mirrors how a brand reviewer looks at a finished Figma design before "making it real," not individual copy fragments).
- Alex's central concern: this converges on needing a **central review place** — the same infrastructure Bethany is already scoping for localization/translation review (a run gets triggered, queued, someone reviews). Flagged real risk of building a duplicate review system. Not necessarily a Brand BRD priority to build, but a platform-level capability gap Rodolph and Prashanth also need to think about ("maybe we just need to have it").
- Persona/"central context" pushback: Alex is skeptical of a single "central place to manage context" — a brand manager doesn't care about translation context and vice versa. What's actually needed is a **personal work surface per reviewing persona** (not "now you're a content editor"), with governance/edit permissions scoped per persona (ties into platform governance).
- Handoff pattern mirrors translations: different reviewers per language/region; by analogy, brand review is more likely to happen on a finished experience than at the point of content creation.
- Confidence-threshold routing: publish automatically vs. route to a human reviewer based on a confidence score.
- Meeting non-adopting personas where they are: reuse existing Slack/Asana app-action integrations; concept of sending an **annotated live-preview link** (overlaid annotations, not just the raw published page) so reviewers outside Contentful can give feedback without logging in.
- Personas clarified for the BRD: (1) governance/brand owner — sets guardrails, is the default reviewer; (2) creator — wants to know why something would be rejected and how to fix it; (3) adopting-governance / enterprise-buyer persona — configures org-wide routing rules (e.g., "every piece of type X must go through brand review").
- **Quality/reliability is the hard part.** Alex cited an established company (name redacted in transcript) that has done brand-copy AI review for years and still failed internally for Contentful's own marketing team. Building "AI, check if this is on brand" reliably is genuinely difficult.
- Contentful's proposed advantages (the "right to win"):
  1. **Existing content as context** — but a double-edged sword (bad existing content = bad calibration). Proposed mitigation: let the brand owner flag "cream of the crop" existing entries as gold-standard context during brand-context capture.
  2. **Continuous learning** — Alex's strongest point: the system needs to get *better with usage* over time, not just be reconfigurable via more prompt/rule text boxes. Without this, "you might as well use the AI Action we already built." This should be elevated to an explicit BRD-level competitive-differentiation argument, not buried in solution details.
  3. **Extensibility/integrations** — meeting customers where they are (mirrors the Drive-integration value prop), including reviewing externally-created content via MCP.
- **Brand profile / schema modeling**: brand voice and guidelines vary by region and channel (e.g., French market has its own guidelines, German doesn't have them written down but differs in practice; social media uses a distinct voice but still inherits higher-level standards) — a "brand matrix." Alex's proposal: model this as a structured **brand profile entity** with an explicit schema (so specific dimensions can vary/override by region or channel, similar to Contentful's existing content-model/taxonomy/tag patterns), rather than leaving it as "magic context storage." Flagged as a real differentiation opportunity *and* a rabbit-hole risk — pragmatic MVP: ship with something like 3 hardcoded brand profiles and iterate. This modeling question needs its own workshop, separate from wherever the data ultimately lives (context platform or elsewhere).
- Alex explicitly connected this back to Bethany's BRD (translation review) — likely shared underlying infrastructure need.
- Closing framing: Alex wants a clear, explicit "why do we win" / strategic-fit section addressing "what would have to be true for Contentful to do this better than buying markup.ai (or similar)" — anchored in continuous learning, extensibility, and brand-context modeling. Broader framing: "what are we doing as a CMS if we're not doing this?"

## Customer Signals

- None new; references existing 60+ customer detail spreadsheet Zach maintains (source for James's business-opportunity sizing pull) and prior brand-audit customer discovery already logged elsewhere in this project.

## Requirements

- Figma Integration BRD: needs an explicit developer-facing component-registration workflow (CLI/MCP-based, no forced UI login) as a PRD-level user story.
- Brand Audit BRD: needs (1) a "right to win" / competitive-differentiation section (continuous learning, extensibility, brand modeling), (2) explicit persona definitions (governance owner, creator, adopting-governance/buyer), (3) a persona column added to the high-level solution-summary table, (4) revisited milestones to ensure an end-to-end "steel thread" workflow, (5) an explicit requirement that a brand-profile schema/entity exist (storage location TBD), and (6) a competitive comparison vs. markup.ai addressing why Contentful can do better.
- Cross-cutting platform requirement (not BRD-owned by Zach): a central, persona-scoped review-and-routing capability, shared potentially with Bethany's localization-review BRD.

## Decisions

- DSI and Upgrade will not have separate CLIs/UX — any Upgrade-specific capability must live inside the existing unified experience.
- Konstantin must align product scope with Zach's team *before* engineering solidifies a technical solution (Alex's explicit direction, to be delivered to Konstantin).
- Figma widget/EXO binding divergence is treated as an open question for now — acceptable as long as everyone agrees it doesn't fully solve tripartite mapping yet.
- Brand review will be framed around three personas (governance/reviewer, creator, adopting-governance) rather than a single generic "content reviewer" role.
- Pragmatic scope for brand-profile modeling: ship with a small fixed number of brand profiles (e.g., 3) rather than solving fully generic/configurable modeling on day one.

## Open Questions

- How to reconcile the standalone Figma widget's bindings with EXO's own component bindings long-term (replace, coexist, or unify)?
- Where does the central review/routing capability live, and is it shared infrastructure with Bethany's localization-review BRD, or a Brand-BRD-specific build?
- Where does the brand-profile schema/entity actually get stored — context platform vs. something else — pending a dedicated modeling workshop?
- Should Contentful become opinionated about pulling full-page layouts together (vs. atomic/mid-level components only), and if so, when (post-Figma-integration)?
- Unresolved from DSI/Upgrade: the overlapping customer case (existing front-end + real design system) and template/composite reuse after an upgrade (carried over from 2026-07-13 doc).

## Action Items

- Zach: add a persona column to the Brand Audit BRD's high-level solution-summary table.
- Zach: revisit Brand Audit BRD milestones to ensure a clear end-to-end steel-thread workflow.
- Zach: add an explicit "right to win" / competitive-differentiation section to the Brand Audit BRD, including a quick competitive comparison vs. markup.ai.
- Zach: continue DSI/Upgrade alignment — push for a Konstantin-authored PRD, propose a joint requirements workshop (target: planning week), and keep Alex/Ben looped in on friction.
- Zach: pursue direct customer-discovery calls to validate the brand-review workflow before PRD stage (customer list already identified).
- Zach: explore recycling Gormley's Figma page-scraper prototype for a planning-week Figma→components prototype.

*(Not tracked for Zach — owned by others: Alex to tell Konstantin to align product scope with Zach/engineering; Alex to speak with Bethany about the central-review-infrastructure overlap.)*

## Links And Source References

- Raw transcript: [`sources/2026-07-15-alex-wood-brd-checkin-transcript.txt`](../../sources/2026-07-15-alex-wood-brd-checkin-transcript.txt)
- Related: [DSI - Upgrade Alignment — July 13 2026](2026-07-13-dsi-upgrade-alignment.md)
- Related: [Brand Guardian Opportunity Sizing & Figma Integration Check-in — July 13 2026](2026-07-13-james-brand-guardian-opportunity-sizing.md)
- Related: [Alex Wood / Zach — Brand BRD Prep — June 30 2026](2026-06-30-alex-wood-brand-brd-prep.md)
- Related: [Alex / Zach — Brand Audit & Context Platform BRD — June 30 2026](2026-06-30-alex-brand-audit-context-platform.md)
- Related: [Karl BRD 1-Pager Reviews — July 1 2026](2026-07-01-karl-brd-1-pager-reviews.md)
- Related: [Figma Widget Sync with Scott Rouse — July 6 2026](2026-07-06-figma-widget-scott-rouse.md)
