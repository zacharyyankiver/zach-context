# People

## Vercel Integration - 2026-06-16

- Adam Weinstein - Contentful product partnerships; shared XO roadmap and partner asks.
- Zachary Yankiver - Contentful Marketplace PM and Applied AI Solutions contributor; noted sandbox need and preview integration ownership.
- Kyle Poretto - Contentful Americas Vercel partnership lead.
- Andy Phelan - Contentful; asked about Vercel consumption pricing.
- Arman - Vercel relationship owner for Contentful; discussed marketplace and sandbox support.
- Lauryn Spence - Vercel Director of Partnerships; discussed comms approval and Flex Commit pricing.
- Matt Lewis - Vercel partnerships engineering counterpart; discussed marketplace/account linking, v0, and caching patterns.

## Stage/Merge and Assets Strategy - 2026-06-16

- Zachary Yankiver - raising design system import staging needs, BRD overlap, and Applied AI Solutions implications.
- Prashanth Veeranki - working on staging/publishing RFC context and new assets BRD updates.
- Ahmed - engineer working with Prashanth on the staging RFC.
- Xavi - Content Ops contact with related UI library staging context.
- Manuel - connective tissue across staging, publishing, and related XO conversations.
- Tyler Collins - staff engineer Zach wants to involve in RFC review for design system import implications.
- Carl - involved in concerns around publishing/staging and assets BRD direction.
- Michelle - has calls around Contentful and external DAMs that may inform the assets BRD.
- Adam - partnership owner for Bynder/go-to-market context.

## DPP CTFL Phase 2 Technical Kickoff - 2026-06-16

- Zachary Yankiver - contributed design system import context and tooling guidance.
- Leah Shankland - program manager framing DPP Phase 2 onboarding and next steps.
- Ben Golden - led XO technical deep dive across domain model, design system import, preview, APIs, and SDKs.
- Denise Stokowski - supported design partner guidance and use-case phasing discussion.
- Tim Corden - asked about design token ownership, import flow flexibility, and CTFL planning.
- Will Matos - represented CTFL use-case thinking around Contentful.com/product landing pages.
- Lara Isak - raised governance, manual value, and responsive layout flexibility questions.
- Ivan Teso - asked about atomic versus composite component strategy.
- Rodolphe Bouygues - clarified template/editor governance and suggested aligning on pages over Slack.
- Lucas Bresson - noted CTFL onboarding guide progress and planned design system/data import steps.
- Dev - asked about design system requirements and Figma/content model mapping implications.

## CDF / Senior PM Growth Conversation - 2026-06-15

- Zachary Yankiver - reflected on AI-assisted building, Applied AI Solutions context workflows, senior PM case evidence, and growth around grounding ideas in details.
- Ben Golden - provided positive and constructive career feedback, senior PM promotion guidance, and perspective on GitHub-based context capture.
- Leah Shankland - heard Zach's walkthrough of Applied AI Solutions opportunity-context workflows and may promote similar practices across ProdDev.
- Josh Walker - CSM who added Zach to the SimpliSafe Design Partner Program call.
- Carl - expected to clarify promotion timing or process implications.
- Matt Middleton - mentioned in relation to Salesforce / Fin acquisition context.

## CSM Intro With Josh Walker - 2026-06-16

- Zachary Yankiver - shared Applied AI Solutions work across Drive import, CSV/OneDrive direction, design system import, custom-app research, and Brand Audit discovery.
- Josh Walker - CSM with SimpliSafe relationship; identified SimpliSafe as a strong fit for ExO, import workflows, and design partner feedback, and offered to search his book of business for more discovery contacts.
- Alex Wood - Applied AI Solutions leadership context Zach referenced.
- Ben Golden - Applied AI Solutions leadership context Zach referenced and participant in upcoming SimpliSafe DPP calls.
- SimpliSafe team - ExO Design Partner Program customer looking to make Contentful more accessible to non-technical users.

## Figma Widget Sync with Scott Rouse - 2026-07-01

- Zachary Yankiver - discussed OAuth/extensibility options, the data-storage policy blocker, and Marketplace listing plan for Scott's Figma widget; committed to setting up a follow-up call with Mitch and Jared.
- Scott Rouse - building the Figma-to-Contentful widget (internal testbed referenced in the 2026-06-23 Denise sync); blocked on data-storage policy for content-type bindings; raised OAuth, iframe allow-list, and launch/marketing questions.
- Jeff - investigating the exact third-party data storage policy with Denise Stokowski and Alex Wood.
- Mitch - to be looped in on the storage/extensibility question next week (on PTO this week).
- Jared - to be looped in alongside Mitch on the storage/extensibility question.
- Stephanie - involved in prior conversations about linking the Marketplace listing to the companion webpage.

## Figma Widget Sync with Scott Rouse - 2026-07-06

