---
title: "Anna Romanko Sync — App Building Guide Edits"
date: 2026-07-09
source_type: zoom_transcript
projects: [help-docs]
people: [Zachary Yankiver, Anna Romanko]
customers: []
topics: [App Building Guide, Contentful Skills, Agent Rules, Confluence, Documentation Restructure]
status: processed
confidence: medium
---

# Anna Romanko Sync — App Building Guide Edits

## Executive Summary

Zach and Anna Romanko (tech writer/Confluence owner) walked through Zach's requested edits to the Contentful "App Building Guide" documentation, moving it away from an "Agent Rules" framing toward a "Contentful Skills"-first framing. They agreed on renaming/restructuring several pages, retiring the standalone Agent Rules page in favor of a redirect, and reworking the "Strategies and Prompting" page to introduce a new "App Building" phase with suggested prompts for new vs. existing apps. They did not finish mapping the "Create Your Project" tutorial section — Zach owns follow-up work to determine which parts of that tutorial are now handled behind the scenes by Skills versus what manual guide content should remain. Given time constraints from BRD cycle work, they agreed to a short-term plan: keep only the "Recommendations for AI Building" and "Strategies and Prompting" pages live/public, and hide (not delete) all other guide subpages, redirecting hidden URLs back to the main recommendations page, while Zach works through the rest of the guide over the following weeks.

## Key Context

- Guide currently organized around "Agent Rules"; Zach wants to reframe around Contentful Skills, since Skills now cover more of what Agent Rules used to do.
- "Recommendations for AI Building" page: Anna already added Contentful Skills content and a direct link (in place of nested references) — considered mostly done.
- "Strategies and Prompting" page: agreed to keep existing prompting-strategy content (still valid — testing, unit testing, etc.) largely as-is, but insert a new section/phase for Skills.
  - New phase name: **"App Building phase"** — placed after the Implementation phase and before the Refining phase (not nested under UI Prototyping, to avoid burying it too deep).
  - Add two new suggested prompts under this phase: one for building a **new app using Skills**, one for **enhancing an existing app using Skills**. These replace the old example-based prompts, which were more narrowly scoped than Skills now allow.
  - Add a short paragraph/notes section on Contentful Skills for context.
- "Agent Rules" page:
  - Decision: **retire the page**, since its content now lives inside the Skills-oriented sections. Anna will take it down and set a redirect to "Recommendations for AI Building."
  - The underlying `AGENTS.md` file concept is *not* being deprioritized — it's still a valid "optional repository rules" mechanism, usable as a companion to or replacement for Skills for teams that don't want to adopt Skills. Zach wants this framed explicitly (via a callout paragraph, e.g. "Contentful Skills provide and maintain Contentful-specific guidance for AI coding agents... repository rules are still useful but should focus on your project's local conventions/package manager, etc.") at the top of wherever this guidance lives going forward.
- "Create Your Project" tutorial (nested under "Tutorial: Building with AI"):
  - Anna asked whether the new recommended-steps content should fully replace this flow.
  - Zach's read: much of the existing content (e.g., "validate locally and in a non-production Contentful space," screenshots, the "build the blog post metrics sidebar app" example) is now handled behind the scenes by Skills and may no longer be necessary — but he was not confident enough to fully commit in the moment.
  - **Zach explicitly took this as a personal follow-up**: go back, re-review the tutorial section, and map which pieces are now handled by the Skill vs. which pieces still need to live in the guide as manual instructions.
  - Also flagged: the existing "app examples" in this section are built around the old Agent Rules approach, not Skills, and likely don't make sense to keep as-is.
- Root cause named for the churn: the underlying tech (agent rules → skills) is moving fast enough that Zach expects to have to revisit this reframing again as Skills themselves evolve.
- Interim publishing plan (agreed):
  - Keep public/live: "Recommendations for AI Building" and "Strategies and Prompting."
  - Hide all other guide subpages (not delete) so content isn't lost.
  - Confirmed with Anna: hidden pages stay reachable via direct URL (just removed from nav), which satisfies Zach's need to still reference them.
  - Set redirects from hidden pages to the "Recommendations for AI Building" page.
  - Zach to return over the following weeks to properly rework the hidden sections and bring them back into nav once ready.
- Zach acknowledged the original edit doc was partly informed by using Glean, which may explain why some of the original suggestions didn't fully hold up on review.

## Requirements

- Retire "Agent Rules" page → redirect to "Recommendations for AI Building."
- Rename references from "Agent Rules" to "repository rules" / "optional repository rules" throughout retained content (find-and-replace), while preserving the concept for teams not using Skills.
- Add "App Building phase" section to "Strategies and Prompting," positioned after Implementation phase / before Refining phase, with two suggested prompts (new app with Skills; existing app enhancement with Skills) plus a short Skills-context paragraph.
- Hide all guide subpages except "Recommendations for AI Building" and "Strategies and Prompting"; set redirects from hidden pages to the recommendations page; preserve direct-URL access for Zach's own reference.

## Decisions

- Move the guide's framing from "Agent Rules" to "Contentful Skills" as the primary approach; Agent Rules content is superseded, not deleted.
- Retire the standalone Agent Rules page entirely rather than just renaming it, since its content is now covered by the Skills-oriented sections.
- Keep the `AGENTS.md`-style "optional repository rules" concept alive as a companion/fallback for teams not adopting Skills, called out explicitly at the top of the relevant section.
- Short-term publishing approach: keep only 2 pages public (Recommendations for AI Building, Strategies and Prompting), hide the rest with redirects, to avoid confusing customers with stale Agent-Rules-based content while Zach reworks the remainder.

## Open Questions

- Does "Create Your Project" / "Tutorial: Building with AI" get fully replaced by the new recommended-steps flow, or partially retained? (Zach to map this — see Action Items.)
- Should the existing scenario-specific "app examples" in the tutorial section be removed or replaced with Skills-based equivalents?
- No confirmed timeline yet for when the remaining hidden sections will be reworked and restored to navigation (Zach estimated "next week" for an initial pass, given BRD cycle workload).

## Action Items

- **Zach**: Map the "Create Your Project" / "Tutorial: Building with AI" section — determine which steps/content (validation instructions, screenshots, the blog-post-metrics-sidebar example, app examples) are now handled behind the scenes by Contentful Skills vs. which pieces still need to remain as manual guide content, then propose the resulting structure to Anna. Target: within the next 1-2 weeks, alongside BRD cycle work.
- **Anna**: Rename "Agent Rules" page content to "repository rules" terminology, retire the page, and set a redirect to "Recommendations for AI Building." *(Anna-owned — tracked in this summary only.)*
- **Anna**: Add the new "App Building phase" section and two suggested prompts to "Strategies and Prompting." *(Anna-owned — tracked in this summary only.)*
- **Anna**: Hide all guide subpages except "Recommendations for AI Building" and "Strategies and Prompting," and set redirects from hidden pages back to the recommendations page. *(Anna-owned — tracked in this summary only.)*

## Links And Source References

- Raw transcript: [sources/misc/2026-07-09-app-building-guide-edits.txt](../../../sources/misc/2026-07-09-app-building-guide-edits.txt)
