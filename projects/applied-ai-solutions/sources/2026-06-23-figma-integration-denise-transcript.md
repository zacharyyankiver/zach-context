---
title: "Figma Integration Meeting with Denise Stokowski — Raw Transcript"
date: 2026-06-23
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Denise Stokowski"]
customers: []
topics: ["figma-integration", "brd", "design-system-import", "brand-audit", "connected-agents", "design-tokens"]
status: raw
confidence: low
---

# Figma Integration w/ Denise — Raw Transcript

Source file: `Meeting Notes Context/Operations/Figma Integraiton w Denise.txt`

Lightly formatted Zoom transcript. Crosstalk and filler preserved. See summary for distilled content.

---

13:35 — Denise needs to switch to phone in ~10 min to drive to appointment.

13:36 — Context: Denise reviewed FCMA PRD, Carl reviewed it. Discussed Scott's widget (goes the other way — Full Contact). Zach confirms similarity to Drive integration (pulling content FROM Figma). Zach mentions research he did for Drive integration called this out.

13:37 — Denise references Camila's research / deck. Offers to share the deck on Slack. Carl has seen the product collective presentation. Zach mentions his GitHub repo (Applied AI Solutions Opportunity Backlog) with Kanban-style sections for all opportunities, context skill that scrapes Glean + docs.

13:38 — Discussion of whether Glean pulled Denise's deck (sharing permissions may be an issue). Zach to feed deck into context skill once Denise shares on Slack.

13:40 — Denise shares deck via Slack. Discussion of whether Chorus data flows through (Denise went into Chorus to find Figma mentions, frequency by customer). Zach confirms system should pull from Chorus too.

13:41 — "Haven't fully put it to the test." Denise asks if anything is missing: sizing, justification. Zach: may need to step back and build out PRD, coordinate with engineering for RFC + sizing.

13:42 — Denise's PRD scope may be too large for one PRD, may need to be split. Denise getting used to BRD/PRD structure. Zach: Carl has ideas but it's still evolving. Zach mentions: strategic fit, competitor research, Michelle's Glean research agent context already captured.

13:43 — Denise: PRD first section may belong in BRD context (problem space). Can morph content for BRD. Question: does framing change in context of Salesforce / Marketing Cloud? Both agree: no, use cases still same. What might change: Figma partnership opportunity and GTM strategy.

13:45 — Denise added a bullet about Salesforce angle — "going hard against Adobe." Plans brief chat with Adam tomorrow. Zach: won't be able to pursue that yet but it's a big opportunity by the time this is built.

13:46 — "Taking over Scott's stuff" — set up internally so Contentful Marketing can use it (bypassed needing to publish on store, AI platform considerations). Dev team started playing with it. Session planned next week to check progress. Adam's feedback: UX can improve but should do in context of broader view.

13:47 — Zach: proof of concept that piles on. Internal contribution model — whoever executes can build on top instead of from scratch.

13:48 — Denise driving, switches to phone. Discussion of one-pager completeness: research looks good. Key question: what comes first?

13:49 — Zach: can be convinced either way; consider complexity, talk to technical partners. Leaning toward: get the widget over the finish line, then from an XO perspective: create the full flywheel — design system import → understand code components + Figma composite components/templates → create those composite components/templates in XO.

13:50 — Denise agrees. Core POC = mapping between Figma components and code components (key insight from Tammet [design partner]: what designer calls one component, developer would call two — translation gap). POC around mature vs. less mature customers. Screenshotting may be better for less mature (don't have big managed design system). Stephen Gormley built an agent: screenshot of website → infers composite components/templates. Zach: if screenshot can do that, plus context of underlying code → easily serve as POC.

13:52 — Could tweak Stephen's agent: read Figma files + component library + design tokens → list out composite components and templates. Denise: this is the critical technical POC everything else hinges on. Increasing levels of complexity.

13:53 — Competitor landscape: Contentstack has a Figma plugin (biggest competitor). Storyblock has something. Both seem more "checkbox" than truly useful. Zach: in context repo already.

13:53 — Additional BRD scope (later phase): "contextful work" — building context for agents on top of Contentful. Connected agents (Stephen Gormley's work) — agents talking to agents. Example: Figma import agent speaking to brand compliance/audit agent to verify what's being imported aligns with brand context.

13:54 — Denise: separately discussed with Carl — brand/design context (Figma is a source but not the full answer). Zach: has a brand audit BRD in progress (builds on Alex Wake's ~1-year-old proposal, now 10x more valuable with AI). Rationale: scaling marketing with AI requires automated brand compliance checkpoints since you can't scale headcount.

13:55 — Brand audit BRD: latest phase = interactive NLP prompt during Figma import to associate with brand guidelines, store as brand context, make XO the new source of truth.

13:56 — Denise: auditing/compliance category is more design-heavy than just brand. Key sub-category: accessibility (contrast ratios, compliance-governed checks, locale-specific requirements). Currently manual QA — great agent work. Zach: Alex Wake also writing compliance/regulatory claim audit BRD. "Everything needs to speak to each other."

13:58 — Zach to share repo with Denise (Contentful Labs). README has instructions for Claude Code / Codex setup. Denise confirmed she's in Contentful Labs org (set up during Tyler's session).

13:59 — Denise asks about design tokens for XO: specifically primitive vs. semantic design tokens, how XO handles them during import.

14:01 — Both agree to discuss design tokens further. Zach: will be the opportunity owner (per Ben), treating it like his own. Denise to set up time with Carl to propose the one-pager.
