# Applied AI Solutions

## Current Context

- Vercel partnership work is a relevant Applied AI Solutions input because it connects Experience Orchestration/XO, Marketplace, preview workflows, v0 marketplace exposure, and partner-led solution packaging.

## Key Sources

- [Vercel Integration](summaries/meetings/2026-06-16-vercel-integration.md) - XO preview parity, Vercel launch-partner support, Vercel Marketplace procurement, caching, and Flex Commit pricing context.

## Decisions

- No final product or commercial decisions captured yet.
- Vercel sandbox support and later launch-partner/comms review appear feasible based on the 2026-06-16 Vercel Integration conversation.

## Requirements

- Preserve or extend Vercel preview support for Experience Orchestration/XO.
- Provide an isolated Vercel sandbox for XO preview testing.
- Evaluate Vercel Marketplace procurement requirements, including public pricing, account linking, and commercial/legal constraints.
- Explore caching metadata and invalidation patterns for XO payloads on Vercel/Next.js.

## Open Questions

- What implementation work is needed for Vercel preview parity in XO?
- Can Contentful support a Vercel Marketplace sell-through motion under current pricing, legal, and billing constraints?
- What cacheability metadata should XO expose for Vercel and Next.js integrations?

## Caroline Lambie Intro 1:1 - 2026-06-02

- [Caroline Lambie Intro 1:1](summaries/meetings/2026-06-02-caroline-lambie-intro.md) - Enterprise CS Senior Manager intro; opportunity-intake skill walkthrough, Figma Integration and Brand Audit discovery, ExO GA (Nov 1) status check, and Salesforce acquisition uncertainty/CSM sentiment. Caroline offered to help widen CSM discovery access, especially in EMEA.

## Stage/Merge And Assets Context - 2026-06-16

- [Stage/Merge and Assets Strategy](summaries/meetings/2026-06-16-stage-merge-assets.md) - XO staging primitives, design system import change safety, release-based staging, publishing confidence, new assets/DAM strategy, and brand audit / AI context overlap.

## DPP CTFL Phase 2 Technical Kickoff - 2026-06-16

- [DPP CTFL Phase 2 Technical Kickoff](summaries/meetings/2026-06-16-dpp-ctfl-phase-2.md) - XO design partner Phase 2 onboarding, CTFL technical deep dive, design system import, component/content modeling, preview setup, and use-case alignment.

## CDF / Senior PM Growth Conversation - 2026-06-15

- [CDF / Senior PM Growth Conversation](summaries/meetings/2026-06-15-cdf-career-development.md) - career development feedback, senior PM promotion case evidence, AI tooling impact, product-detail growth guidance, and GitHub-based context repository validation.

## CSM Intro With Josh Walker - 2026-06-16

- [CSM Intro With Josh Walker](summaries/meetings/2026-06-16-csm-intro-josh.md) - SimpliSafe discovery, Drive/CSV/OneDrive import signals, ExO design partner alignment, design system import testing, custom app research, and Brand Audit customer discovery paths.

## Canva Google Docs Importer Testing - 2026-06-17

- [Canva Google Docs Importer Testing](summaries/customers/2026-06-17-canva-google-docs-importer-testing.md) - Canva Help Centre authoring workflow, Google Docs importer performance failures, Drive reconnect errors, template validation, parsed testing deck findings, and customer request to classify findings as bugs, known limitations, or template-changeable issues.

## Zach / Stephen 1:1 - 2026-06-17

- [Zach / Stephen 1:1](summaries/meetings/2026-06-17-zach-stephen-1-1.md) - Design System Import agent architecture, Agents API observability/evals, Figma composite inference, Google Docs importer feedback, and connected-agent dependency framing.

## Contentful as Front-End ERP: External Content & Reference Strategy - 2026-06-18

- [Contentful as Front-End ERP: External Content & Reference Strategy](summaries/meetings/2026-06-18-contentful-front-end-erp-external-content-reference-strategy.md) - external references as a platform capability, Contentful as system of reference rather than mandatory system of record, DAM/PIM/knowledge-base representation, usage tracking, brand/governance context, claims, and AI orchestration requirements.
## Every Customer Corrects Our AI - 2026-06-18

- [Every Customer Corrects Our AI. The Product Learns Nothing.](summaries/2026-06-18-every-customer-corrects-our-ai.md) - DSI customer correction signal, Agents API continuous learning pipeline, eval asset generation, failure analysis, and prompt optimization release gates.

## Figma Integration Sync with Denise Stokowski - 2026-06-23

- [Figma Integration Sync with Denise Stokowski](summaries/meetings/2026-06-23-figma-integration-denise.md) - BRD phasing strategy, component mapping POC (designer vs. developer translation gap), Scott's widget as internal testbed, design tokens (primitive vs. semantic) open question, brand audit / connected agents integration, Salesforce/Adobe competitive angle, and Contentstack/Storyblock competitor landscape.

## Ben 1:1 - 2026-06-23

