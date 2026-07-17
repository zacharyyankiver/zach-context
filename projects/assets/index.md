# Assets

## Current Context

Tracking Contentful's Assets / DAM strategy — BRD/PRD work, DAM positioning decisions, first-party asset model improvements, external DAM integration, and video strategy.

## Key Sources

- [Assets BRD Alignment — June 26 2026](summaries/meetings/2026-06-26-assets-brd-alignment.md) — BRD status, DAM positioning debate, Bynder integration, video punt decision, and cross-BRD collaboration asks.
- [Bynder / Contentful - Use Cases + Integration Roadmap — July 17 2026](../marketplace-integrations/summaries/meetings/2026-07-17-bynder-use-cases-integration-roadmap.md) — Bynder integration/permissions friction, Gen AI image-modification and federated search asks, Adobe GenStudio native-app precedent relevant to Bynder integration strategy.

## Decisions

- **Video out of scope this PRD cycle.** Kept in BRD as below-the-line with a note not to architecturally foreclose it.
- **BRD will be refined and expanded** (not reduced) with sharper DAM market insights before next planning cycle.
- **No separate video BRD** — handle within Assets BRD with crisper language.
- **Bynder integration** to be updated to work with the new asset model (asset is an asset regardless of source).
- **Adam's strategic preference:** build external primitives first, potentially in-house later.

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

## Strategic Options (Unresolved)

| Option | Description | Status |
|--------|-------------|--------|
| Build ourselves | Incremental first-party investment | Leaning toward eventually, not now |
| White label | Cloudinary-style licensing to avoid procurement friction | Open |
| Third-party integrations | Customers bring their own DAM, we make it seamless | Current default path |

## Related Projects

- [Applied AI Solutions](../applied-ai-solutions/index.md) — agent/asset model overlap, external content reference strategy
- [Marketplace Integrations](../marketplace-integrations/index.md) — Cloudinary, Bynder, Adobe DAM, Mux partnerships