- Zachary Yankiver - received the widget walkthrough alongside Jared, tracked the OAuth review ask, and committed to finding OAuth review support (likely Bob) plus bubbling up resourcing/urgency in his standing weekly sync with Jared.
- Scott Rouse - resolved the prior storage blocker via Figma variables; gave Jared a full widget walkthrough; raised the OAuth/security review ask; reported TJ Maxx signing and Amazon/CVS interest.
- Jared Jolton (previously "Jared") - saw the widget demo for the first time; proposed pulling in Bob for an OAuth/security review; will help bubble up resourcing with Zach.
- Jeff Eaton (previously "Jeff") - framed the widget's strategic relationship to XO (design-first ideation tool, not a competitor); recapped the OAuth review ask and long-term data-storage/legal considerations.
- Bob - Contentful's OAuth/security expert; proposed by Jared for a review of Scott's login-flow workaround (not yet confirmed).

## Design Tokens for ExO Agent - 2026-07-17

- Zachary Yankiver - explained DSI's design-token architecture (opaque identifiers, no stored resolved values), pointed to the Design Token API and Tyler Washington/Tyler Collins as resources, and committed to checking Michael Pineiro's Berlin guest-sprint dates.
- Stephen Gormley - ExO agent team; raised the design-token resolution gap blocking the agent from setting design properties; plans to reach out to Tyler Collins and Michael Pineiro in Berlin next week.
- Elliot Massen - ExO agent team; dug into the linked RFC/RAPID doc live on the call, flagged that any resolver needs to stay dynamic/conditional-safe and channel-agnostic.
- Erin Sandoval - attended briefly; flagged Michael wasn't on the call.
- Tyler Washington - built the Design Token API; primary contact for current-state documentation.
- Tyler Collins - staff engineer with context on the original architectural decision not to store resolved token values; Stephen to meet him in Berlin next week.
- Michael Pineiro - DSI opportunity lead, deeply familiar with the Design Token API; doing a guest half-sprint in Berlin starting week of 2026-07-20, good resource/timezone overlap for Stephen/Elliot's follow-up.
- Daniel Werner - likely author of the RAPID doc with deeper design-token debate (referenced but not confirmed on the call).

## Figma Integration Final BRD Review - 2026-07-20

- Zachary Yankiver - presented the workshop-validated #1 Figma integration priority, confirmed the biggest workflow value-add, surfaced the code-generation gap for Figma-only design systems, and committed to updating the BRD and responding to Karl's comments.
- Karl Rumelhart - pressed on and helped nail down the single highest-priority Figma integration scenario, restated the recognize/flag/assemble workflow correctly, pushed on the Figma-only-design-system-to-code gap, and reframed the business case around the Contentful/Code/Figma triad.
- Jeff Gabriel - raised the structured-vs-loose Figma user population distinction, questioned previewer technology choices in the preceding mobile discussion, and connected "what does success look like" framing to both segments.
- Alex Wood - asked about template-vs-instance import priority and Figma user population data; clarified the two ends of the Figma-usage spectrum.
- Niko Berry - presented the mobile/XO business case (value realization + lost-deal win-rate) in the segment preceding the Figma review; committed to reviewing Preview tech research and continuing async.

## Contentful + Hallmark — ExO Demo - 2026-09-01

- Zachary Yankiver - PM, Applied AI Solutions; supported on component/design-token import questions, owns component/token grouping and auto-binding work called out as in-flight.
- Ethan Winger - Contentful enterprise accounts; session coordinator; owns Hallmark sandbox-access follow-up and scoping session.
- Emily McCammon - Contentful senior product design manager, ExO; ran the live demo (design-system import, component/template editors, experience canvas).
- Brandon Wimberly - Hallmark; primary voice, product/tech process owner; framed the 75-80%/20-25%/in-between spectrum and asked about inline CSS overrides.
- Taryn Coleman - Hallmark; Product Management; requesting sandbox/trial access, coordinating team's consolidated use-case document.
- travis - Hallmark; design; probed non-technical control boundaries (manual token/hex overrides).
- jessi kamler - Hallmark; design/publishing; compared tool favorably to internal "PDX" tool, flagged dev-involvement needs (referencing "Kishore," dev lead).
- Uriel Reyes - Hallmark; technical/implementation partner; raised front-end framework (SFRA vs. Next.js) considerations.

## Weekly Figma Check-in - 2026-09-02

- Zachary Yankiver - reframed the Figma-integration value-add (DSI covers coded components; Figma integration's incremental value is auto-constructing full page templates) and proposed a scoped "component states/groups" MVP ahead of M2.
- Denise Stokowski - offered independent validation of Scott's proposed state/variant workaround via a workshop partner anecdote; drew a scope boundary keeping the initial spec to Figma-layouts-from-coded-components; to take a first pass summarizing Scott's raised gaps.
- Scott Rouse - argued XO's component model lacks a native "state" concept vs. Figma variants; built a standalone prototype (with "Aubrey") adding a lightweight statefulness mechanism; to share a live walkthrough/demo video.
- Andrew Westgard - proposed a human-in-the-loop Figma-to-XO component-matching flow ("DSI from Figma"); was out the prior week, limiting concrete progress.
