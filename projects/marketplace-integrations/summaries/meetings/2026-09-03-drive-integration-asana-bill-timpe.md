---
title: "Drive Integration App Feedback (Asana — Bill Timpe)"
date: 2026-09-03
source_type: zoom_transcript
projects: [marketplace-integrations]
people: [Zachary Yankiver, Erin Sandoval, Bill Timpe, Jessie Xu]
customers: [Asana]
topics: [DAM Integration]
status: processed
confidence: high
---

# Drive Integration App Feedback (Asana — Bill Timpe) — 2026-09-03

## Executive Summary

Feedback/working session with Bill Timpe (Asana's digital platform manager for asana.com, Academy, Forum, and secondary services) on the Drive Integration app, run by Zach and Erin Sandoval (co-builders of the app). Bill uses Drive Integration to bridge Asana-originated content requests into Contentful via Google Docs, and is actively stress-testing it with real production-style documents. His "dream test" — a large, loosely structured multi-component page doc requiring ~13 components — successfully generated a preview/content tree but failed at entry creation with an unknown/409 error, which Zach captured via browser console/network logs to hand off to engineering. A simpler, more explicitly structured version of the same doc succeeded: 3 entries created, components correctly nested per a hierarchy Bill had specified in the doc, and rich text formatting (headers, bold) carried through cleanly. Bill surfaced several concrete gaps: no way to link/reference existing entries or DAM (Bynder) assets during import (net-new only in this release), a painful manual content-type-selection step for docs needing many components, and confusing/undiscoverable in-preview editing UX (during which an unexpected, unrecognized cursor/edit-mode-like interaction surfaced that neither Zach nor Erin could explain). Zach previewed two in-flight improvements — auto content-type prediction with a confirm/adjust step, and "import memory" that learns from prior similar imports to auto-map content types and fields — as the path to reducing this pain without requiring users to heavily restructure their source documents. Also opened a separate thread: Zach is building a two-way Asana ↔ Contentful task/entry sync app and wants to demo it to Bill for feedback in a future session.

## Key Context

- Bill's role: digital platform manager for Asana's digital services (asana.com, Academy, Forum, and secondary properties); focused on onboarding his team to new programs/enablement tools, sees Drive Integration as a way to quickly turn stakeholder/department-delivered copy into Contentful entries without manual copy-paste.
- Zach and Erin were the primary builders/drivers of the Drive Integration app ("no pun intended").
- Bill had tried the improved app experience for the first time this session; hadn't previously produced much direct customer feedback despite Zach actively seeking it (echoes the awareness/visibility gap theme also seen in the Stephanie Diaz and Brett Paglieri syncs).
- Session was recorded via Chorus (manually triggered mid-call after auto-record didn't kick in) plus Zach's personal AI note-taker.

## Customer Signals

- Bill's "dream" workflow: an Asana-originated form → reviewed in Asana → auto-exported (description, fields, attributes) directly into a Contentful instance. Currently the only direction Zach has built is the reverse (Contentful title/description → Asana task, with bidirectional commenting).
- Selecting content types for ~13 components in a single import was explicitly called "painful" (not difficult) — Bill would value an auto-suggested content-type list with a confirm/adjust/remove step.
- Bill's alternate idea: a templatized Google Doc (owned on his side) with component-type and content-model information (e.g., hyperlinks to existing content model entries) baked directly into the doc structure, so less-technical/distributed marketing teams don't need to learn the app's selection UI.
- Asana uses Bynder ("Binder") as their DAM; Bill did not include images in his test import for this reason. Strong interest in being able to drop a Bynder asset link (or raw media ID) into the Google Doc and have Drive Integration auto-populate the corresponding image/media field — flagged by Zach as a new "multi-integration" direction (Drive + Bynder working together), not the first time he's heard the request, worth exploring.
- Bill attempted (unsuccessfully) to link to existing Contentful entries from within the doc (e.g., an existing logo, a backlink) and have the import associate them rather than creating new entries — confirmed by Zach as an intentional v1 scope gap (net-new only), already a known item to solve for, and useful additional signal to prioritize it.
- Positive signal: nesting of components per a hierarchy Bill defined in his doc worked correctly and was called out as a major time-saver ("saves a lot of time of trying to find and connect").
- Positive signal: rich text formatting (headers, bold) carried through the import without manual reformatting.
- Bill could not intuitively figure out how to edit mapped content in the review/preview screen; while being walked through it, an unexpected cursor/edit-mode-like interaction appeared that surprised both Zach and Erin — Erin's best guess was that it relates to a keyboard-accessibility affordance in the UI, not an intended editing pattern.
- Bill hasn't productionalized the app yet; wants the "dream test" (large, loosely structured real doc) to succeed before going further, but described the pace of visible product iteration as "pretty exciting."

## Requirements

- Auto-detect likely content types/components from a Google Doc and present a confirm/adjust/remove step, instead of requiring fully manual selection for documents with many components.
- Support linking to existing Contentful entries (not just net-new creation) during import — e.g., existing logo assets, backlinks to other entries — to support hierarchical/nested reuse.
- Support a DAM (Bynder) asset link or media ID embedded in the source doc to auto-populate an image/media field, without requiring the user to separately open the DAM.
- Clearer, more discoverable in-preview editing UX for remapping content to the correct field/component after an import (current flow requires scrolling to find highlighted content with no clear entry point).

## Decisions

- None new; reaffirms the existing roadmap direction (content-type prediction + import-memory/learning) as the mechanism to reduce the manual-selection burden, rather than asking customers to heavily restructure their source documents.

## Open Questions

- Root cause of the unknown/409 error hit when creating entries from the large "dream test" document (diagnostic screenshots/console output captured for engineering follow-up).
- Whether/how to support a genuine multi-integration import path (Drive doc + Bynder DAM link in the same flow).
- Whether the unexpected cursor/edit-mode-like UI behavior observed during the review-screen walkthrough is a latent bug or an unintended side effect of existing keyboard-accessibility handling.
- Where "import memory" (learning from prior similar imports) should draw the line between full automation and user confirmation for content-type/field mapping.

## Action Items

- **Zach** — investigate the unknown/409 error surfaced when creating entries from Bill's large test document (network/console diagnostics already collected) and report back.
- **Zach** — follow up with Bill on prioritizing the surfaced enhancements: content-type auto-detection with confirm step, import-memory/learning from prior imports, and DAM (Bynder) asset-link auto-population.
- **Zach** — schedule a separate session to demo the Asana ↔ Contentful integration app he's building and get Bill's feedback.

## Links And Source References

- Raw transcript: [2026-09-03-drive-integration-asana-bill-timpe-transcript.txt](../../sources/2026-09-03-drive-integration-asana-bill-timpe-transcript.txt)
