---
title: "DSI - Upgrade Alignment"
date: 2026-07-13
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Christian Bieneck, Zachary Yankiver, Mitch Goudy, Konstantin Shtondenko, Michael Pineiro]
customers: []
topics: [design-system-import, exo-upgrade, migration, coded-components, composite-components, product-scoping, scope-ownership]
status: processed
confidence: high
---

# DSI - Upgrade Alignment — 2026-07-13

## Executive Summary

Direct follow-up to the 2026-06-29 and 2026-07-07 DSI/ExO-Upgrade threads. Christian Bieneck (upgrade team) opened by laying out the upgrade team's current product conclusion: DSI and the ExO Upgrade/migration tool should **not** be tightly coupled at the product level, even though they share underlying engineering problems (both analyze a customer's codebase). Upgrade team's reasoning: DSI is best suited for **net-new** XO builds starting from a design system, while upgrade/migration starts from an **existing** codebase with a legacy content-type/CDA integration already in place — a fundamentally different analysis problem (data fetching → distribution → rendering, not just component cataloging). Konstantin reinforced this with pilot-upgrade evidence: DSI works well for small, generic design-system repos (~20-30 components, unrelated to Contentful) but breaks down on large existing front-ends like contentful.com (~400 components, unreviewable, confusingly named). Proposed heuristic: if DSI detects "existing project" signals (400+ components, non-generic naming), it should redirect the user to the upgrade tool rather than trying to absorb the whole codebase. Michael Pineiro (DSI engineering) pushed back partially, noting DSI has been evolving to handle hierarchical/parent-child component relationships and enforce dependency constraints when extracting coded components — which narrows some of the perceived gap — but Konstantin held that the product-level split should proceed regardless, since engineering-level collaboration (shared code-analysis techniques) can continue without a hard product dependency. Konstantin committed to writing a new PRD this week explicitly stating DSI is not a dependency for the upgrade tool, to be circulated to leadership. Zach flagged there's still real customer overlap (existing front-end + a real design system underneath) and pushed on template/composite reuse after an upgrade — unresolved, deferred to a future engineering-level sync. Christian proposed a "guest sprint" (~1 week, post-Berlin/Summit) to get engineers from both teams together to compare techniques without re-coupling roadmaps.

## Key Context

### Product-level rationale for decoupling
- Christian: migration's core insight is "we always need to start at code," not the content-type model — front-end code reveals data fetching, distribution, and rendering patterns that the content model alone can't show.
- DSI's natural fit: net-new XO builds where a customer imports a design system and assembles composite components with no existing content/data coupling.
- Upgrade's natural fit: existing codebases with a hard-coupled legacy content-type/CDA integration, where the real work is figuring out how existing data is used (static vs. dynamic, collections, routing) to model a good XO migration.
- Christian's tech-stack framing: three stages — **data fetching** → **distribution/assembly** → **rendering**. Upgrade team's first priority is getting data fetching right (replicate existing setup, optimize to fewer calls) without necessarily touching rendering; going deeper into atomic/rendering changes is a heavier, more "destructive" decision left to the customer.

### Konstantin's pilot-upgrade evidence (reinforces 2026-07-07 findings)
- DSI works fine for genuine off-the-shelf design systems (buttons, containers, flexboxes) never tightly coupled to Contentful — small, reviewable, recognizable by name.
- Breaks down on large real front-ends (e.g., contentful.com): ~400 components, long/confusing names, unreviewable at that scale.
- Proposed product heuristic: DSI could detect "this looks like an existing project, not a design system" (component count/naming signals) and proactively redirect the user to the upgrade tool instead of trying to absorb it.
- Explicit call-out: "it doesn't make sense to break DSI for the current use case to make it work for the migration use case" — the two are looking at different useful signals in the same codebase.

### Michael Pineiro's DSI engineering update (new since 07-07)
- DSI previously **flattened** components on import — it did not track or import components based on their relationship to other (coded) components.
- Past week's work: added hierarchical parent-child relationship tracking, so a component can now be extracted into Contentful as a coded component that correctly references its children (e.g., a "tab" component referencing "tab call-to-action," "accordion," etc.).
- New enforced constraint: a parent component's import requires all of its child components to also be imported, or the resulting experience is missing dependencies.
- Michael's position: this narrows the perceived gap, since DSI already recurses over full codebases (not just standard design-system files) and extracts components from them — some disconnect in shared understanding of DSI's actual current scope surfaced here.
- Konstantin's response: acknowledged DSI can do more technically, but held that the product-level scope split should still proceed — "we need to really be clear about scope ownership" going forward: if a capability is needed for importing from an **existing front-end**, it belongs to upgrade; if for a **classic/generic design-system repo**, it stays with DSI.

