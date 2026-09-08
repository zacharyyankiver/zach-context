# Open Questions

## Vercel Integration - 2026-06-16

- What exact work is required to make Vercel preview work with XO's full-experience payload model?
- What Vercel sandbox or partner environment should Contentful use for XO testing?
- Can Contentful participate in Vercel Marketplace with currently public lower-tier pricing?
- What legal, billing, reseller, and revenue-recognition constraints apply to marketplace procurement?
- How should Contentful represent XO launch-partner messaging with Vercel, and what comms approval is required?
- How should XO expose cacheability, cache tags, or component-level invalidation metadata for Vercel and Next.js?
- How will Vercel's Flex Commit and consumption pricing model affect joint customer billing or reseller mechanics?

## Stage/Merge and Assets Strategy - 2026-06-16

- What primitive/container should XO use for staged changes?
- Can releases serve as the staging container for component type updates and broader staged changes?
- How will design system import resolve breaking component changes once stage/merge is available?
- What has the UI library team already implemented or decided for staging component-specific changes?
- How should delivery and web app preview differ when staged changes exist?
- What new evidence should be added to the assets BRD?
- Should Contentful move from referencing external DAM assets toward owning more asset delivery through Contentful APIs?
- How should assets and DAM metadata support brand audit and AI context use cases?

## DPP CTFL Phase 2 Technical Kickoff - 2026-06-16

- Which CTFL use case should be the first XO build target: Contentful.com broadly, Campaign Hub, selected product landing pages, or another scoped slice?
- Which pages should be chosen before the content modeling session?
- What functionality should CTFL build now versus wait on as XO capabilities land over time?
- How much breakpoint-specific editor control should XO support for mobile/desktop layout shifts?
- What best-practice guidance should Contentful give for teams with existing composite components in code?
- What design-system hygiene or mapping guidance should teams perform before using design system import?

## CDF / Senior PM Growth Conversation - 2026-06-15

- What final promotion-cycle timing or process changes will Salesforce introduce?
- Which personally shipped apps and app improvements should Zach include in the senior PM case?
- What usage numbers, analytics, or impact evidence should be gathered for each shipped/improved app?
- How should Zach balance AI-assisted build speed with product validation and technical-detail review?
- What Applied AI Solutions lessons can be learned from Fin's AI-native product and operating model?

## CSM Intro With Josh Walker - 2026-06-16

- Does SimpliSafe have a public or shareable design system repo that Zach can use to test design system import?
- Which SimpliSafe content import use cases involve complex documents, multiple content types, images, references, or CSV data?
- Which customers in Josh's book of business can discuss custom apps and common custom-app use cases?
- Which customers can discuss brand guidelines, brand-governance workflows, and where brand context currently lives?
- How often do customers store brand guidelines in Figma versus PDF documents or other internal systems?
- What level of Google verification/comms caveat should CSMs share before recommending the Drive integration app?

## Figma Widget Sync with Scott Rouse - 2026-07-01

- ~~Can Contentful store per-content-type binding metadata for the Figma widget anywhere without violating the third-party data policy? What exactly does the policy allow (space ID vs. user ID vs. entry ID vs. content type)?~~ **Resolved (interim) 2026-07-06**: Scott stores binding metadata in Figma's native "variables" feature, treated as covered under Contentful's existing third-party arrangement with Figma.
- ~~Is the storage limitation a hard platform stop for Scott, or is there a path Mitch/Jared can identify (similar to how Shopify or other external-platform integrations solved it)?~~ **Resolved (interim) 2026-07-06**: see above; Scott found his own path without needing Mitch/Jared's input.
- Is the extensibility team's OAuth capability (Klaviyo/Google Drive pattern) actually applicable to the Figma widget's login flow?
- Would Contentful owning/hosting the OAuth flow give more control over the iframe allow-list problem (Contentful endpoint currently can't open in an iframe inside Figma)?
- How should the eventual Marketplace listing handle an app that requires no traditional Contentful-side install?

## Figma Widget Sync with Scott Rouse - 2026-07-06

- Does the Figma-variables storage approach hold up at true enterprise scale (hundreds of components × multiple spaces × content types), or will it need to be replaced by real storage (customer-space asset or bring-your-own-database)?
- Is Bob available/willing to take on the OAuth review, and does his prior integration work surface any shortcuts for Scott?
- What does Contentful's data-transparency documentation for the public Figma Store submission need to say, and who signs off?
- How should storage strategy evolve once XO integration begins sharing more binding/data with this widget?

## Design Tokens for ExO Agent - 2026-07-17

- Can the current Design Token API be enhanced to support live/on-demand resolution of token identifiers to actual values (not just one-way pull into Contentful), and would that fit within DSI's Beta/M2 scope without blowing it up?
- What was the original architectural rationale (per Tyler Collins) for deciding not to store resolved token values, and does it still hold given the ExO agent's needs?
- Does the RAPID doc (likely Daniel Werner's) already resolve this debate, or is it still open in the comments?
- If Contentful can't resolve values outside of live-preview-configured rendering, is there any DSI-import-time capture opportunity (snapshotting identifier→value at initial import) that could partially unblock the ExO agent?
- What are Michael Pineiro's exact guest-sprint dates in Berlin, so Stephen/Elliot can time their follow-up with him and Tyler Collins?

## Figma Integration Final BRD Review - 2026-07-20

- How does a Figma-only design system (no code equivalent) ever get created in code — AI-generated code, Figma's own code-generation capability, or something else?
- What is the actual population split between highly structured/disciplined Figma users and loose/"mirror with more buttons" Figma users, and how does that affect the realistic hit rate of an automated import experience?
- Is template recognition/import or page-instance import the higher-priority entry point for the workflow?
- Should Contentful target a specific cross-platform (TypeScript/HTML-based) previewer technology for mobile, and is an aspect-ratio-adjusted web previewer sufficient, or does mobile require a genuinely different component set?
- What specific, backed-up outcome (market share %, deal win rate) does a larger Preview investment buy?
- Is Figma trending toward becoming a direct publishing/distribution competitor over the longer term, beyond its current design-of-record role?

## Contentful + Hallmark — ExO Demo - 2026-09-01

- What is Hallmark's actual appetite/frequency for the "in-between" design-tweak use case, and can ExO's composed-components and token-grouping capabilities close that gap without a full dev cycle each time?
- What will Hallmark's front-end framework decision (e.g., SFRA vs. Next.js) mean for how much design flexibility ExO can realistically deliver for them?
- What is the right multi-space vs. single-space architecture for Hallmark long-term, especially once/if Crayola's separate design system needs to be onboarded?
- What is the defined scope, timeline, and requirement set for the sandbox environment Hallmark is requesting, and will it need to include design-system/ExO registration or just core CMS?
- Will "Kishore" and Hallmark's dev team confirm the bandwidth/involvement needed for the upfront design-system setup process?

## Weekly Figma Check-in - 2026-09-02

- Which specific customer/partner from the workshop independently validated the states/variant workaround, and is a follow-up conversation with them warranted (Denise to confirm identity, possibly "Envoy" or "Accenture")?
- How should XO ultimately resolve the token debate — is passing/hoisting a token value functionally equivalent to hard-coding, and does that matter for the PRD's theming approach?
- Should XO adopt Scott's statefulness mechanism (or something like it) at the component/template/fragment level, and if so, what's the actual engineering lift once a resourced owner is assigned?
- What are the specific Figma metadata gaps blocking a "Figma widget," and what clarification is needed from Figma directly to resolve them?
- How far should the team go toward Andrew's human-in-the-loop Figma-to-XO component-matching idea, versus staying within the current DSI-plus-template-import scope?
