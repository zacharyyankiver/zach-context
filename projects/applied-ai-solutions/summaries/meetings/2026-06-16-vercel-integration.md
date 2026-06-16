---
title: "Vercel Integration"
date: 2026-06-16
source_type: zoom_transcript
projects:
  - applied-ai-solutions
people:
  - Adam Weinstein
  - Arman
  - Lauryn Spence
  - Matt Lewis
  - Zachary Yankiver
  - Kyle Poretto
  - Andy Phelan
customers: []
topics:
  - vercel
  - experience-orchestration
  - marketplace
  - partner-integrations
  - preview
  - caching
status: processed
confidence: medium
---

# Vercel Integration

## Executive Summary

Contentful met with Vercel to discuss upcoming Experience Orchestration/XO work, the need to preserve or extend Vercel preview support for the new experience layer, and possible launch-partner positioning. Vercel was generally supportive of providing technical help and a sandbox for testing. The conversation also surfaced a separate Vercel Marketplace opportunity where Contentful could become procurable from the Vercel dashboard, with implications for public pricing, account creation/linking, v0 marketplace exposure, and commercial/legal review.

## Key Context

- Contentful is preparing an Experience Orchestration/XO launch in the early November timeframe, with partner onboarding expected in the next 60 days.
- XO is positioned as a way for marketers to compose, edit, preview, and deliver full experiences with less developer intervention.
- XO core is currently expected to be broadly available rather than sold as a separate menu item, while personalization, experimentation, and analytics may be monetized separately.
- Current Contentful preview workflows often rely on Vercel. The team wants to understand whether equivalent preview behavior can work for XO, where the unit of delivery is a full experience payload rather than individual entries.
- Contentful may want Vercel positioned as a launch partner once messaging is closer to final, likely around late July.
- Vercel also wants CMS partners, including Contentful, represented in the Vercel Marketplace so users can procure or connect Contentful directly from Vercel.
- Vercel Marketplace participation likely requires public pricing and account creation or account linking flows.
- Vercel's marketplace integration also powers v0 flows, where a user creating a content site could select Contentful as the CMS.

## Customer Signals

- Marketing teams want to move quickly without needing engineering support for every content or experience change.
- Teams need governance across languages, geographies, products, and sites without multiplying content-management complexity.
- There is partner demand for smoother platform-to-platform procurement and setup, reducing the need for customers to leave one product to configure another.
- Performance and cache invalidation remain important for experience-driven sites where marketers want pixel-level flexibility but developers need fast, controlled delivery.

## Requirements

- Preserve or extend Vercel preview functionality for XO experiences.
- Support rendering an entire XO experience on Vercel, rather than relying only on entry-by-entry preview assumptions.
- Provide a Vercel sandbox or isolated environment for Contentful to test XO preview behavior without disrupting existing environments.
- Prepare launch-partner messaging and Vercel logo/approval requests once Contentful's XO messaging is closer to final.
- Evaluate Vercel Marketplace requirements for Contentful, including public pricing, procurement flow, account creation, account linking, and v0 integration.
- Investigate legal and commercial implications for a sell-through or marketplace procurement motion.
- Explore caching strategies for XO payloads, including cache components, partial pre-rendering, on-demand cache validation, cache tags, GraphQL IDs, and webhook-triggered invalidation.

## Decisions

- No final product or commercial decisions were made.
- The group aligned that Vercel technical support and sandbox access should be feasible.
- The group aligned that marketing/comms review can happen later, once launch messaging is more concrete.
- Contentful will investigate whether existing APIs and legal/commercial structures can support Vercel Marketplace procurement.

## Open Questions

- What exact work is required to make Vercel preview work with XO's full-experience payload model?
- What Vercel sandbox or partner environment should Contentful use for XO testing?
- Can Contentful participate in Vercel Marketplace with currently public lower-tier pricing?
- What legal, billing, reseller, and revenue-recognition constraints apply to marketplace procurement?
- How should Contentful represent XO launch-partner messaging with Vercel, and what comms approval is required?
- How should XO expose cacheability, cache tags, or component-level invalidation metadata for Vercel and Next.js?
- How will Vercel's Flex Commit and consumption pricing model affect joint customer billing or reseller mechanics?

## Action Items

- Adam to investigate legal and API feasibility for Contentful participating in Vercel Marketplace procurement.
- Contentful to request or confirm a clean Vercel sandbox for XO preview testing.
- Vercel to involve technical/product counterparts as needed to validate the XO preview integration.
- Contentful and Vercel to revisit launch-partner messaging and comms approvals closer to late July.
- Andy and Lauryn to follow up on Vercel consumption pricing / Flex Commit materials.
- Zach to dig further into caching requirements and whether XO can expose metadata useful for Vercel cache components, cache tags, or webhook invalidation.

## Links And Source References

- Raw transcript: [2026-06-16-vercel-integration-transcript.md](../../sources/2026-06-16-vercel-integration-transcript.md)
- Original local source: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Vercel Integration.txt`