- [Ben 1:1 — June 23 2026](summaries/meetings/2026-06-23-ben-1-1.md) - Canva Drive importer bad report card (getting their content model to diagnose), Figma Integration ownership confirmed (Denise leads BRD/prioritization, Zach owns RFC + execution), two independent pipeline proposals needed (Drive Phase 2 quality + CSV Import), connected agents deprioritized vs. evals and memory, Agent Platform team capacity crunch (5 engineers split across platform + experience gen, contribution model path), EXO design properties documentation new ask (Sarah Francisco + Hannah), Brand Audit BRD rewrite with Prashant, and Suki onboarding as experience gen PM.

## DSI Legal Review for M2 Scope - 2026-06-29

- [DSI Legal Review for M2 Scope](summaries/meetings/2026-06-29-dsi-legal-review-m2.md) - Legal review of five DSI M2 data-handling scopes with Colin Hinds and Matthew Fischer: LLM usage of customer source code (✅ service provision), 1-hr TTL short-term storage (✅), hashed long-term storage (⚠️ pseudonymization risk — needs algorithm review), agent output retention (✅ if customer-visible), CLI telemetry (✅ service data), per-customer prompt refinement (✅ AI ToS carve-out), PRAQ required for M2.

## ExO Upgrade DSI Dependency - 2026-06-29

- [ExO Upgrade DSI Dependency](summaries/meetings/2026-06-29-exo-upgrade-dsi-dependency.md) - Critical gap: DSI produces atomic design system components, but ExO upgrade/migration needs template-level coded components (hero banners, page templates, JS-driven layouts). Atomic-only approach is near-blocking for migration use cases. Proposed fix: extend DSI pipeline to accept both design system repo path + front-end repo path for top-down composite inference. Even local CLI-only version would unblock. Zach to add to opportunity pipeline, loop in Tyler Collins and Mitch.

## Alex / Zach 1:1 - 2026-06-30

- [Alex / Zach 1:1 — June 30 2026](summaries/meetings/2026-06-30-alex-1-1.md) - DSI beta readiness confirmed (current state shippable; M2 = Agents API migration + GitHub App + token binding); legal gave green light on M2 data-handling scope; Carl meeting on July 1 for Figma integration + brand audit scope prioritization; Denise's PRD was narrower (bidirectionality-focused); Zach's one-pager broader (full integration value + brand context capture); Alex surfaced two EXO false premises (component granularity is customer's call; assembly often starts in Figma, not Contentful).

## Alex Wood / Zach — Brand BRD Prep - 2026-06-30

- [Alex Wood / Zach — Brand BRD Prep](summaries/meetings/2026-06-30-alex-wood-brand-brd-prep.md) - Pre-Carl meeting brand BRD alignment: brand compliance = publishing review layer (not change propagation); right-to-win via production workflow position + existing content + integrations; "review by exception" with continuous learning as long-term value prop; Ditto competitor; Figma MCP prototyping guidance; Salesforce integration on hold pending regulatory approval.

## Sukanija DM — Brand Audit Style Guide Expertise - 2026-06-29

- [Sukanija DM — Brand Audit Style Guides](summaries/meetings/2026-06-29-sukanija-brand-audit-style-guides.md) - Sukanija Thillainadarasan offered style guide expertise from Phrase; "proposed improvements" UX (not just flagging) was highest-value user ask; style guides are highly varied in format (GDoc, Notion, PDF, Word, CSV); style guide doc = context layer candidate; Zach to loop her in once Karl greenlights the BRD.

## Alex / Zach — Brand Audit & Context Platform BRD - 2026-06-30

- [Alex / Zach — Brand Audit & Context Platform BRD](summaries/meetings/2026-06-30-alex-brand-audit-context-platform.md) - Context Platform BRD mapping: DSI context is already covered by Contentful entities (no duplicate store needed); Figma integration is the right hook for brand guideline + campaign-specific brand context; Google Docs campaign briefs contain high-value untapped context (KPIs, messaging, keywords, customer journey); touchpoint idea to prompt brand-rule capture at template-import time (XO agent layer).

## Karl BRD 1-Pager Reviews - 2026-07-01

- [Karl BRD 1-Pager Reviews](summaries/meetings/2026-07-01-karl-brd-1-pager-reviews.md) - Karl greenlit narrowing the Brand Voice BRD to tone-of-voice-only (pending viability confirmation) and confirmed Figma integration as P0/must-have ("our triad" with Drive + GitHub). Also: Karl's reusable brand context model (artifact + content relationship + compliance assessment) shared with the regulatory/compliance BRD; Figma↔Code↔Contentful mapping "triangle"; templates-first sequencing for Figma workflows; documentation-first ask before further Figma build/spec work.

## Figma Widget Sync with Scott Rouse - 2026-07-01

- [Figma Widget Sync with Scott Rouse](summaries/meetings/2026-07-01-figma-widget-scott-rouse.md) - Scott is close to feature-complete on the Figma widget (internal testbed from the 2026-06-23 Denise sync) but hit a hard blocker: can't store content-type binding info anywhere per third-party data policy (space ID pending, user ID no-go, entry IDs likely fine). Fallback plan: store as a JSON asset in the customer's space with a "Do Not Delete" convention. Also discussed: replacing Scott's personal OAuth app with the extensibility team's OAuth capability (Klaviyo/Google Drive pattern), iframe allow-list limitation, and Marketplace listing plan (link-out to companion webpage now, install button later). Zach to set up a follow-up call with Mitch and Jared.

## ExO Internal Onboarding Program - 2026-07-02

- [ExO Internal Onboarding Program](summaries/meetings/2026-07-02-exo-internal-onboarding-program.md) - Jonathan Stoye's plan for a weekly, opt-in, 20-minute Friday "quest" program to dogfood ExO/XO internally, guided by persona/storyline framing; sequencing locked in (MCP-driven space setup → design system re-import → composer components → templates → fragments → experiences → personalization); design tokens deferred for v1; Nico owns Session 1 (MCP setup), Zach owns Session 2 (design system re-import) plus content-model/prompt work for Session 1.

## Figma Widget Sync with Scott Rouse - 2026-07-06

- [Figma Widget Sync with Scott Rouse — July 6 2026](summaries/meetings/2026-07-06-figma-widget-scott-rouse.md) - Scott resolved the 2026-07-01 storage blocker by storing binding metadata in Figma's native "variables" feature (covered under Contentful's third-party policy, travels with published libraries) instead of a database. New ask: OAuth/security review of the iframe login workaround, with Jared proposing Bob. TJ Maxx signed after seeing the widget; Amazon and CVS have also asked, raising scale questions sooner than expected. Zach to find OAuth review support and bubble up resourcing with Jared.

