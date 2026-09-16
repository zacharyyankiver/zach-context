---
title: "GDocs App Walkthrough (Zach & Alex Wake)"
date: 2026-09-14
source_type: zoom_transcript
projects: ["applied-ai-solutions"]
people: ["Zachary Yankiver", "Alex Wake"]
customers: ["Pinterest"]
topics: ["drive-integration", "content-ops-agent", "learning-memory", "mcp"]
status: processed
confidence: medium
---

# GDocs App Walkthrough (Zach & Alex Wake)

## Executive Summary

Zach gave Alex Wake a live tour of the Google Drive import app, with the explicit end goal of figuring out how this workflow (and its learnings) should feed into the Content Ops agent and a platform-wide "learning memory" service Tyler/Ivo are building via Simple Storage. Zach walked the import flow (doc selection → content-type mapping → optional image inclusion → tab handling → agent run → human-in-the-loop review/edit stage), narrating known UX gaps along the way: content-type selection is manual/cumbersome for docs with many types (should be more suggestive/pre-populated); the review screen doesn't clearly indicate view-only mode or support hover-to-see-mapping as intended; long/complex documents can time out and silently stall (an AI platform task-duration restriction); and a customer document with numeric-looking-but-actually-string fields (dimensions in cm/inches) confused the agent's field-type inference and caused a stalled run. A recurring theme was field-remapping-as-a-learning-signal: when a user manually corrects where content lands (e.g., moving a label from one nested content type to another), Alex sees that correction as exactly the kind of signal a platform-wide learning/memory layer should capture and reuse for future imports — with an open legal question Zach flagged about whether it's safe to store actual document content (potentially unpublished/sensitive) versus just metadata like doc titles and content-type associations. The two also discussed a bigger architectural idea: exposing this same Drive-import logic through the Content Ops agent/MCP interface instead of (or in addition to) the standalone app, which raises open questions about Google OAuth in an agent context, and reinforces the need for some kind of "review as a platform primitive" so any agent-driven workflow can hand off to a lightweight, reusable review UI.

## Key Context

### Import Flow Walkthrough
- Two live examples were shown: (1) an internal Contentful blog entry (meta description, slug, header image, published date, author, rich text body with images) and (2) a real customer document — Pinterest's help-center-style doc with tables, body content, and a metadata/tags table.
- Flow: select the Google Doc → select which content types the doc should map to/create entries for → optionally include images (yes/no, since customers may have their own DAM or want placeholders) → optionally select specific tabs vs. all tabs if the doc has multiple → kick off the agent run → land on a review screen.
- Content-type selection step: currently fully manual, and Asana feedback specifically flagged this as cumbersome for docs implying many content types/entries. Zach's proposed fix: make the agent suggestive (pre-populate likely content types based on doc structure/title inference) rather than requiring the user to enforce selection upfront — but this changes the agent workflow, since today the agent does zero analysis before this step (a deliberate choice to keep the workflow shorter/faster).

### Review Stage UX Gaps (self-identified by Zach)
- Review screen doesn't clearly communicate it's in "view only" mode (a known bug — should show that state clearly).
- Hover-to-see-field-mapping only works in edit mode, not view-only, where it should also work (bug).
- Users must toggle between individual entries to see/edit that entry's specific mapping — not intuitive.
- Editing example demoed live: moving a mapped field (e.g., an "internal label") from one nested content type (page) to another (page content wrapper) via "edit content mapping" — functions correctly but the UX for doing this remapping is not intuitive.
- Long-document failure mode: large/complex docs can trigger timeouts during entry creation and the run just stalls/crashes without failing cleanly — attributed to an AI platform time-boxing restriction on agent task duration. Known enhancement planned: auto-fail or allow manual deletion of stuck in-progress runs after some threshold.
- Field-type inference bug: a customer document had "dimensions in cm / dimensions in inches" as plain string fields, but the agent misread them as numeric fields and didn't know how to handle the mismatch, causing a stalled/bugged run. Zach flagged this as edge-case-y (likely a prompt-tuning gap) rather than representative of a broader problem.
- Explicit product philosophy shared: the review/edit UI intentionally does not try to fully replicate the entry editor — once entries are created, further fine-grained edits should happen in the normal draft-entry editor, not in this remapping UI. The remapping UI's real purpose is cross-entry/cross-content-type remapping before final creation.

### Learning/Memory Opportunity Discussion
- Alex's framing: every time the agent runs an import and observes (a) the document's structure/type and (b) which content types the customer ultimately selected, that pairing could be stored as a reusable signal — first as a suggestion mechanism for content-type selection, and second (raised later) as a general field-mapping-correction memory (if a user moves a field from one place to another, that correction itself is a learning signal for future imports of similarly-structured docs).
- Zach floated a lighter starting point given legal uncertainty: store only the doc title + associated content types (not full document content) as the minimal viable learning signal, letting the agent infer likely content types for similarly-named future docs.
- Open legal/compliance question (unresolved): is it permissible to store actual document content — which could be sensitive/unpublished information — in this learning layer, or should storage be restricted to metadata only? Zach flagged this needs further thought and isn't yet answered.
- Zach connected this to a related capability gap: this Drive-import path only supports **net-new entries**. A likely nearer-term win for the Content Ops agent (separate from the "learning from corrections" angle) is using knowledge of *what was just imported* (e.g., "these 5 new blog entries") to drive a follow-up operational step — e.g., "now add these existing author references to all 5" — essentially giving the agent short-term working context about a batch of newly created entries rather than long-term learned memory. Alex cautioned this could scope-balloon if every created entry needs a stored description; simpler to just have the agent query "most recently imported N entries" contextually.

