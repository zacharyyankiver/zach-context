---
title: "Citizens Advice — Drive Integration Testing Review"
date: 2026-11-12
date_estimated: true
source_type: zoom_transcript
projects: ["marketplace-integrations"]
people: ["Zachary Yankiver", "Tajinder Singh", "Matt HH", "Ceri Wild", "Chris Northwood"]
customers: ["Citizens Advice"]
topics: ["Drive Integration", "Google Docs Importer", "nested-entries", "rich-text-embedded-entries", "app-storage-learning", "Content Ops agent"]
status: processed
confidence: medium
---

# Citizens Advice — Drive Integration Testing Review — ~November 12 2026

> Date estimated. It's a mid-November call: the app-storage release is "next month… mid-December," and the transcript was exported 2026-11-13.

## Executive Summary

Matt (content designer) and Ceri Wild of Citizens Advice walked Zach through their Drive Integration test log, with CSM Tajinder Singh facilitating.

**Verdict:** it's "going in the right direction," but content designers won't adopt it until two issues are fixed:

1. **Nested embedded entries are missed.** On a large Advice page, the app created 23 of 41 entries. It missed all 18 Advisor callouts nested inside targeted (expandable) entries in rich text, including their body content.
2. **Entry types are only detected reliably when the author adds square-bracket labels** (e.g., `[advisor box]`) in the Google Doc. When labels are used, the label text leaks into the created entry or title.

Even as it is now, the app cuts a roughly 1-hour manual build to 20–30 minutes. Capturing nested entries would get it to about 10 minutes.

## Key Context

- **Citizens Advice content model:**
  - The "Advice Collection" rich-text body embeds Callout, Advisor Callout and Targeted (expand/reveal) entries.
  - Entries can nest up to about 6 layers deep.
  - Country targeting (Scotland vs. England & Wales) is set by radio buttons. The app correctly set Scotland-only on one callout.
- The test page was "Check how you can get housing benefits." Runs took about 3 minutes. Tests were done about 2+ weeks ago, so some recent releases may not be reflected.
- Smaller issues: some H2/H3 headings came through as body text.
- Zach demoed the backlog "Add entry" UI: after analysis, add a missing entry, choose the content type, assign doc content, and set where it nests.
- **Roadmap shared:**
  - The app-storage learning mechanism targets mid-December. It stores where content lives and how users remap it, not the content itself, so later imports improve.
  - The "add entry" feature would fast-follow, depending on capacity.
  - Longer term, the app would be bound to the Content Ops agent (natural-language import), which may reduce investment in the app's UI.

## Customer Signals

- Nested embedded entries in rich text (callouts inside targeted entries) are not detected. This blocks team rollout.
- Detecting entry types without explicit doc annotations; and when annotations are used, stripping them from output.
- Heading level (H2/H3) fidelity.
- Value is confirmed: roughly 50%+ time saved even now. Matt would use it for big pages today.

## Requirements

- Recursively detect and create nested embedded entries (entry-in-entry in rich text), including their body content.
- Infer entry types from content and context without square-bracket hints. If hints are present, consume and strip them.
- A post-analysis UI to add missed entries and place them in the nesting hierarchy.
- Preserve heading levels.

## Decisions

- None. Zach committed to reproducing the issues in a lower environment and following up.

## Open Questions

- Can the add-entry UI ship with or right after the December app-storage release, given holiday capacity?
- Will Citizens Advice preview the current app to their wider team before the fixes land? (Ceri to discuss internally.)

## Action Items

- **Zachary Yankiver:** Share Matt's issue log with the Drive Integration team and prioritize the nested-entry and type-detection fixes.
- **Zachary Yankiver:** Confirm with the team when the "add missing entry" UI can ship (with or after the mid-December app-storage release).
- **Zachary Yankiver:** Import the Citizens Advice content model JSON into a lower environment and reproduce the issues with their Google Docs.
- **Zachary Yankiver:** Notify Matt and Ceri when the app-storage learning release goes live (target mid-December).
- **Matt HH:** Share the Google Doc test links with Zach and flesh out the unclear notes in the test log.
- **Ceri Wild / Chris Northwood:** Export the content model JSON (without content) and send it to Zach.

## Links And Source References

- Raw transcript: [sources/2026-11-12-citizens-advice-drive-integration-testing-transcript.txt](../../sources/2026-11-12-citizens-advice-drive-integration-testing-transcript.txt)
- Related: [Asana Drive Integration feedback](2026-09-03-drive-integration-asana-bill-timpe.md), [Brett Paglieri success story](2026-08-28-drive-integration-brett-paglieri.md)