### Unresolved overlap case (Zach's line of questioning)
- Zach pressed on the middle case: a customer has an existing front-end + content model **and** a real underlying design system — is there a world where the two solutions get combined?
- Christian's answer: not yet — upgrade will focus on replicating/optimizing data fetching first; changing rendering to use design-system atomics is a separate, heavier decision requiring composite-component work upgrade hasn't tackled yet. Coupling can be revisited once upgrade reaches that composite-component stage, but "it might be too early to join... too early."
- Zach's follow-up scenario: after an upgrade produces components for one page (e.g., FAQ, landing page), can a customer reuse those components to build a new template/page without a separate DSI import? Konstantin: yes — once components exist in the environment post-upgrade, they can be reassembled into new templates. Christian caveated these may not be true "design system" (atomic) components — likely middle-layer components combining multiple design-system pieces — and the depth of atomicity should ultimately be the customer's choice, not a tooling decision.
- No firm resolution — flagged as a case both teams need to stay aware of; Zach noted the analysis work either team has done "is not going to be throwaway."

## Requirements

- None formally specified this session — product-scope requirements are being captured in Konstantin's forthcoming PRD (see Action Items).

## Decisions

- **Product-level decoupling confirmed**: DSI and the ExO Upgrade tool will be treated as separate product initiatives going forward. DSI is not a hard dependency for the upgrade/migration roadmap.
- **Engineering-level collaboration continues**: shared code-analysis techniques/patterns (CLI patterns, codebase-access approaches) are still worth comparing between teams, even though roadmaps/product scope are split.
- **Scope-ownership heuristic proposed** (Konstantin): capability needed for existing front-end import → belongs to upgrade team; capability needed for classic/generic design-system import → stays with DSI. Not yet formally documented.
- **Guest sprint proposed**: ~1 week engineering exchange (1-2 engineers from each side), timed after Berlin/Summit (week of Aug 3-7), to compare learnings — not to re-merge the tools, but to avoid duplicated engineering effort.

## Open Questions

- Should DSI proactively detect "existing project" signals and redirect users to the upgrade tool instead of attempting import? (Konstantin's proposed heuristic — not committed.)
- Does Michael's new hierarchical/coded-component-relationship work in DSI close enough of the gap that some upgrade-team needs could still be served by DSI? Surfaced but not resolved — Konstantin held to the product-split position regardless.
- How should the two tools handle the overlapping customer case (existing front-end + real underlying design system)? Deferred until upgrade's composite-component work matures.
- Can components created via the upgrade workflow be reused to build new templates without going through a separate DSI import? Directionally yes per Konstantin, but exact mechanics (atomic vs. middle-layer components, how deep to decompose) still undefined — left to customer choice.
- What does UX/documentation need to look like (with design: Josh, Aaron) so customers are steered to the right tool based on where they are in their EXO journey, and can transition from one to the other mid-process if needed?
- Exact timing/owners for the proposed engineering guest sprint — still to be worked out with Mitch, post-Berlin.

## Action Items

- [ ] **Zach**: Once Konstantin's new PRD (explicitly stating DSI is not a dependency) is circulated to leadership and outcome is confirmed, pull/update the related tasks in Asana so DSI is no longer called out as a dependency for the upgrade initiative.

## Links And Source References

- Raw transcript: [`sources/2026-07-13-dsi-upgrade-alignment-transcript.md`](../../sources/2026-07-13-dsi-upgrade-alignment-transcript.md)
- Direct predecessor — DSI for ExO Upgrade Follow-up (2026-07-07): [`summaries/meetings/2026-07-07-dsi-for-exo-upgrade.md`](./2026-07-07-dsi-for-exo-upgrade.md)
- Related — ExO Upgrade DSI Dependency (2026-06-29): [`summaries/meetings/2026-06-29-exo-upgrade-dsi-dependency.md`](./2026-06-29-exo-upgrade-dsi-dependency.md)
- Related — DSI Legal Review for M2 Scope (2026-06-29): [`summaries/meetings/2026-06-29-dsi-legal-review-m2.md`](./2026-06-29-dsi-legal-review-m2.md)