### Broader Architecture Idea: Content Ops Agent / MCP Path for Drive Import
- Alex floated reusing the exact Drive-import mapping logic Zach's team built, but exposed through an agent (Content Ops agent, or a general MCP) instead of the standalone app — the user would upload doc(s) via chat, the agent runs the same mapping logic, and a review screen would still be needed for the human-in-the-loop step.
- Zach's pushback: the biggest blocker isn't logic reuse, it's authentication — there's no clear path today for a user to OAuth into Google Drive through the Content Ops agent chat interface the way the app currently handles it.
- Alex's counter-scenario: this would matter more once Content Ops agent is exposed via MCP to external clients (Claude, ChatGPT, etc.), where a user might already be authenticated in that context — acknowledged as speculative ("a lot of ifs, buts, and maybes").
- Zach noted a second blocker regardless of interface: even via MCP, the agent still needs write access to create entries in Contentful, so the auth problem doesn't fully disappear.
- Zach's broader read: this agent-native workflow (rather than app-native) is likely the direction customer usage is trending, based on what he's seeing across customers generally.
- Alex suggested the existing review-step UI could become a general-purpose reusable "review artifact" primitive — the agent could just send the user a link to review/adjust predicted work, regardless of which underlying workflow produced it — reinforcing a recurring theme (also surfaced in the Zach/Ben 1:1 same week) that "review" may need to become a first-class platform primitive.

## Customer Signals

- Asana: docs containing a long list of implied content types/entries make the manual content-type-selection step in Drive Integration cumbersome.
- Pinterest: praised the Drive Integration for saving significant time on a complex nested-table/metadata-heavy document; used as the live demo example of a large nested result.
- Unnamed customer: document used string-typed dimension fields (cm/inches) which the agent misclassified as numeric, causing a stalled import — flagged as likely an edge case requiring prompt-level fixes.

## Requirements

- Improve/replace fully-manual content-type selection with a suggestive, pre-populated recommendation the user can adjust.
- Fix review-screen "view only" state indication and hover-to-see-mapping behavior (should work in both view and edit modes).
- Add a timeout/auto-fail (or manual delete) mechanism for stuck in-progress import runs.
- Investigate and correct field-type inference for string fields that resemble numeric data (e.g., dimensional measurements).
- Any future learning/memory storage design must resolve the open legal question on whether raw document content (vs. metadata like title + content-type mapping) is safe to persist.

## Decisions

- No final architecture decision made; this was an exploratory/knowledge-transfer session for Alex ahead of him writing a platform-wide learning-service doc.
- Confirmed direction (already in motion, not decided here): learning/memory storage will likely build on the Simple Storage work Tyler and Ivo are doing as part of a platform-wide initiative.

## Open Questions

- Are Contentful/legal permitted to store actual document content (vs. only metadata) for the purposes of improving future agent imports?
- Should content-type-selection learning be based on document title/naming patterns, document structure, or both?
- Is there meaningful overlap between "learning from Drive-import corrections" and how the Content Ops agent should learn from its own general content-creation mistakes (e.g., not specifying a field)?
- How would Google OAuth be handled if Drive import were exposed through the Content Ops agent or an MCP interface instead of the standalone app?
- Should "review" become a general-purpose, reusable platform primitive (a shareable review-artifact link) rather than something rebuilt per-workflow?
- Does Alex have/need data on the actual number of edits customers make per import, to quantify the opportunity size for improving the mapping/review step?

## Action Items

### Alex Wake
- [ ] Write up the platform-wide learning-service doc informed by this walkthrough and send to Zach when finished.

### Zach
- [ ] Give further thought to the legal/compliance question of what can safely be stored (raw content vs. metadata only) for import-learning purposes.

## Links And Source References

- Raw transcript: [`sources/2026-09-14-gdocs-app-walkthrough-alex-wake-transcript.txt`](../../../../sources/2026-09-14-gdocs-app-walkthrough-alex-wake-transcript.txt)
- Related: [Zach & Ben 1:1 — September 16 2026](2026-09-16-ben-1-1.md) (follow-up discussion on Content Ops agent direction, CSV import as a prerequisite, and the same "review as a primitive" idea)
- Related (marketplace-integrations project): [Drive Integration App Feedback (Asana — Bill Timpe) — September 3 2026](../../../marketplace-integrations/summaries/meetings/2026-09-03-drive-integration-asana-bill-timpe.md)
- Related (marketplace-integrations project): [Drive Integration Success Story & New UX Demo (Brett Paglieri) — August 28 2026](../../../marketplace-integrations/summaries/meetings/2026-08-28-drive-integration-brett-paglieri.md)
