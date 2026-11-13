# Marketplace Integrations

## Current Context

Tracking partner-facing work for Contentful Marketplace integrations — partner calls, integration enhancement reviews, app listing operations, and support routing for third-party apps.

## Key Sources

- [IKEA App Governance Manager — Inbound Request](summaries/meetings/2026-05-19-ikea-app-governance-manager.md) — IKEA built a custom App Governance Manager and wants to collaborate with Contentful to enhance and Marketplace-list it. App DMed to Zach 2026-05-29; pending review.
- [Cloudinary Partner Call — June 24 2026](summaries/meetings/2026-06-24-cloudinary-partner-call.md) — Short-term app enhancements, support routing, install analytics, and longer-term DAM integration vision.
- [Adobe DAM / Ralph Lauren Connector Request](summaries/meetings/2026-06-24-adobe-dam-ralph-lauren.md) — Contractual Ralph Lauren / Merkle request for an Adobe Asset Manager Marketplace connector, similar to Cloudinary/Bynder, with Product asked to help build or prioritize.
- [App Category Field for Product Strategy Dashboard — July 6 2026](summaries/meetings/2026-07-06-app-category-field-product-strategy-dashboard.md) — Ben Golden/Craig Dickson thread on retiring the "Contentful App" dashboard metric in favor of durable app categories (3PI, Utility, Agent); Zach to add a categorization field to app listing entries and populate it.
- [Bynder / Contentful - Use Cases + Integration Roadmap — July 17 2026](summaries/meetings/2026-07-17-bynder-use-cases-integration-roadmap.md) — New Bynder stakeholders (Toni Aquino, Karl Vassallo); FIFA retrospective; Salesforce/Bynder integration history (DAM Connect vs. Data360); Gen AI image-modification and federated search asks; both companies have live unannounced MCP servers; joint MCP/agentic tech call proposed (Nico + MK).
- [Adobe DAM & Drive Integration Sync (Stephanie Diaz) — August 26 2026](summaries/meetings/2026-08-26-adobe-dam-drive-integration-stephanie-sync.md) — September partner newsletter bundling (Drive Integration, Adobe DAM V2, Figma); Figma phase-2 held back to avoid EXO-timeline collision; Drive Integration adoption data (21 installs, ~10 active) vs. Content Exporter's faster ramp points to a visibility/awareness gap, not a product issue; PM-to-PM working model to insulate engineering from comms friction.
- [Drive Integration Success Story & New UX Demo (Brett Paglieri) — August 28 2026](summaries/meetings/2026-08-28-drive-integration-brett-paglieri.md) — Customer-zero web team success story (~8x faster SEO/legal page builds, ~20 hours saved/page); "walking deck" internal reference slide shared; known backend timeout/Lambda bug confirmed fixed; live demo of new import-history/review UX.
- [Drive Integration App Feedback (Asana — Bill Timpe) — September 3 2026](summaries/meetings/2026-09-03-drive-integration-asana-bill-timpe.md) — Asana stress-testing Drive Integration with real docs; large "dream test" doc hit an unknown/409 error at entry creation (diagnostics captured), simpler structured doc succeeded with correct nesting; gaps surfaced: no linking to existing entries/DAM assets (net-new only), painful manual content-type selection, confusing in-preview editing UX; separate thread opened on Zach's in-progress Asana ↔ Contentful sync app.
- [Asana ↔ Contentful App Demo & Feedback (Bill Timpe, Rachel Rosin, Jessie Xu) — September 23 2026](summaries/meetings/2026-09-23-asana-contentful-app-bill-rachel.md) — Demo of Zach's Asana↔Contentful sync app; OAuth/PAT fallback and config UI reviewed; "don't over-build Asana logic in Contentful" architectural decision; Bill's status/custom-field mapping recommendations; nested content-reference and field-sharing config ideas; ~next-month timeline; Tony Lamb/Adam Weinstein partnerships follow-up thread.

- [Citizens Advice — Drive Integration Testing Review — ~Nov 12 2026](summaries/meetings/2026-11-12-citizens-advice-drive-integration-testing.md) - 23/41 entries created on a large Advice page; all 18 nested Advisor callouts inside targeted rich-text entries missed; entry-type detection relies on square-bracket doc labels (which leak into output); ~1h → 20–30 min today, ~10 min if nesting fixed; add-entry UI + mid-Dec app-storage learning release; Content Ops agent binding roadmap. (Date estimated.)

## Decisions

