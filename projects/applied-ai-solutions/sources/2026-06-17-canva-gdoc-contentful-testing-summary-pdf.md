---
title: "GDoc to Contentful - Testing Summary"
date: 2026-06-17
source_type: pdf_deck
projects: ["Applied AI Solutions"]
people: ["Abegail Cruz", "Canva Knowledge Management team"]
customers: ["Canva"]
topics: ["Google Docs Importer", "Contentful Import", "Authoring Workflows", "Structured Content Import", "Performance", "Field Mapping"]
status: processed
confidence: high
---

# GDoc to Contentful - Testing Summary

Local PDF: `/Users/zachary.yankiver/Downloads/GDoc to Contentful - Testing Summary.pdf`

Original Canva deck link: https://www.canva.com/design/DAHMPpt5GSc/6lQvfrHuKUO0ApQu3wmEvg/edit

## Metadata

- Title: GDoc to Contentful - Testing Summary
- Author: Abegail Cruz
- Creator: Canva
- Created: 2026-06-17
- Pages: 16

## Testing Approach

Canva tested three Help Center articles across increasing complexity levels:

- Simple: Short text-only article with one to two headings, no images, and no tables. Example: Profile Settings.
- Medium: Standard how-to article with multiple headings, lists, and one to two screenshots. Example: Log in faster and more securely with a Passkey.
- Complex: Feature overview or multi-step troubleshooting guide with rich formatting, multiple images, possibly a table or embedded link. Example: Turn images into editable layers with Magic Layers.

Canva tested two Help Center template versions:

- V2.1: Mirrors the Help Center format and reads more naturally as a document.
- V2.2: Table-per-entry structure that more closely mirrors the Contentful data model.

Both templates were tested against the same six testing areas and the same three article complexity levels.

## Testing Areas

- AI-assisted field mapping: Fields auto-map to the correct content type without manual input.
- Review step before entry creation: Mapping is shown for review before entry creation and can be adjusted.
- Formatting preservation: Headings, paragraphs, and lists are preserved on import.
- Image preservation: Images transfer with correct placement and no quality loss.
- Preview preparation / transfer speed: Import completes without timing out, with time taken noted.
- Post-import edit experience: Draft entry arrives in a usable state with minimal cleanup before publishing.

## Overall Findings

The deck identifies five recurring issues across all complexity levels and both template versions:

1. Multi-tab Google Docs are not supported.
   - Severity: Must-fix.
   - Multi-tab imports consistently failed or timed out.
   - Canva had to create single-tab copies to continue testing.

2. Tag-style metadata does not auto-map.
   - Severity: Nice-to-have.
   - Keywords and Discoverability came back blank wherever applicable.
   - Manual metadata entry is required regardless of template or complexity.

3. Review preview is not functional enough.
   - Severity: Nice-to-have.
   - The pre-creation preview does not reflect how entries will appear in Contentful.
   - Unmapped fields cannot be corrected before entries are created.

4. Entry creation is unreliable on medium-complex articles.
   - Severity: Must-fix.
   - V2.1 complex timed out.
   - V2.2 medium hit an unknown creation error.
   - Retries, hard refreshes, and workarounds were needed, and some attempts failed entirely.
   - Canva interpreted this as a signal that the app struggled with content volume regardless of template structure.

5. Entries are not embedding in the article body.
   - Severity: Must-fix.
   - Task and other entries were mapped or created correctly but were not embedded into the article body.
   - Manual effort is required to set them up as intended in the final article.

## Results Matrix Summary

V2.1:

- Simple:
  - Field mapping: Partial.
  - Review step: Pass.
  - Formatting: Partial.
  - Transfer speed: Partial.
  - Post-import edit: Fail.
- Medium:
  - Field mapping: Partial.
  - Review step: Pass.
  - Formatting: Partial.
  - Transfer speed: Partial.
  - Post-import edit: Fail.
- Complex:
  - Field mapping: Fail.
  - Review step: Pass.
  - Formatting: Partial.
  - Transfer speed: Fail.
  - Post-import edit: Fail.

V2.2:

- Simple:
  - Field mapping: Partial.
  - Review step: Partial.
  - Formatting: Pass.
  - Transfer speed: Partial.
  - Post-import edit: Partial.
- Medium:
  - Field mapping: Partial.
  - Review step: Pass.
  - Formatting: Fail.
  - Transfer speed: Pass.
  - Post-import edit: Fail.
- Complex:
  - Field mapping: Fail.
  - Review step: Fail.
  - Formatting: Fail.
  - Transfer speed: Fail.
  - Post-import edit: Fail.

## Detailed Test Notes

- V2.1 simple:
  - Keywords/Discoverability blank.
  - Callouts created but empty.
  - Preview works, but does not reflect final layout.
  - Numbered steps lost; bold retained.
  - Multi-tab failed; single-tab copy imported in about five minutes.
  - Entries created but not embedded in article body.

- V2.1 medium:
  - Same field-mapping gaps.
  - Tasks were not mapped to article body.
  - Preview functional but not user-friendly.
  - Steps were not numbered, bullets were removed, and bold was inconsistent.
  - Multi-tab workaround needed.
  - Tasks/steps were not embedded; significant cleanup needed.

- V2.1 complex:
  - Task entries were not embedded.
  - Preview functional but not user-friendly.
  - Headings applied to whole sections; numbers and bullets removed.
  - YouTube video ID mapped to the name field instead of the ID field.
  - Import timed out after 20 minutes and required two hard refreshes.
  - Post-import editing was not assessed because entry creation timed out.

- V2.2 simple:
  - Tasks/steps were not embedded.
  - Troubleshooting fields blank.
  - Accessible preview, but unmapped fields could not be fixed pre-creation.
  - Numbered steps, bold, italic, and callout/task references were preserved.
  - Standalone Google Doc was needed; second attempt succeeded.
  - Manual cleanup was limited to Keywords/Discoverability.

- V2.2 medium:
  - Free-text fields mapped.
  - Keywords/Discoverability missed.
  - Full preview showed all entries and was reviewable.
  - Creation failed before formatting inspection.
  - Preview loaded quickly with no errors.
  - Unknown error; no entries created.

- V2.2 complex:
  - All entry types were detected.
  - "How to Import failed (help)" had no content.
  - Full preview showed all entries and was reviewable.
  - Import failed before formatting, transfer, or post-import inspection.

