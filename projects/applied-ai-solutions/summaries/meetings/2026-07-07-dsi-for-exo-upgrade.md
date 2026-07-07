---
title: "DSI for ExO Upgrade — Partial Upgrade & Coded Components Follow-up"
date: 2026-07-07
source_type: zoom_transcript
projects: [applied-ai-solutions]
people: [Zachary Yankiver, Tyler Collins, Mitch, James Andres, Konstantin Shtondenko, Mar Jaramillo]
customers: []
topics: [design-system-import, exo-upgrade, migration, coded-components, composite-components, partial-upgrade, cda-usage, preview]
status: processed
confidence: high
---

# DSI for ExO Upgrade — Partial Upgrade & Coded Components Follow-up

## Executive Summary

Direct follow-up to the 2026-06-29 ExO Upgrade DSI Dependency call. Konstantin Shtondenko (ExO upgrade team) reported results from pilot upgrades (Aubrey/demo team on Demo 2.0, PS folks on starter templates) run against the current DSI tool. Findings confirmed the atomic-components-only approach is unworkable at scale: pilots produced ~400 components with no way to review or trust them, and no visibility into whether the mapping was correct. Team consensus: DSI should stop treating atomic/composite EXO abstractions as the target for upgrade work and instead go straight to **coded components + coded templates**, scoped to a **partial upgrade** (e.g., one page or page type at a time) rather than the whole environment. James Andres (also on the upgrade team) reframed the ask further: their tool operates as an ephemeral EXO workspace (ideating on entities, not creating them), so they want DSI to act more as a **context/suggestion provider inside their agent** (skill-style, not CLI) rather than a tool that directly creates EXO entities. Tyler Collins confirmed a JSON output already exists post-pipeline (static + agentic analysis) that could serve this, including per-component source-file linkage, and floated adding a steering-prompt step so DSI can scan the whole codebase but narrow to a user-specified page/feature. No commitments made to rip out atomic-level support — net-new/from-scratch page building still needs it — but partial-upgrade steering and JSON-for-agent-context are agreed next investigation areas.

## Key Context

### Pilot upgrade results (validates 06-29 gap, adds detail)
- Aubrey (demo team, Demo 2.0) and PS folks (starter templates) ran real pilot upgrades using current DSI tooling — first non-synthetic validations.
- Problem observed: DSI produced ~400 components; users had no way to review that volume, especially for parts of the codebase they didn't personally write ("I know Demo 2.0, but I don't know all of it").
- DSI uses coded components as ground truth and does not create new coded components, so mapping output is "not completely correct, a bit confusing to look at."
- Confirmed: this works fine for small/synthetic codebases — the review/scale problem only appears once you're past a minuscule codebase.
- Root cause reframed from 06-29 call: DSI defaulted to atomic components because it's naturally suited to smaller, atomic-level analysis; reconstructing composites from atomics loses hoisted properties and JS interactivity (visually plausible composites can be functionally wrong).

### Direction: coded components/templates only, no composite abstraction layer
- Team conclusion: for **upgrade** specifically, skip EXO's composite-component abstraction layer entirely — stick to "coded components and coded template" basics.
- DSI currently doesn't recognize coded templates as an import target either — a related gap.
- Rationale: larger coded-component blocks map more directly to what already exists in the customer's front-end codebase, minimizing rewrite.

### Front-end code context that content model alone can't provide
- Confirmed 06-29's point with a concrete example: a "related pages" reference field could recursively resolve into the whole space if you don't know when to stop; the front-end code reveals that only name/link/image are actually rendered (not the full referenced entry).
- Routing, prop-passing, and which CDA fields are actually read live in code, not content model — reinforces need to analyze front-end repo, not just design system repo.

### Konstantin's own workaround attempt (using Codex directly, not DSI)
- Pointed Codex at the Contentful.com monorepo; DSI-equivalent step found ~400 components with no way to judge correctness.
- Manually scoped to "campaign pages": asked Codex to find the driving template, trace component usage and data flow, and list only components needed for that page set. Got a reasonable, grouped answer.
- Friction: DSI's component names don't match what Codex found by code inspection (e.g., Codex said "Hero component," DSI showed "Hero component," "Hero component wrapper," and "Hero section" as three separate candidates with no way to tell which is correct) — no visual preview to disambiguate, so it's blind trust in the AI/script.
- Same blind-trust pattern seen in pilot upgrades: users didn't review the mapping, just imported and later couldn't explain what they had.