- Cloudinary will submit short-term app improvements via PRs to the existing repo; Zach reviews and releases.
- All data-sharing, install webhooks, or support handoff must be formalized through partnerships (Adam) first.
- Zach will put the Adobe DAM connector request into upcoming app proposals and try to get it prioritized/built; if needed, Zach may build it directly.
- Prefer a category/type field on each app's Contentful App Entry over a hardcoded app-ID list for classifying apps as 3PI, Utility, or Agent in the Product Strategy Dashboard.
- Contentful will not share XO (Experience Orchestration) details externally with Bynder until closer to its November launch.
- Plan a dedicated technical follow-up call with Bynder on MCP/agentic integration, bringing in Nico (Contentful) and MK (Bynder solutions architect).
- Bundle Drive Integration, Adobe DAM V2, and Figma integration into the September partner newsletter; Marketplace gets a recurring monthly newsletter slot going forward.
- Do not separately announce Figma integration "phase 2" (bidirectional sync); only announce the existing widget, since phase 2 overlaps with the EXO launch timeline.
- Explore resurfacing/re-announcing Drive Integration alongside the September release cycle, using the new import-history/review UX and stability fixes as the hook.

## Requirements

- Fix Get Support link on Cloudinary listing → point to Cloudinary support.
- Investigate app install analytics/webhook capability for Cloudinary (and potentially other partners).
- Establish support ticket sharing channel between Contentful and Cloudinary.
- Build an Adobe Asset Manager / Adobe DAM Marketplace connector for Ralph Lauren, broadly similar to existing DAM integrations such as Cloudinary and Bynder.
- Secure Adobe Asset Manager API access, credentials, and exact contractual requirement text from Nika/Merkle before implementation.
- Add a new categorization field (3PI / Utility / Agent) to app listing entries in Contentful and populate it across existing apps, to replace the static "Contentful Apps" list used by the Product Strategy Dashboard.
- Provide input to Bynder on workflow/permission placement for their in-progress Gen AI image-modification feature.
- Evaluate feasibility of federated search across Contentful and Bynder assets, including auth/authorization across the iframe boundary.
- Auto-detect likely content types/components from a Google Doc and present a confirm/adjust/remove step for Drive Integration, instead of requiring fully manual selection for docs with many components.
- Support linking to existing Contentful entries (not just net-new creation) during Drive Integration import, for hierarchical/nested reuse (e.g., existing logo assets, backlinks).
- Support a DAM (Bynder) asset link or media ID embedded in a source Google Doc to auto-populate an image/media field in Drive Integration.
- Improve discoverability of the in-preview editing UX in Drive Integration for remapping content to the correct field/component after import.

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
- Is Drive Integration's low active-install rate (~10 of 21) driven by visibility, real usability gaps, or something the upcoming CSV import feature would fix?
- Should the Marketing Cloud integration be a customer-installable marketplace app or an invisible, out-of-the-box capability shipped with every new space?
- Would a designated off-cycle re-release/re-announcement of Drive Integration meaningfully move install/usage numbers (pending Stephanie/Avery conversation)?
- What is the root cause of the unknown/409 error hit when creating entries from Bill Timpe's large "dream test" Drive Integration document?
- Whether/how to support a genuine multi-integration import path (Drive doc + Bynder DAM link in the same flow).
- Whether the unexpected cursor/edit-mode-like UI behavior observed during Bill Timpe's review-screen walkthrough is a latent bug or an unintended side effect of existing keyboard-accessibility handling.
- Where "import memory" (learning from prior similar imports) should draw the line between full automation and user confirmation for content-type/field mapping.

- Can the Drive Integration "add missing entry" UI ship with or right after the mid-December app-storage learning release?
- How should Drive Integration recursively detect nested embedded entries (entry-in-entry in rich text) without author annotations?


## Partners

| Partner | Contact | Status |
|---------|---------|--------|
| Cloudinary | Ran Rubinstein (Ecosystem), Jonathan Wilhite (Tech Partnerships), Daniel Cohen (Architect) | Active — follow-up scheduled ~July 2026 |
| Adobe / Merkle | Nika Karliuchenko coordinating; Merkle expected to provide Adobe Asset Manager access | Active request — Ralph Lauren contractual connector obligation |
| IKEA | Farschid Eshaghmohammadi (CSM) surfaced; app DMed to Zach | Pending — Zach needs to review app and respond |
| Bynder | Meghan Dussault, Toni Aquino (Group PM, Integrations/CX Omnichannel), Karl Vassallo (Head of Strategy) | Active — joint MCP/agentic tech call being scheduled |
| Asana | Bill Timpe (digital platform manager), Erin Sandoval (co-builder), Jessie Xu | Active — Bill stress-testing Drive Integration with real docs; separate thread on Zach's in-progress Asana ↔ Contentful sync app |
