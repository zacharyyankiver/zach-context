# Marketplace Integrations

## Current Context

Tracking partner-facing work for Contentful Marketplace integrations — partner calls, integration enhancement reviews, app listing operations, and support routing for third-party apps.

## Key Sources

- [IKEA App Governance Manager — Inbound Request](summaries/meetings/2026-05-19-ikea-app-governance-manager.md) — IKEA built a custom App Governance Manager and wants to collaborate with Contentful to enhance and Marketplace-list it. App DMed to Zach 2026-05-29; pending review.
- [Cloudinary Partner Call — June 24 2026](summaries/meetings/2026-06-24-cloudinary-partner-call.md) — Short-term app enhancements, support routing, install analytics, and longer-term DAM integration vision.
- [Adobe DAM / Ralph Lauren Connector Request](summaries/meetings/2026-06-24-adobe-dam-ralph-lauren.md) — Contractual Ralph Lauren / Merkle request for an Adobe Asset Manager Marketplace connector, similar to Cloudinary/Bynder, with Product asked to help build or prioritize.
- [App Category Field for Product Strategy Dashboard — July 6 2026](summaries/meetings/2026-07-06-app-category-field-product-strategy-dashboard.md) — Ben Golden/Craig Dickson thread on retiring the "Contentful App" dashboard metric in favor of durable app categories (3PI, Utility, Agent); Zach to add a categorization field to app listing entries and populate it.
- [Bynder / Contentful - Use Cases + Integration Roadmap — July 17 2026](summaries/meetings/2026-07-17-bynder-use-cases-integration-roadmap.md) — New Bynder stakeholders (Toni Aquino, Karl Vassallo); FIFA retrospective; Salesforce/Bynder integration history (DAM Connect vs. Data360); Gen AI image-modification and federated search asks; both companies have live unannounced MCP servers; joint MCP/agentic tech call proposed (Nico + MK).

## Decisions

- Cloudinary will submit short-term app improvements via PRs to the existing repo; Zach reviews and releases.
- All data-sharing, install webhooks, or support handoff must be formalized through partnerships (Adam) first.
- Zach will put the Adobe DAM connector request into upcoming app proposals and try to get it prioritized/built; if needed, Zach may build it directly.
- Prefer a category/type field on each app's Contentful App Entry over a hardcoded app-ID list for classifying apps as 3PI, Utility, or Agent in the Product Strategy Dashboard.
- Contentful will not share XO (Experience Orchestration) details externally with Bynder until closer to its November launch.
- Plan a dedicated technical follow-up call with Bynder on MCP/agentic integration, bringing in Nico (Contentful) and MK (Bynder solutions architect).

## Requirements

- Fix Get Support link on Cloudinary listing → point to Cloudinary support.
- Investigate app install analytics/webhook capability for Cloudinary (and potentially other partners).
- Establish support ticket sharing channel between Contentful and Cloudinary.
- Build an Adobe Asset Manager / Adobe DAM Marketplace connector for Ralph Lauren, broadly similar to existing DAM integrations such as Cloudinary and Bynder.
- Secure Adobe Asset Manager API access, credentials, and exact contractual requirement text from Nika/Merkle before implementation.
- Add a new categorization field (3PI / Utility / Agent) to app listing entries in Contentful and populate it across existing apps, to replace the static "Contentful Apps" list used by the Product Strategy Dashboard.
- Provide input to Bynder on workflow/permission placement for their in-progress Gen AI image-modification feature.
- Evaluate feasibility of federated search across Contentful and Bynder assets, including auth/authorization across the iframe boundary.

## Open Questions

- Does Contentful have a mature app install webhook/analytics infrastructure?
- What's in scope for the Cloudinary partnership agreement re: data sharing?
- Timeline for native image/video field support via Cloudinary app?
- What is Ralph Lauren's implementation deadline for the Adobe DAM connector?
- Should the Adobe DAM connector be public Marketplace, private/customer-specific, or staged private-to-public?
- Are there partner/legal implications to publishing an Adobe connector after the Adobe/Salesforce acquisition context?
- Can Craig's Tableau dashboard depend directly on the Contentful space, or does it need an exported list?
- How will the Salesforce acquisition of Contentful (targeted close first week of September 2026) reshape Bynder's Data360/Headless360 vs. direct-API/agent integration strategy?
- Should Contentful pursue a fully native "Contentful app" rebuild of the Bynder UCV, similar to Bynder's Adobe GenStudio precedent?

## Partners

| Partner | Contact | Status |
|---------|---------|--------|
| Cloudinary | Ran Rubinstein (Ecosystem), Jonathan Wilhite (Tech Partnerships), Daniel Cohen (Architect) | Active — follow-up scheduled ~July 2026 |
| Adobe / Merkle | Nika Karliuchenko coordinating; Merkle expected to provide Adobe Asset Manager access | Active request — Ralph Lauren contractual connector obligation |
| IKEA | Farschid Eshaghmohammadi (CSM) surfaced; app DMed to Zach | Pending — Zach needs to review app and respond |
| Bynder | Meghan Dussault, Toni Aquino (Group PM, Integrations/CX Omnichannel), Karl Vassallo (Head of Strategy) | Active — joint MCP/agentic tech call being scheduled |