### James Andres's reframing of the upgrade team's tool architecture
- Upgrade team's end users work inside an agent (Codex or Claude), not a terminal — a CLI is not the right interface; a skill would be.
- Upgrade team's own tool is pivoting toward **partial upgrade**: e.g., "migrate this particular page entry," then deterministically spidering out from the content-model side to bound scope.
- Their tool is an **ephemeral EXO workspace** — it lets users ideate/add/delete potential EXO entities without committing them. This is the key architectural mismatch with DSI today: DSI's model is to actually create things in the environment, but the upgrade team wants suggestions/context fed into their ephemeral layer, not committed EXO entities.
- Ask: DSI (or its JSON output) feeding a list of suggested coded components/data assemblies — or even more abstract context — into their agent, rather than DSI creating EXO entities directly.

### Tyler Collins's responses / existing capability
- Partial upgrade (lowest-effort path) already possible today by pointing the DSI CLI at a sub-folder of the codebase instead of the whole repo — it will still correctly find atomic or page-level components within that scope.
- For "I don't know my whole codebase" cases: proposed adding a **steering-prompt** LLM call — scan whole codebase, but let the user say "I'm upgrading my blog page," and the pipeline narrows to relevant components while still keeping the static-analyzer accuracy + agentic revision steps.
- **A JSON output already exists today**, produced after both static analysis and agentic analysis complete (one JSON per design system, plus a second if design tokens are also being processed). Confirmed this is not tied to the CLI — the JSON could be consumed independently for the "context into our agent" use case James described.
- Per-component source-code linkage exists internally (tracked in DSI's SQLite database throughout the pipeline) — file/snippet pointers are not necessarily in the JSON today but would be an easy addition if not already there.
- On James's CDA/prop-drilling idea (see below): AST-based analysis only detects type signatures indicating "this is a component" (atomic or page-level) — it does not inspect internals like whether a component makes CDA calls. That would require an additional agentic-analysis step, not an AST-level one, but is feasible (gather all components, then identify which ones make the actual CDA calls, with code linkage preserved).
- Raised an open concern: assumes some customer front-end rework is unavoidable regardless of tooling, because EXO experience-fetching is a one-shot wholesale API call, unlike granular CDA field-level fetches in typical existing front ends — questioned whether direct 1:1 API-call-site translation is realistic. James agreed this is a hypothesis, not a settled migration strategy — the near-term goal is lowering the bar/simplifying the problem, with follow-on agents (e.g., exo-agent) applying further improvements after initial incremental, safe migration.

### James Andres's CDA-usage framing
- Proposed DSI focus analysis on **CDA usage** as the most direct lens for "lift and shift" migration, since an EXO-rendered page is essentially a single wholesale API call (like GraphQL-as-a-service) — differs fundamentally from typical CDA field-by-field fetches.
- Wants DSI to identify which components are the ones actually making the CDA/API queries (vs. components just prop-drilling data received from elsewhere) — "ring-fencing" the real fetch boundary, to help decide what coded components should look like in EXO for a direct transpose scenario.
- Konstantin: codebases that already do content-model-to-component mapping in code are exactly where this kind of analysis pays off most.

### Konstantin's closing point: no preview step
- DSI/upgrade tooling today is entirely non-visual — no way to preview the components being proposed/imported before committing.
- Suggested adding a preview step before component import: import a batch of components onto a scratch/made-up experience page (even with placeholder content, no real entries needed) so users can visually sanity-check "yes, I could build a page from this" vs. "no, this is wrong" before trusting the AI's output.
- Zach recalled this was an original ask early in the project but the team couldn't render the components with what they had at the time (detail not recalled in the moment). Konstantin pushed back that placeholder-content rendering should still be possible and worth revisiting — framed as a genuine open opportunity, not a blocker report.

## Customer Signals

- Internal-tooling/dogfooding signal, not an external customer call — the "customer" here is Contentful's own upgrade tooling team (Konstantin, James) plus PS and the demo team (Aubrey), all acting as DSI's first real-world (non-synthetic) users.
- Contentful.com's own monorepo has ~400 components because it predates EXO composite-component support — Konstantin's read: this pattern (many one-off coded variations because Composer/EXO wasn't available) will likely recur across many existing customers migrating to EXO, reinforcing the case for a "recommend consolidation, don't just import everything" mode.

## Requirements

- Support **partial upgrade** scoping: let a user target a specific page/page-type/feature rather than the whole environment, and have DSI (or a steering-prompt-enhanced pipeline) deterministically bound the relevant component set — either via sub-folder CLI targeting (works today) or a full-codebase scan narrowed by a steering prompt (proposed).
- Prioritize coded components + coded templates as the upgrade-path import target; do not force composite/atomic EXO abstractions for migration use cases (net-new page building still needs atomic support — do not remove it).
- Make DSI's existing JSON output consumable as agent context (not just CLI-driven EXO creation) for teams like James's whose tools operate as an ephemeral EXO workspace and only want suggestions/context, not committed entities.
- Add or confirm per-component source-file/snippet pointers in the JSON output (data reportedly already tracked internally in DSI's SQLite store) so downstream agents can pull more code context.
- Investigate an agentic (not AST-level) analysis step to identify which components make actual CDA/API calls vs. which merely prop-drill data — in support of James's CDA-usage framing for lift-and-shift migration decisions.
- Investigate a pre-import preview step: stage proposed coded components onto a scratch experience page (placeholder content acceptable) so users can visually validate before committing to import.
- Consider exposing DSI as a **skill** rather than (or in addition to) a CLI, since upgrade-team end users work inside Codex/Claude agents, not terminals.

## Decisions

- DSI will **not** deprecate atomic-component support — it remains valid for net-new/from-scratch EXO page-building use cases (several design-partner customers are doing exactly this).
- For the **upgrade/migration** use case specifically, the working assumption going forward is: coded components + coded templates only, scoped via partial upgrade, with composite/atomic EXO abstraction layers out of scope for that path.
- James's team is independently evaluating whether to invest in a fully agentic, upgrade-specific skill that analyzes a codebase and produces upgrade-specific coded-component recommendations — not yet decided, treated as one option alongside adapting DSI's existing JSON output.

## Open Questions

- Should DSI add a steering-prompt step (full-codebase scan narrowed by user intent) as a first-class pipeline stage, and who owns that work?
- Does today's JSON output need modification (schema, file-path linkage, more abstract context summarization) to be genuinely useful as agent-context input for James's team's ephemeral-workspace tool? (Action: James's team to try the existing JSON output and report back.)
- Is a full agentic CDA-usage-detection step worth building now, or should it wait until the partial-upgrade/JSON-consumption paths are validated?
- Can DSI/EXO render placeholder-content previews of proposed coded components before import, and if not, what was the original blocker (Zach couldn't recall the detail on this call)?
- Will EXO's one-shot experience-fetch model realistically map 1:1 onto existing granular CDA call sites, or does lift-and-shift migration inherently require nontrivial customer-side rework regardless of tooling quality?

## Action Items

- [ ] **Zach**: Follow up on why component preview/rendering wasn't achievable earlier in the project — revisit whether placeholder-content preview is now feasible.
- [ ] **Zach / Tyler**: Track whether James's team tries the existing DSI JSON output for agent-context use, and follow up on any needed schema additions (e.g., source-file linkage).
- [ ] **Tyler**: Scope adding a steering-prompt step to the DSI pipeline for partial/targeted upgrades (whole-codebase scan narrowed by user-specified page/feature).
- [ ] **Tyler**: Confirm/expose per-component source-file linkage in the JSON output (already tracked internally; likely a small addition if not already present).
- [ ] **James's team** *(not Zach-owned)*: Try the existing DSI JSON output against their ephemeral-workspace use case and report back on fit/gaps.
- [ ] **James's team** *(not Zach-owned)*: Decide whether to invest in a separate, fully agentic upgrade-specific analysis skill vs. adapting DSI's existing output.

## Links And Source References

- Raw transcript: [`sources/2026-07-07-dsi-for-exo-upgrade-transcript.txt`](../../sources/2026-07-07-dsi-for-exo-upgrade-transcript.txt)
- Direct predecessor — ExO Upgrade DSI Dependency (2026-06-29): [`summaries/meetings/2026-06-29-exo-upgrade-dsi-dependency.md`](./2026-06-29-exo-upgrade-dsi-dependency.md)
- Related — DSI Legal Review for M2 Scope (2026-06-29): [`summaries/meetings/2026-06-29-dsi-legal-review-m2.md`](./2026-06-29-dsi-legal-review-m2.md)
- Related — Zach / Stephen 1:1 on DSI agent architecture (2026-06-17): [`summaries/meetings/2026-06-17-zach-stephen-1-1.md`](./2026-06-17-zach-stephen-1-1.md)
