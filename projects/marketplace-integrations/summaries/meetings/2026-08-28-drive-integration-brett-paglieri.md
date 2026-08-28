---
title: "Drive Integration Success Story & New UX Demo (Brett Paglieri)"
date: 2026-08-28
source_type: zoom_transcript
projects: [marketplace-integrations]
people: [Zachary Yankiver, Brett Paglieri, Denise]
customers: ["Contentful (customer zero — web team)"]
topics: [DAM Integration]
status: processed
confidence: high
---

# Drive Integration Success Story & New UX Demo (Brett Paglieri)

## Executive Summary
- Sync with Brett Paglieri on the Contentful web team (customer zero) who shared an unprompted Drive Integration success story: using it to build SEO/legal landing pages that were previously built by hand (SEO manager Asha, formerly Josh and Neal), now running ~8x faster (~20 hours saved per page).
- Brett built a "walking deck" slide (part of a larger internal customer-zero reference deck used by the web team, Neal, Tim, and Dev to demo internal tooling to prospects/customers in sales and post-sale conversations) featuring the Drive Integration app alongside Bynder, Loyalty(?)/DeepClone, Marketo, and Salesforce as marketplace integrations the web team uses. Brett gave Zach the slide and permission to reuse it internally, with the caveat that it shouldn't be sent externally to customers without context (e.g., by BDRs).
- Brett confirmed the import correctly parsed a single long Google Doc containing multiple chapters/pages, generating separate entries per chapter and their associated reference entries, based on matching pre-existing content types.
- Brett hit a reliability issue (import hung, had to restart, then took ~2 minutes after ~30) that Zach identified as a known backend timeout/Lambda job issue; Zach confirmed this class of bug has since been addressed in the new import experience.
- Zach live-demoed the new Drive Integration UX to Brett: import history list view, in-progress/ready-to-review states, a review modal showing all entries created by an import, and the ability to run multiple imports concurrently — noting the UX rework was a byproduct of fixing the backend crash/timeout issue.

## Key Context
- Brett hadn't tried the new app experience yet, citing how consumed the team has been by Salesforce-merger-related disruption (including a disliked new admin nav that hides the Apps section).
- This is one of the first pieces of direct positive customer feedback Zach has received on Drive Integration since launch, despite having been actively seeking feedback from customers.
- Brett met Denise (Figma integration PM) in Berlin recently (she was there for EXO-related work).

## Customer Signals
- Direct, enthusiastic positive feedback: "kudos to you and the team... thank you for personally saving me many hours of time" — reinforces that when customers do use Drive Integration successfully, the value is significant (~8x speedup on a previously fully manual SEO/legal content workflow).
- Confirms the earlier hypothesis from the Stephanie Diaz sync (see `2026-08-26-adobe-dam-drive-integration-stephanie-sync.md`) that awareness/visibility, not product quality, is likely the bigger blocker to adoption — Brett hadn't checked out the improved experience despite being told to, purely due to bandwidth/distraction from the acquisition.

## Requirements
- None new.

## Decisions
- None new; reaffirms that the new import-history/review UX should be positioned as a reason for churned or hesitant customers to revisit the app.

## Open Questions
- Whether the web team's "walking deck" (an internal sales/customer-zero reference asset) should be formally shared with or adapted by other GTM teams beyond this ad hoc exchange.
- Whether the phosphor icon set should be adopted for the Drive Integration app entry in the marketplace UI, matching the rest of the site (Brett noted the web team didn't use it for unclear reasons).

## Action Items
- **Zach**: Share Brett's Drive Integration success story and walking-deck slide with the team.
- **Zach**: Get a copy of Brett's full "walking deck" slide for internal reference.

## Links And Source References
- Raw transcript: `marketplace-integrations/sources/2026-08-28-drive-integration-brett-paglieri-transcript.txt`