## James O'Brien / Zach — Brand Guardian Opportunity Sizing & Figma Integration Check-in - 2026-07-13

- [Brand Guardian Opportunity Sizing & Figma Integration Check-in](summaries/meetings/2026-07-13-james-brand-guardian-opportunity-sizing.md) - Prep for 2026-07-14 Carl BRD review: TAM/SAM/SOM sizing approach (enterprise cut → regulated-industry cut → 47-signal SOM), pushback on leading with regulated industries (favor personalization/multi-channel/AI-Actions-usage segments instead), monetization options (usage-based, expansion add-on, or no direct monetization), strategic-impact vs. near-term-bookings classification (new-persona/brand-manager angle), AI-Actions-adoption-blocker reframing, and first use of an Ask-Me-Anything opportunity-context skill. Secondary: Figma Integration check-in on component-mapping/Design-System-Import diffing approach and Denise's 3-week PTO overlap risk.

## DSI for ExO Upgrade — Partial Upgrade & Coded Components Follow-up - 2026-07-07

- [DSI for ExO Upgrade Follow-up](summaries/meetings/2026-07-07-dsi-for-exo-upgrade.md) - Direct follow-up to the 06-29 ExO Upgrade DSI Dependency call. Pilot upgrades (Aubrey/Demo 2.0, PS/starter templates) confirmed atomic-only DSI output is unreviewable at scale (~400 components, no way to verify correctness, no preview). Team direction: for upgrade specifically, skip EXO's composite/atomic abstraction layer and go straight to coded components + coded templates, scoped via partial upgrade (one page/feature at a time) rather than whole-environment. James's team reframed the ask: their tool is an ephemeral EXO workspace (ideates, doesn't commit entities), so they want DSI's existing JSON output as agent context/suggestions rather than DSI creating EXO entities directly. Tyler confirmed sub-folder CLI targeting already supports partial upgrade and floated a steering-prompt step for full-codebase-scan-plus-narrowing. Open threads: CDA-usage detection (James's ring-fencing idea for lift-and-shift), pre-import visual preview (Konstantin's ask), and whether EXO's one-shot experience fetch can realistically map 1:1 onto existing CDA call sites.

## DSI - Upgrade Alignment - 2026-07-13

- [DSI - Upgrade Alignment](summaries/meetings/2026-07-13-dsi-upgrade-alignment.md) - Product-level decoupling of DSI from the ExO Upgrade/migration tool confirmed with Christian Bieneck and Konstantin Shtondenko: DSI fits net-new XO builds from a design system, upgrade fits existing codebases with a legacy content-type/CDA integration (data fetching → distribution → rendering). Pilot-upgrade evidence reinforces DSI breaking down at scale (~400 components on contentful.com-sized front-ends). Michael Pineiro's new DSI work (hierarchical parent-child component relationships, coded-component extraction) partially narrows the gap but doesn't change the product-split decision. Konstantin to draft a new PRD this week stating DSI is not a dependency; engineering-level collaboration (shared code-analysis techniques) continues via a proposed post-Berlin guest sprint. Unresolved: the overlapping customer case (existing front-end + real design system) and template/composite reuse after an upgrade.

## Alex Wood / Zach — BRD Check-in (DSI/Upgrade Alignment + Figma & Brand Audit) - 2026-07-15

- [Alex Wood / Zach — BRD Check-in](summaries/meetings/2026-07-15-alex-wood-brd-checkin.md) - Two-part check-in: (1) DSI/Upgrade friction follow-up — Alex to push Konstantin to align product scope with Zach before engineers lock a technical solution, PRD + joint workshop proposed (mirror-board mapping requirements to DSI M1/M2 scope), unified CLI/UX confirmed (no separate Upgrade tool), ~75% of Upgrade's needs already covered by DSI pending ~1 sprint of contribution-readiness work; (2) Figma & Brand Audit BRD review — developer-facing CLI/MCP component registration flagged as PRD-level, Figma widget/EXO binding divergence left as open question, and Alex's core ask for Brand Audit: an explicit "right to win" section (continuous learning, extensibility, brand-profile/schema modeling by region/channel) vs. markup.ai, persona model (governance owner, creator, adopting-governance/buyer), and alignment with Bethany's central review/routing infrastructure.

## Design Tokens for ExO Agent - 2026-07-17

- [Design Tokens for ExO Agent](summaries/meetings/2026-07-17-design-tokens-exo-agent.md) - Stephen Gormley/Elliot Massen (ExO agent team) flagged that the ExO agent needs actual (resolved) design token values to set design properties, but DSI only imports tokens as opaque identifiers/pointers. Zach confirmed the Design Token API is currently one-way (pull into Contentful only, no live resolver) and explained the intentional decision not to store resolved values (avoids owning consistency/sync burden vs. the customer's codebase). Resolving actual values is a further-out DSI roadmap step, after Beta's GitHub integration + auto-assignment of tokens to components; not in scope for Beta or M2. Stephen to loop in Tyler Collins and Michael Pineiro (guest sprint in Berlin, week of 2026-07-20) as a next step; Zach to check Michael's exact Berlin dates.

## Figma Integration Final BRD Review - 2026-07-20

- [Figma Integration Final BRD Review](summaries/meetings/2026-07-20-figma-integration-final-brd-review.md) - Karl confirmed the #1 Figma integration priority: recognize + import a Figma template/page layout, map it against the known code-derived design system, and recreate it as a guardrailed XO page. New opinionated tooling rule (design system in code+Figma → design system import; Figma-only → Figma import) to be added to the BRD. Open gap: no defined path yet for Figma-only design systems to reach code. Content import from Figma stays a deprioritized future milestone; template+real-content preview (paired with Scott Rouse's widget) flagged as valuable. Figma-as-competitor question addressed: still a design-of-record partner, not a publishing competitor, for now.

## CDF / Career Development — Engineering Pushback, BRD Retro, Senior PM Case - 2026-07-20

- [CDF / Career Development](summaries/meetings/2026-07-20-cdf-career-development.md) - Retro on why the "queue a job/check status" Google Docs approach got dropped (needed app storage, team focus on Drive-integration core workflow); Ben's coaching on "calling bullshit on engineering" via informal outside-engineer second opinions rather than AI (too sycophantic); BRD retro — scaffolding skill cut AI slop, Alex Wood's "steel thread" persona→problem→solution→milestone restructuring idea now being applied to Bethany's BRD (plus a missing-MCP callout); App Building Agent officially cut from roadmap (App Enhancement Agent stays); proposed RACI-style single-reviewer-per-BRD model to replace the informal multi-name assignment that didn't work this cycle; senior PM case status (still an outline) and promotion-cycle freeze during the Salesforce acquisition — Ben would promote Zach today if it were solely his call, pending Alex/Karl buy-in and cycle timing (assumed Sept close vs. Contentful's normal June cycle).

## CDF Sync: Zachary / Ben - 2026-08-17

- [CDF Sync: Zachary / Ben](summaries/meetings/2026-08-17-cdf-sync-zach-ben.md) - Senior PM case restart using V2MOM framing; Ben's dual-purpose reframe of CDF syncs (bureaucracy prep + genuine career check-in); Zach's IC-vs-people-management crossroads; Karl's advice to Ben (don't lose core PM/IC capacity, Mike as cautionary example); org-structure speculation if Ben→Director and Alex→VP; core "optics vs. substance" coaching thread using the Prod Dev Planning Week demo (Zach "landed the plane," Niko didn't) as the example; Ben's optics-aptitude read of the team; Salesforce-scale reality check on hours worked vs. impact.

## AI PM Team Meeting (Applied AI + Platform) - 2026-08-19

- [AI PM Team Meeting (Applied AI + Platform)](summaries/meetings/2026-08-19-ai-pm-team-meeting-applied-ai-platform.md) - First "AIPM Supergroup" meeting combining Applied AI/Discovery PMs and the Agent Platform team. Alex Wood's AI strategy framing (acceleration not automation; build slow human-in-loop agents to earn trust for fast agentic ones); Stephen Gormley's Miro map of platform needs (knowledge to perform effectively, brand-application sub-agent, reviews as operational backbone, agents-talking-to-agents gap, extensible vs. external distinction); explicit rejection of building a full agent-orchestration platform ("Agentforce exists for that"); proposal to stand up a recurring "AI Guild" as the ongoing platform-needs-menu mechanism.

## URGENT: DSI Prioritization Discussion - 2026-08-19

- [URGENT: DSI Prioritization Discussion](summaries/meetings/2026-08-19-dsi-prioritization-discussion.md) - Karthik/Karl direction confirmed that customer AI-ToS hesitancy should not block AI feature development, unblocking resumed Agents API work; Ben's post-Salesforce strategy shift (net-new customer acquisition onto XO now outweighs existing-customer migration) reprioritizes DSI/Agents API over Upgrade-alignment work; firm decision that DSI is the single supported path for importing components into XO (Upgrade's divergent approach folded back in, not maintained separately); environment-based change management confirmed through M2 (Nov 1); content-model-refactor assistance identified as a legitimate but out-of-scope-for-this-group Upgrade-adjacent capability.

## Figma Integration Check-in: Zachary / Denise - 2026-08-20

- [Figma Integration Check-in: Zachary / Denise](summaries/meetings/2026-08-20-figma-integration-check-in-denise.md) - Working session on Scott Rouse's flagged component-model gaps between Figma and XO; reframed as "what happens between Figma and code" rather than "Figma vs. XO"; confirmed Design System Import is a hard prerequisite for the Figma integration (not a replacement); sorted Scott's concerns into code-reconciliation non-issues vs. a real theming/token-grouping gap; Figma auto-layout/frames flagged as needing further research; Zach to push the Figma Integration RFC at the next pipeline-manager meeting; noted Figma-as-competitor caution post-Salesforce-acquisition.

## Clorox / Electro UDS Discovery Call — Design System Import & Experience Orchestration - 2026-08-28

- [Clorox / Electro UDS Discovery Call](summaries/customers/2026-08-28-clorox-uds-discussion.md) - Customer discovery/demo call with Clorox's internal agency Electro (James de Jesus, Ross Goodman, Matthew Madrone) on integrating their in-progress Universal Design System with Design System Import and Experience Orchestration; walked through DSI's AST-parsing + agentic prop-classification pipeline producing a Component Descriptor Format; confirmed re-importable, any-granularity component imports and the UI Libraries feature (Tyler's on-call self-correction from "Collections") for sharing an imported design system across ~12-13+ space environments; Michael Pineiro recommended importing only facade/renderable components rather than every implementation sub-component; personalization/experimentation confirmed server-side at the ExO API layer; biggest open concern is retrofitting existing page-by-page content models into ExO structure with no established playbook — Contentful to loop in the ExO Upgrade program lead ("Constantine") and Professional Services, and invite Clorox to the upcoming ExO beta.

## DSI DPP Feedback Re-Alignment and Planning - 2026-08-31

- [DSI DPP Feedback Re-Alignment and Planning](summaries/meetings/2026-08-31-dsi-dpp-feedback-realignment-planning.md) - Team sync aligning M2 DSI roadmap priorities against ~10-customer DPP feedback + Berlin partner event learnings; Zach's five-priority list affirmed (monorepo/monolith CLI support > design token grouping > design token metadata > GitHub integration > Agents API import) with design tokens set as the immediate cut line; key terminology fix distinguishing true monorepos (already handled) from monoliths (real gap, application code commingled with components); Zach tasked with sourcing real monolith examples from DPP customers and the upgrade team; re-import/caching source-of-truth bug flagged (local SQLite cache vs. platform state) along with a near-term ask to unlock repeat use of the UI-based JSON import flow.

## Zachary / Calvin — ExO / DSI Troubleshooting - 2026-08-31

- [Zachary / Calvin — ExO / DSI Troubleshooting](summaries/customers/2026-08-31-zach-calvin-exo-dsi-troubleshooting.md) - 1:1 working session with DPP customer contact Calvin Kodian clarifying the DSI-vs-Upgrade tool distinction (Calvin had assumed Upgrade was simply a better DSI after DSI partially failed on his first attempt) and live-troubleshooting a confusing author/person reference binding in an ExO template — resolved by modeling the relationship as a one-to-many reference collection content property; surfaced a DSI import-fidelity gap (required/rich-text field imported as optional/string mismatch) and a documentation-discoverability gap (no single indexed source for DPP docs, Calvin outside the EMEA/America enablement cadence); Zach granted Calvin access to his personal ExO environment and owes a DPP documentation round-up.

## Contentful + Hallmark — ExO Demo - 2026-09-01

- [Contentful + Hallmark — ExO Demo](summaries/meetings/2026-09-01-hallmark-exo-demo.md) - Enterprise ExO demo for prospect Hallmark run by Ethan Winger and Emily McCammon; Hallmark reacted positively vs. their current Salesforce Page Designer tool but repeatedly probed the boundary between non-technical config (manual token/hex overrides where the value already exists on the front end) and dev-required work (new component styling, un-tokenized spacing); core theme was Hallmark's "in-between" use case — ~75-80% of initiatives fit existing components + config, ~20% are fully custom, but a meaningful middle slice (a Figma-level UI tweak that's not quite a new component) has no good path today without a full dev cycle. Hallmark is not currently on Contentful, leaning single-space/multi-channel (Crayola flagged as a future multi-space candidate), and requested sandbox access pending a scoping session.

## Weekly Figma Check-in - 2026-09-02

- [Weekly Figma Check-in](summaries/meetings/2026-09-02-weekly-figma-check-in.md) - Resourcing for the Figma-to-XO integration remains weeks out (best case ~25% of one engineer, gated by M2 matrix planning). Scott Rouse argued XO's component model has no native "state" concept (unlike Figma variants), causing a design-property explosion when translating Figma components; his standalone prototype adds a lightweight statefulness mechanism that eliminates most of this complexity. Denise Stokowski offered independent validation (an unnamed workshop partner converged on the same workaround unprompted). Zach reframed the ask into a scoped MVP: a "component states/groups" primitive that bundles components + tokens into a named state (e.g., seasonal states) applicable wholesale to a template, ahead of M2.

## Upgrade Updates + DSI - 2026-09-08

- [Upgrade Updates + DSI](summaries/meetings/2026-09-08-upgrade-updates-dsi-konstantin.md) - Konstantin/Zach 1:1: ExO Upgrade's ETL restructured into two steps (bring in components via DSI, then create composites/templates), introducing a reconciliation need, in response to Ben's pushback; new ExO general visual modeler previewed (schema/composite drill-down, Storybook-iframe embed heuristic via component description field), feature-flagged and tied to M1 entitlement, expected to ship imminently. Zach asked to be notified when it ships so he can demo it to his team.

## First Iteration Figma Integration - 2026-09-09

- [First Iteration Figma Integration](summaries/meetings/2026-09-09-first-iteration-figma-integration.md) - Zach/Andrew/Denise alignment call ahead of a Scott Rouse conversation, covering two initiatives: Figma-variants-driven Design Groups (vs. solving via DSI alone) and responsive/breakpoint behavior for composed components. Andrew's architectural analysis: composed components have no concept of state/variant (a fundamental gap), so full responsive/variant behavior likely requires Figma-driven code generation via automated PRs rather than pure ExO composition. Disambiguated "state" (interaction, out of scope) vs. "style variant" (meaning-changing, in scope) terminology tied to Scott Rouse's usage. Decision to pursue hands-on discovery with Luca (Contentful's own marketing/web dev) rather than reason abstractly.

## Weekly Figma Check-in - 2026-09-09

- [Weekly Figma Check-in](summaries/meetings/2026-09-09-weekly-figma-checkin.md) - Andrew announced Scott Rouse is stepping back from active Figma-integration development to a supporting/enablement role ("a massive 180" per Zach). Andrew walked through his in-progress mockup (component sync/mapping, content bindings); "design properties" renamed to "component mapping" per Zach's flag; content binding de-scoped/deferred from near-term demos. Core value-unlock debate: generating new composite/coded components directly from Figma-defined designs, contingent on coded components/tokens already existing in Contentful via DSI. Luca identified as key discovery partner; Zach asked to be included in that session, targeted ahead of the in-person Denver partner onsite.

## Design Groups Discovery - 2026-09-11

- [Design Groups Discovery](summaries/meetings/2026-09-11-design-groups-discovery.md) - Erin Sandoval demoed an early Design Groups prototype (named, reusable token-to-prop assignments that cascade upward through nested composed components: button → card → three-card section). Gil Weil (new Squad 4 PM) and Denise Stokowski validated the concept as reducing clicks and answering a recurring designer question. M2 scope confirmed as component/composed-component level only, excluding page/theme-level theming. Berlin workshop partners specifically requested "design grouping"; plan to record a demo video for DPP partners.

## DSI Power Hour — Design Groups - 2026-09-11

- [DSI Power Hour — Design Groups](summaries/meetings/2026-09-11-dsi-power-hour-design-groups.md) - Broader DSI team alignment on Design Groups scope ahead of M2 (November). M2 scope reconfirmed (component/composed-component level, no theming). Debated a dedicated management view (Option B) vs. component-tied groups already built (Option A); decided to prototype both for side-by-side comparison ahead of a partner video demo and the Sept 22 in-person DPP session. Andrew's theory that a coded component's existing "variant" property could auto-generate a design group scoped as a stretch goal, not core M2 work. Zach to write a one-pager covering Option A, Option B, and the stretch goal.

## Design Groups Brainstorm with Erin - 2026-09-11

- [Design Groups Brainstorm with Erin](summaries/meetings/2026-09-11-design-groups-brainstorm-erin.md) - 1:1 working session (separate from the Discovery/Power Hour meetings same day) hashing out edge cases for the requirements doc: multiple simultaneous design groups per component (e.g., color group + size group) and a fixed-value-prop conflict-resolution rule; whether every group needs a strict one-to-one token prop; whether component state (hover/disabled) needs modeling at all or is fully owned by app code (open question, Zach to investigate); the "design group setup vs. theme application" conceptual distinction (echoes Andrew's recurring point); proposal to show group/variant names instead of raw token values in prop dropdowns; and Erin's "group variants" idea (nested named combinations like primary-small/primary-large under one parent group), which Zach agreed was the right direction. No final decisions — revisit next week.

## GDocs App Walkthrough (Zach & Alex Wake) - 2026-09-14

- [GDocs App Walkthrough (Zach & Alex Wake)](summaries/meetings/2026-09-14-gdocs-app-walkthrough-alex-wake.md) - Live tour of the Google Drive import app for Alex Wake ahead of his platform-wide learning-memory doc; import-flow walkthrough (Contentful blog entry + Pinterest help-center doc), review-stage UX gaps (view-only indicator, hover-mapping, timeout/stall on long docs, field-type-inference bug on cm/inches string fields), field-remapping-as-a-learning-signal discussion with an open legal question on storing raw doc content vs. metadata only, and a broader Content Ops agent/MCP delivery-path idea (blocked on Google OAuth + Contentful write access) reinforcing "review as a platform primitive."

## Design Groups/Sets for ExO - 2026-09-16

- [Design Groups/Sets for ExO](summaries/meetings/2026-09-16-design-sets-exo-discussion.md) - Cross-team level-set on Design Sets (DPP-driven token-to-prop assignment problem); confirmed not already solved elsewhere, dropped "Option B" (cross-component/brand-level sets) in favor of component-level-only scope; naming collision flagged between "design set" and "binding set"; theming explicitly deferred (template-per-theme workaround floated); prototype walkthrough; no prioritization decision made — Zach to sync with Sarah Ann Stratford on relative priority vs. Jonathan's higher-priority "inspector mode" ask.

## Weekly Figma Check-in - 2026-09-16

- [Weekly Figma Check-in](summaries/meetings/2026-09-16-weekly-figma-checkin.md) - Denise validated design sets at the composed-component level (hero/card token sets swapping together per brand) over atomic-button-level framing; Zach punted the Figma-to-design-sets technical matching approach to engineering; Design Sets confirmed as the higher XO priority vs. Figma Integration, but Andrew will still prep lightweight wireframes/flows (not a full prototype) for next Tuesday's Denver DPP onsite; Zach to pick up the Design Sets prototype so Andrew can focus on Figma prep; sticky-note/Moscow-style urgency-bucket feedback capture planned for the onsite.

## Zach & Ben 1:1 - 2026-09-16

- [Zach & Ben 1:1](summaries/meetings/2026-09-16-ben-1-1.md) - Dreamforce recap (Fin overshadowing, booth duty); Content Ops agent/Drive direction confirmed with no formal BRD needed, CSV import as a fallback prerequisite; on-call/support scoping friction (Link Checker 11k-entry timeout bug, Triads channel escalation); native marketplace apps open-source-by-default directive reaffirmed against Tyler Collins's closed-source proposal; Design Sets prioritization reconfirmed unchanged; equity/vesting planning; David leaving Sept 25.

## ExO Agent Demo and Testing - 2026-09-21

- [ExO Agent Demo and Testing](summaries/meetings/2026-09-21-exo-agent-demo-testing.md) - Sukanija Thillainadarasan demoed the Experience Generation Agent (template recommendation, URL/text generation, bulk design-property updates, binding) and walked through her 100+-case, 10x-run test-runner methodology; surfaced live bugs (guardrail false positives, no rollback, UI resizing limits, background-task interruption) and a substantive legal/data-privacy debate over using customer prompt data to improve agents, plus staffing gaps (no ML engineer).

## ExO Deep Dive feat. Marc Mueller - 2026-09-23

- [ExO Deep Dive feat. Marc Mueller](summaries/meetings/2026-09-23-exo-deep-dive-marc-mueller.md) - Live-demo technical deep dive on public/private properties, property/parameter merging, deep and nested binding, collections/loopers, queries, external content references (cross-space, native external, custom external), and channels/destinations routing; Zach surfaced DPP feedback (including MYOB) that design properties should default to private rather than public.

## Design Sets Prototype Review — Zach / Andrew - 2026-09-24

- [Design Sets Prototype Review — Zach / Andrew](summaries/meetings/2026-09-24-design-sets-andrew-zach.md) - Andrew Westgard walked through his Design Sets prototype ahead of the Denver DPP onsite; surfaced an RFC scope mismatch (coded- vs. composed-component-level sets), a UX visibility gap for child-component styling within composed-level sets, and Andrew's post-beta "hoisting" idea to mimic nested-set functionality without full infrastructure cost.

## Design Sets Prototyping Strategy - 2026-10-26 (estimated)

- [Design Sets Prototyping Strategy](summaries/meetings/2026-10-26-design-sets-prototyping.md) - Divide-and-conquer to build the Design Sets case: Andrew builds UI-driven Sets + code-first variant prototypes, Tyler writes a variant-readiness dev doc with effort estimate, Zach scripts and books DPP + Salesforce Customer Zero calls; discovery reframed problem-first ("what's your ideal solution?"); Snap's real ask was token renaming; Andrew's composed-component "true variant"/code-gen idea and a customer conversion skill rejected; ExO reaffirmed as flexibility-first.

## Weekly Figma Check-in - 2026-10-28 (estimated)

- [Weekly Figma Check-in](summaries/meetings/2026-10-28-weekly-figma-checkin.md) - Denise proposes agent-first Figma Integration; Zach pushes for a skill in the customer's own LLM, starting by wrapping DSI over the existing CLI/Agent Platform flow, later Figma doc → front-end PR → XO component; Salesforce homepage team's Claude→DSI→XO workflow and accessibility-check pipeline as inspiration; CMA-token handoff open problem; Denise redrafting PRD and sharing compose-vs-code guidance; Design Sets code-first vs. designer-first trade-off recapped.

## Zach / Emily Monthly 1:1 - 2026-11-02 (estimated)

- [Zach / Emily Monthly 1:1](summaries/meetings/2026-11-02-zach-emily-monthly-1-1.md) - MCN external client app stuck in Salesforce AgentExchange security review (payment step); ExO E2E testing load and public-beta testing rethink (Suki to consult); Andrew over-scoping Design Sets — Emily to reinforce Zach's focus feedback; Emily hiring London design manager, Director title.

## Envoy Digital — ExO Design Variants/Sets - 2026-11-03 (estimated)

- [Envoy Digital Design Sets Feedback](summaries/customers/2026-11-03-envoy-exo-design-variants-sets.md) - First problem-first DPP/ISV call; Envoy strongly code-first (designers stay in Figma, devs own tokens), import friction is the adoption gate, prefer AI-from-Figma definitions, layout variants > color, "theme" nomenclature.

## ExO Design Variants/Sets — Dev & Tory - 2026-11-04 (estimated)

- [Contentful Marketing Designers Design Sets Feedback](summaries/meetings/2026-11-04-exo-design-variants-sets-dev-tory.md) - Internal brand designers see value in both paths; Tory wants direct control without devs; Dev favors brand-governed themes and code-first is sensible; swatch preview ask; UI build gated on DPP signal (~90% code-first → deprioritize); Zach to send Tyler's variant doc for LOE estimate.

## Contentful Virtual CAB - 2026-11-05

- [Contentful Virtual CAB](summaries/meetings/2026-11-05-contentful-virtual-cab.md) - First post-acquisition CAB: "composable and open" commitment; Eric Zenz's Salesforce better-together vision; next-gen CMS / destinations / dynamic experiences demo; Zach demoed MCN integration (MCN + MCE to Marketplace mid-late Nov); Figma integration owned by Zach; strong customer pull for native DAM, PIM, Figma→Commerce, syndication, content-modeling recipes, space-level taxonomy.

## Weekly Product Design Review — Design Sets - 2026-11-06 (estimated)

- [Weekly Product Design Review — Design Sets](summaries/meetings/2026-11-06-weekly-product-design-review-design-sets.md) - Andrew presented Design Sets to Karl ("unquestionably needed," "foundational"); code fallback risks pushing everything to code; gaps: template/experience-level sets, detach/reset (binding-style), permission-based overrides, detach discoverability, reuse binding/merge patterns; template-level sets pulled back into exploration; "variant" naming caution.

## Applied AI Solutions Matrix Planning - 2026-11-06 (estimated)

- [Applied AI Solutions Matrix Planning](summaries/meetings/2026-11-06-applied-ai-solutions-matrix-planning.md) - Staffing into DSI beta rotation / Secure Self-Serve Extensibility / Translations (TW → SSFSE, Ryun straddles DSI+Translations, Pinero owns DSI); Jared investigating OAuth auto-sync for MCN; FullStory automatic in internal apps repo (move Commerce Cloud); app-section IA proposal; DSI → skill(s) plan with CMA-token options to share in DSI channel; Design Sets alignment with architecture skeptics; Hyperforce uncertainty.

## ExO Design Sets Architecture Review - 2026-10-29 (estimated)

- [ExO Design Sets Architecture Review](summaries/meetings/2026-10-29-exo-design-sets-arch-review.md) - Chris Dun/Daniel Werner/Manuel Spagnolo review of Tyler Pina's RFC; need agreed, timing/solution contested (DTCG sets/modifiers, semantic design properties, union type vs. separate entity); Ben: optimize for customer maintainability; next step prototype all options and validate with DPP customers.

## Snap & Contentful — ExO Design Part 2 - 2026-11-12 (estimated)

- [Snap ExO Design Part 2](summaries/customers/2026-11-12-snap-exo-design-part-2.md) - Code-first variant alternative presented; Snap leans hybrid (atomic variants in code, composed-level sets in Contentful); tree navigation/search/selection-persistence UX feedback; Inspector Mode POC; Design Libraries versioned distribution; async direction pending Andrew's Loom + Tyler's doc.

## AI PM Team Meeting — Opportunity Pitches - 2026-11-13 (estimated)

- [AI PM Team Opportunity Pitches](summaries/meetings/2026-11-13-ai-pm-team-opportunity-pitches.md) - SKU go-live Feb 23 (sell a month later), AI ToS overhaul, proposal that this group owns "the Contentful agent" (3 domains: our agents, BYO agent, customer agents); pitches: ContentForce context layer (Wake), governed knowledge for customer-service agents (Zach), human+agentic reviews platform (Bethany), process context (Stephen); async 1–5 voting; "only what helps sell" + focus mandate.

## Weekly Figma Check-in - 2026-12-16 (estimated)

- [Weekly Figma Check-in ~Dec 16](summaries/meetings/2026-12-16-weekly-figma-checkin.md) - Broaden Figma Integration to the agentic designer workflow (MCP skills mesh, MCP apps, Claude Code + design system, Storybook); Zach pushes customer discovery first and splits net-new components vs. assembling from existing components; Denise to contact Slalom/UCB/Orkin/MYOB; Andrew to meet Scott before he leaves; Design Sets on hold pending beta signals.
