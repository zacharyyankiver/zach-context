---
title: "Canva Google Docs Importer Slack Thread"
date: 2026-06-17
source_type: slack_thread
projects: ["Applied AI Solutions"]
people: ["Zach Yankiver", "Tessa Curwen Walker", "Arjun Ganesh", "Calvin Kodian", "Canva Knowledge Management team"]
customers: ["Canva"]
topics: ["Google Docs Importer", "Authoring Workflows", "Structured Content Import", "Performance", "Drive Authentication"]
status: processed
confidence: medium
---

# Canva Google Docs Importer Slack Thread

Source Slack thread: https://contentful.slack.com/archives/C08UR0ZASFN/p1778454000241219

Referenced Canva testing deck: https://www.canva.com/design/DAHMPpt5GSc/6lQvfrHuKUO0ApQu3wmEvg/edit

Note: Glean retrieved the Slack thread but could not fetch the Canva deck content because the link requires Canva authentication. The deck should be treated as an external source reference, not as parsed context.

## Raw Thread Notes

- 2026-05-10: A Canva stakeholder introduced Tessa Curwen Walker to a Canva Knowledge Management expert who orchestrates writer authoring workflows and content tooling.
- The initial customer problem: Canva writers spent hours copying content into Contentful for Canva Create. They wanted feedback on:
  - How to make the authoring/import experience smoother.
  - How the Google Docs importer was shaping up on the roadmap.
  - Which Contentful features could help move writer authoring into Contentful.
- The thread linked a Zoom recording showing a Help Centre article edited in Google Docs and then represented in Contentful.
- A key concern was that Canva Help Centre articles nest content types inside content types, which may not translate cleanly from a Google Doc.
- 2026-05-20: The team planned a sync and offered to record/share a summary if not everyone could attend.
- 2026-05-25: Canva enabled the Google Docs importer and writers began testing. Early results were not successful.
- Reported importer behavior:
  - Importer continued running for more than 35 minutes.
  - One error appeared after 53 minutes.
  - Retrying the same draft produced the same error after 31 seconds.
  - A simple personal test document with a header and two-sentence paragraph imported in about 30 seconds.
- Tessa noted that 30+ minute import time should not be expected and offered to investigate.
- 2026-05-26: Zach replied that the team was aware of the pain and hoped to have the issue fixed within the next couple of days.
- 2026-05-29: Canva asked whether the demo document was a template and whether there was a Google Doc pattern/design that could improve import time.
- Tessa clarified that the demo was a Contentful marketing-site blog post and that known app performance issues were being worked on. She advised Canva to assume the problem was not caused by their specific file format unless they wanted Contentful to validate a sample file.
- Canva shared a Help Center template and then an updated version with indicators showing what entry types each section should map to.
- Calvin reviewed the PDF/template and, based on limited context, said the content type appeared simple and did not show an obvious issue with the type itself.
- 2026-06-09: Canva hit a "Reconnect Drive to continue" error saying the Drive connection had expired or was no longer valid.
- Canva tried:
  - Clicking "Reconnect Drive" on the error dialog.
  - Hard refresh.
  - Neither resolved the issue.
- Calvin recommended creating a support ticket so Product could track the issue.
- 2026-06-15: Canva shared a testing results summary deck and asked whether the issues were app-level bugs, known limitations, or template-changeable problems.
- 2026-06-17: Canva added more details to the slides and asked for Contentful's insights.
- A Contentful stakeholder summarized QBR discussion:
  - Performance issues with Google Docs integration are known product-team issues.
  - Product is working to fix some bugs.
  - A sync should be set up with Canva and Tessa to work through testing and feedback for the product team.

