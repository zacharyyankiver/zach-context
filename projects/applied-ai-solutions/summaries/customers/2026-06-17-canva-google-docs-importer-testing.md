---
title: "Canva Google Docs Importer Testing"
date: 2026-06-17
source_type: slack_thread
projects: ["Applied AI Solutions"]
people: ["Zach Yankiver", "Tessa Curwen Walker", "Arjun Ganesh", "Calvin Kodian", "Canva Knowledge Management team"]
customers: ["Canva"]
topics: ["Google Docs Importer", "Authoring Workflows", "Structured Content Import", "Performance", "Drive Authentication"]
status: processed
confidence: medium
---

# Canva Google Docs Importer Testing

## Executive Summary

Canva is testing the Google Docs importer for Help Centre and Canva Create authoring workflows. Their writers currently spend significant time copying content into Contentful, and they want a smoother path from Google Docs into structured Contentful entries.

The main signals are that complex/nested Help Centre content may be difficult to map from Google Docs, importer performance is poor or failing for realistic drafts, and Drive reconnection/authentication issues are blocking continued testing. Canva's testing deck identifies five recurring issues: multi-tab Google Docs are not supported, tag-style metadata does not auto-map, review preview is not functional enough, entry creation is unreliable on medium-complex articles, and mapped entries are not embedded into the article body.

## Key Context

- Canva's authoring workflow starts in Google Docs, then content is manually copied into Contentful.
- Their Help Centre articles use nested content types, which may make document-to-entry mapping difficult.
- Canva tested the Google Docs importer after it was enabled for their writers.
- Simple documents may import in roughly 30 seconds, but realistic drafts ran for 35 to 53 minutes before erroring.
- Retrying the same draft produced a much faster repeat error, suggesting the importer may cache or persist some template/content understanding after the first attempt.
- A Canva Help Center template was shared with indicators showing the intended Contentful entry-type mapping for each section.
- Calvin's initial review did not find an obvious content-type issue, though he noted the assessment was based on limited context.
- Canva later hit a "Reconnect Drive to continue" error that persisted after reconnect and hard refresh.
- The testing deck covered three article complexity levels: simple text-only articles, medium how-to articles with lists and screenshots, and complex multi-step/rich-format articles.
- Canva tested two template versions: V2.1, which mirrors Help Center document structure, and V2.2, which uses a table-per-entry structure closer to the Contentful data model.
- V2.2 improved some simple-case formatting and preview behavior, but medium and complex imports still failed or required workarounds.
- The complex case failed across both template versions for field mapping, transfer speed, and post-import editing.

## Customer Signals

- Canva wants writer-friendly authoring that starts in familiar tools and reduces manual copying into Contentful.
- The importer needs to handle realistic editorial templates, not only simple blog-style documents.
- Performance and reliability are central adoption blockers.
- Canva wants a clear separation between product bugs, known limitations, and template changes they can make themselves.
- They are engaged enough to provide templates, testing summaries, and detailed follow-up, making this a useful design-partner signal for import workflows.
- Canva is explicitly comparing natural authoring templates against Contentful-model-aligned templates, which makes this a strong signal for how much structure the importer should require from authors.

## Requirements

- Importer should provide acceptable performance for realistic Help Centre drafts, not just minimal docs.
- Importer should fail with actionable diagnostics rather than long-running attempts followed by generic errors.
- Drive reconnection/authentication recovery needs to work reliably or provide a supportable remediation path.
- Product/team feedback should categorize Canva's findings into:
  - Known bugs.
  - Known limitations.
  - Template/modeling changes Canva can make.
  - Issues requiring deeper product investigation.
- Contentful should review Canva's testing deck and Help Center template as concrete validation artifacts.
- Multi-tab Google Docs support is a must-fix for Canva's workflow or the app needs a clear pre-import limitation/warning.
- Embedding created entries into the article body is a must-fix for reducing manual post-import assembly.

## Decisions

- Canva should create a support ticket for the Drive reconnect issue so Product can track it.
- Contentful should set up a sync with Canva and Tessa to review the testing feedback and route it back to Product.

## Open Questions

- What specific importer bugs are already known and actively being fixed?
- Which Canva findings are caused by performance issues versus unsupported document/content-model patterns?
- Can Canva's Help Center template be adjusted to improve import success, or is the blocker primarily app-side?
- What should the expected import time be for a realistic structured Help Centre article?
- Does the importer persist or cache information from a failed first import attempt?
- What is the correct remediation path when "Reconnect Drive to continue" does not recover access?
- Should the importer support multi-tab Google Docs directly, or should the app enforce single-tab input before import starts?
- Is the intended review step a true editable mapping review, or only an informational preview?
- Should tag-style metadata such as Keywords and Discoverability be supported by auto-mapping?

## Action Items

- Review Canva's testing results deck: https://www.canva.com/design/DAHMPpt5GSc/6lQvfrHuKUO0ApQu3wmEvg/edit
- Set up a sync with Canva, Tessa, and relevant Contentful product/team contacts to walk through the testing findings.
- Route categorized findings back to the Google Docs importer product team.
- Follow up on whether the Drive reconnect issue has a support ticket and product owner.
- Use the local parsed deck notes when preparing follow-up: ../../sources/2026-06-17-canva-gdoc-contentful-testing-summary-pdf.md

## Links And Source References

- Slack thread: https://contentful.slack.com/archives/C08UR0ZASFN/p1778454000241219
- Canva testing deck: https://www.canva.com/design/DAHMPpt5GSc/6lQvfrHuKUO0ApQu3wmEvg/edit
- Local raw source: ../../sources/2026-06-17-canva-google-docs-importer-slack-thread.md
- Local parsed PDF source: ../../sources/2026-06-17-canva-gdoc-contentful-testing-summary-pdf.md
