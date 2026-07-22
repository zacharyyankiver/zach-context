# Assets

## Current Context

Tracking Contentful's Assets / DAM strategy — BRD/PRD work, DAM positioning decisions, first-party asset model improvements, external DAM integration, and video strategy.

## Key Sources

- [Assets BRD Alignment — June 26 2026](summaries/meetings/2026-06-26-assets-brd-alignment.md) — BRD status, DAM positioning debate, Bynder integration, video punt decision, and cross-BRD collaboration asks.
- [Bynder / Contentful - Use Cases + Integration Roadmap — July 17 2026](../marketplace-integrations/summaries/meetings/2026-07-17-bynder-use-cases-integration-roadmap.md) — Bynder integration/permissions friction, Gen AI image-modification and federated search asks, Adobe GenStudio native-app precedent relevant to Bynder integration strategy.
- [Assets BRD Review — July 22 2026](summaries/meetings/2026-07-22-assets-brd-review.md) — Consensus leaning toward partner-deeply model; foundational asset model work as shared first step; Cloudinary hostile-partner risk and Salesforce-advised removal; Fastly evaluation as replacement.

## Decisions

- **Video out of scope this PRD cycle.** Kept in BRD as below-the-line with a note not to architecturally foreclose it.
- **BRD will be refined and expanded** (not reduced) with sharper DAM market insights before next planning cycle.
- **No separate video BRD** — handle within Assets BRD with crisper language.
- **Bynder integration** to be updated to work with the new asset model (asset is an asset regardless of source).
- **Adam's strategic preference:** build external primitives first, potentially in-house later.
- **Consensus (July 22 2026) leans toward partnering deeply** as the near-term DAM path; foundational asset model + Bynder integration work proceeds regardless of final build-vs-partner decision.
- **Caching/delivery layer deprioritized** unless Contentful commits to becoming a DAM outright — passing a URL to clients is sufficient for the partner path.
- **Video will not be built natively** — must go through a partner (e.g., Mux, Fastly).

## Requirements

- Fix the asset model to be source-agnostic.
- Eliminate content "wraparound" so agents can assemble experiences from assets directly.
- Update Bynder integration to work with new asset model.
- Architecture must not foreclose future video support.
- Improve external DAM integration surface (better together).

## Open Questions

- Where is the line between "good enough first-party assets" and a true DAM?
- Does not doing video invalidate the BRD's business case?
- Can white-label video (Cloudinary/Mux) solve the separate-procurement friction?
- What does a federated/unified search architecture look like?
- How do Assets BRD and References BRD intersect on external asset referencing?
- How does mobile channel expansion (Nico's BRD) change asset format/bandwidth requirements?
- Does Contentful want to own delivery/caching long-term, or fully offload it to partners?
- What is Salesforce's preferred stance on Contentful building DAM vs. partnering?
- Is the Cloudinary contract renewable, and is Fastly a viable replacement (including video)?

## Risks

- **Cloudinary is behaving as a hostile partner** — claiming license violations, threatening ~3x price increases; Salesforce has advised removal. Continuity risk is real. (2026-07-22)
- **"Half-pregnant" asset strategy** — current approach neither fully builds nor fully partners, leaving complexity on the customer side. (2026-07-22)
- **Bynder DAM gap vs. Cloudinary** — Bynder's pre-generated URL model differs from Cloudinary's on-demand parameter model; not a 1:1 replacement. (2026-07-22)

## Strategic Options (Unresolved)

| Option | Description | Status |
|--------|-------------|--------|
| Build ourselves | Incremental first-party investment | Leaning toward eventually, not now |
| White label | Cloudinary-style licensing to avoid procurement friction | Open |
| Third-party integrations | Customers bring their own DAM, we make it seamless | Current default path |
| Partner deeply | Deep integration with a DAM partner (e.g., Bynder) rather than build or loose third-party support | Consensus leaning as near-term path (2026-07-22); final build-vs-partner fork still pending |

## Related Projects

- [Applied AI Solutions](../applied-ai-solutions/index.md) — agent/asset model overlap, external content reference strategy
- [Marketplace Integrations](../marketplace-integrations/index.md) — Cloudinary, Bynder, Adobe DAM, Mux partnerships
