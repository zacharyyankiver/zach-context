---
title: "Adobe DAM / Ralph Lauren Connector Request"
date: 2026-06-24
source_type: meeting_transcript
projects: ["marketplace-integrations"]
people: ["Zachary Yankiver", "Nika Karliuchenko", "Mike Reynolds"]
customers: ["Ralph Lauren"]
topics: ["Adobe Asset Manager", "Adobe DAM", "Marketplace app", "DAM Integration", "Merkle", "Cloudinary parity"]
status: processed
confidence: high
---

# Adobe DAM / Ralph Lauren Connector Request

## Executive Summary

Nika Karliuchenko asked Zach to help get an Adobe Asset Manager / Adobe DAM Marketplace connector built for Ralph Lauren. The commitment appears to have originated during a partner-driven Ralph Lauren negotiation with Merkle: Ralph Lauren wanted an Adobe Asset Manager integration comparable to existing DAM integrations such as Cloudinary, and Merkle indicated the deal was at risk without it.

The request has now become a contractual obligation to deliver a Marketplace connector. Mike Reynolds was originally expected to build it from the CIA side, but no longer has capacity. Nika is working with Professional Services to clarify Ralph Lauren's implementation timeline and with Merkle to secure Adobe access. Zach agreed to capture the details as an upcoming app proposal, try to get it prioritized, and build it himself if needed.

## Key Context

- Customer: Ralph Lauren.
- Partner: Merkle, who is expected to provide access to Adobe Asset Manager / Adobe DAM.
- Original commercial pressure: Merkle would not recommend Contentful for Ralph Lauren without this integration because competitors already had comparable Adobe DAM integration.
- Current obligation: Contentful has a contractual commitment to deliver a Marketplace connector to Adobe Asset Manager.
- Prior owner: Mike Reynolds, from CIA / Customer Insight and Adoption, had integration-building expertise and was initially expected to deliver it.
- Current gap: Mike no longer has capacity, so Product is being asked to help build or prioritize the connector.
- Nika said the customer is just starting implementation, so it may not be immediately urgent, but Professional Services is checking Ralph Lauren's timeline.
- Zach framed the likely functional goal as working similarly to Bynder and Cloudinary: connect to Adobe, use Adobe APIs, and validate that assets can come over from Adobe into Contentful.

## Customer Signals

- Ralph Lauren explicitly wants an Adobe Asset Manager integration as part of its Contentful implementation.
- The request was deal-influencing: Merkle's recommendation depended on Contentful committing to the connector.
- Nika believes the connector would be useful beyond Ralph Lauren because many customers want Adobe DAM support.
- This reinforces existing signals that enterprise customers expect DAM integrations to feel like first-class Contentful workflows, not one-off custom delivery.

## Requirements

- Build a Contentful Marketplace connector for Adobe Asset Manager / Adobe DAM.
- Expected behavior is broadly similar to Cloudinary / Bynder style DAM integrations.
- The connector needs access to Adobe Asset Manager APIs and credentials supplied through Merkle.
- Validate that assets can be selected or pulled from Adobe and represented in Contentful.
- Preserve the contractual requirement text from Nika's screenshot once she shares it in a retrievable source.
- Clarify whether the app can be public on the Marketplace or must remain private/customer-specific, especially given Adobe/Salesforce acquisition context.

## Decisions

- Zach will put the details into the app proposal/prioritization flow for upcoming apps.
- Zach will try to get the connector prioritized and built; if needed, he said he will build it himself.
- Nika will compile timelines and access details, including Adobe credentials/API access from Merkle.

## Open Questions

- What is Ralph Lauren's exact implementation timeline and deadline for the connector?
- What are the exact two-line contractual requirements from Nika's screenshot?
- Will Merkle provide sufficient Adobe Asset Manager sandbox/API access for Contentful to build and validate the connector?
- Should the connector be a public Marketplace app, a private/customer-specific app, or something staged from private to public?
- Are there legal, partner, or acquisition-related implications of building and publishing an Adobe DAM connector now?
- Which existing app should be used as the implementation reference: Cloudinary, Bynder, or another DAM app?

## Action Items

- [ ] **Zach**: Create/prioritize an Adobe DAM / Adobe Asset Manager Marketplace connector proposal using Nika's details.
- [ ] **Zach**: Confirm whether there are any partner/legal/product implications for publishing an Adobe DAM connector publicly.
- [ ] **Zach**: Once access is available, validate that Adobe assets can be retrieved through the APIs and represented in Contentful.
- [ ] **Nika**: Confirm Ralph Lauren implementation timelines with Professional Services.
- [ ] **Nika**: Get Adobe Asset Manager access, API details, and credentials from Merkle.
- [ ] **Nika**: Share the exact contractual requirement text and any requirements beyond the screenshot.

## Links And Source References

- [Transcript source](../../sources/2026-06-24-adobe-dam-ralph-lauren-transcript.md)
- Original local note: `/Users/zachary.yankiver/Documents/AI Enablement/ecosystem-os/Meeting Notes Context/Operations/Adobe DAM Integration.txt`
- Related context: [Cloudinary Partner Call - June 24 2026](2026-06-24-cloudinary-partner-call.md)
