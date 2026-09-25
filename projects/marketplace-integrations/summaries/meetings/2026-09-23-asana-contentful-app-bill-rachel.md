---
title: "Asana ↔ Contentful App Demo & Feedback — Bill Timpe, Rachel Rosin, Jessie Xu"
date: 2026-09-23
source_type: zoom_transcript
projects: ["marketplace-integrations"]
people: ["Zachary Yankiver", "Bill Timpe", "Rachel Rosin", "Jessie Xu"]
customers: ["Asana"]
topics: ["DAM Integration"]
status: processed
confidence: high
---

# Asana ↔ Contentful App Demo & Feedback — September 23 2026

## Executive Summary

Zach demoed his in-progress, solo "vibe coded" Asana ↔ Contentful sync app to Bill Timpe, joined partway through by Rachel Rosin (Asana partnerships/product) and briefly by Jessie Xu. Zach explained the app came from strong customer signal to "integrate with Asana" without much further detail, and he's using this session to pressure-test feature scope directly with Asana's own team rather than guessing. The live demo was hampered by a last-minute pivot from OAuth back to personal-access-token auth (OAuth work is in progress but not finished), so the Asana connection itself failed mid-demo, but Zach walked through the configuration UI (content-type + workspace/project selection), the entry sidebar (task description/comment sync), and existing app-action automations (create Asana task on entry creation; trigger actions on Contentful status changes). Bill and Rachel's core recommendation: don't try to build every possible downstream Asana workflow (e.g., auto-creating QA subtasks) inside the Contentful app — trigger from Contentful into a well-defined Asana state/status, then let customers configure their own Asana-side automations from there, since Asana customization varies too much per customer to hardcode centrally. Key concrete feature requests: two-way status-field sync (Contentful entry status ↔ Asana custom field), support for updating existing Asana fields (not just descriptions), and custom-field mapping generally. Bill also flagged pulling nested/top-level content-reference URLs (where an entry actually lives on the front end) into the Asana task as valuable added context for reviewers. The session closed with a partnerships thread — Rachel shared that Tony Lamb leads partner/account management for Asana's integrations team, to be looped in alongside Contentful's Adam Weinstein for a potential joint go-to-market story; the group also discussed marketplace listing questions (Contentful Marketplace: yes; Asana App Marketplace: undecided, no two-way integration technically required).

## Key Context

- **Origin/motivation**: Zach is a PM on Marketplace and Applied AI Solutions; took on this Asana integration as a solo build because there wasn't team capacity, driven by strong but under-specified customer signal ("we want to integrate with Asana"). This session was explicitly to get feature/scope feedback directly from Asana rather than assume.
- **Auth status**: Actively migrating from personal-access-token auth to OAuth for improved security; the OAuth work isn't complete, so Zach had to fall back to PAT minutes before the call, which then also failed live during the demo (connection had to be re-established).
- **Configuration UI (as demoed)**: choose which content type(s) the app should appear on, then select the target Asana workspace and one or more projects. Zach had a pre-built test Asana workspace with sample tasks/statuses for demo purposes.
- **Entry sidebar functionality (as demoed/described)**: once connected, an entry shows the linked Asana task's description (editable, syncs back to Asana) and supports adding comments; description-update and comment-add are currently separate buttons — Zach flagged combining them as a possible UX simplification.
- **Automations already built and tested by Zach (via Contentful app actions)**:
  - On new entry creation → create a corresponding Asana task (already tested and working, per Zach).
  - On entry status change (e.g., draft → published) → trigger an action in Asana.
- **Automation not yet built**: syncing an Asana task's status field based on what happens in Contentful (e.g., on publish, move Asana task to "Done") — identified live as a likely valuable next feature.
- **Bill's Asana admin perspective — status/custom fields**: connecting Contentful entry status to an Asana custom status field would let Asana's own rule engine trigger downstream actions (assigning reviewers, triaging into a content-library project, etc.) — Bill's view is Contentful shouldn't try to replicate that logic, just reliably deliver the status signal into Asana.
- **Core architectural recommendation (Bill, echoed by Rachel)**: avoid over-building Contentful-side automation logic for Asana-specific workflows (e.g., auto-creating a QA subtask when an entry moves through review). Asana customization varies wildly customer-to-customer; better to have Contentful reliably fire a status/trigger signal into a defined Asana state, and let each customer build their own Asana automation rules on top (Rachel: "let people figure it in Asana... you try to plan for too much automation in Contentful, the delta to getting it into their environment might be different for each use case").
- **Speed bump theme (Bill)**: a recurring friction point on Bill's team is getting people to move between Asana and other tools (e.g., Contentful) to review/QA content, even with a preview environment already reducing friction — motivating requests to surface more Contentful context directly inside Asana rather than requiring a context switch.
- **Nested/top-level content reference idea (Bill)**: pulling in the top-level entry/page URL where content will actually live on the front end (not just the immediate entry, but the top-level page it's nested under) into the Asana task would give reviewers clearer tracking of "where work is happening" without leaving Asana. Zach connected this to reference-tree traversal (surfacing other entries referencing/related to the one tied to the task).
- **Field-sharing/config idea (Zach, validated by Bill/Rachel)**: rather than hardcoding what info transfers to Asana, let customers configure (in the app config, or via a Contentful workflow trigger) which entry fields get shared to Asana on specific triggers (e.g., "on update, pass over these fields as a task comment/description addition"). Rachel gave a concrete example: a taxonomy value change should generate a notification/comment in Asana so the team knows about it.
- **Bill's two priority feature asks, ranked**: (1) updating existing Asana fields (not just creating new ones) — called out as more important than creation, since description-updating already works but broader field updates (assignee, due date, dependencies) do not yet; (2) custom-field mapping from a Contentful field to an existing Asana custom field, e.g., a status-type custom field ("test case" cited as Asana's real example from Bill's own project) used to trigger Asana rules/automations and to sort/organize within Asana portfolios.
- **AI/future value framing (Bill)**: as Asana builds more AI into their own tool, well-structured custom fields (and by extension, comments/history synced from Contentful) become more valuable as reference/training context at an organizational level.
- **Rachel's addition — comments as AI training signal**: syncing comments (not just fields) creates a fuller activity record that AI tooling can be trained to read as history.
- **Prioritization framing Zach proposed and got informal validation on**: current functionality (create task, sync description, comment sync, on-create and on-status-change automations) is roughly "good enough" for most use cases; two-way status/custom-field sync and updating-vs.-creating existing fields are the highest-value near-term additions; everything else (auto-subtask creation, deep field automation) is lower priority / a "nice to have."
- **Timeline**: Zach is targeting a release "next month" and plans to spend significant time on this in the near term.
- **Partnerships/go-to-market thread**: Zach asked whether Rachel/Bill knew who owns partnerships on Asana's side so Contentful's Adam Weinstein (who owns integration-partner relationships) could connect for a potential shared go-to-market story. Rachel identified **Tony Lamb** as head of partner development/account management for Asana's integrations product team (shared via chat). Zach will confirm whether Adam has already reached out to Tony.
- **Marketplace listing discussion (raised by Jessie Xu)**: confirmed this app is intended to live on the Contentful Marketplace. Whether it should also live on Asana's own app marketplace is undecided — Zach noted the integration does not require an Asana Marketplace listing to function (no two-way Asana-side marketplace app needed, unlike some other Contentful integrations that do require bidirectional marketplace presence), but a joint/shared marketplace presence could be worth exploring if it doesn't create user confusion. Rachel confirmed Asana does have an app marketplace and is open to exploring "if stars align."
- **Rachel's read on Asana product-team focus**: her product team is particularly focused on functionality for marketers specifically, and considers this Contentful↔Asana integration a strong fit for that focus — offered to help get further internal eyes on it, especially if Adam hasn't already connected with Tony Lamb.
- **Context for Rachel's involvement**: Bill looped Rachel in mid-call partly because of prior (roughly year-old) discussions about an Asana↔Contentful integration involving a company called "Altuto" — referenced as an old/half-forgotten thread, not something currently active.

## Customer Signals

- Bill (Asana, digital platform/ops): wants two-way status-field sync between Contentful entry status and an Asana custom field so Asana's own rule engine can trigger reviewer assignment, due-date setting, and portfolio/library triage automatically.
- Bill: explicitly ranked "update existing fields" above "create new tasks" as the more valuable capability gap to close next — description-updating already works, but assignee/due-date/dependency updates and custom-field mapping do not yet.
- Bill: custom-field mapping (e.g., a Contentful-driven update to an Asana "test case"-style status custom field) would help trigger Asana rules and improve sorting/organization at the portfolio level.
- Bill: pulling in the top-level/nested front-end URL of where content will actually publish would give reviewers better at-a-glance tracking without leaving Asana.
- Bill: previously tried using Contentful workflows for QA management, but found information-sharing between Contentful and Asana insufficient — more granular per-step triggering into Asana would add real value.
- Rachel: syncing comments (not just fields) creates a fuller activity/history record valuable as AI training/reference context, especially as Asana builds more AI into its own product.
- Rachel: recommends against building deep Asana-side automation logic inside the Contentful app — better to reliably signal into Asana and let customers build their own Asana automations, since customization varies heavily per customer.
- Jessie Xu (internal, Marketplace-adjacent question): confirmed customer/marketplace-facing intent — asked directly whether this would live on the Contentful Marketplace (yes) and the Asana App Marketplace (undecided, not required for the integration to work).

## Requirements

- Complete OAuth-based authentication (currently incomplete; PAT is the working fallback) to make the integration production-secure.
- Support updating existing Asana fields from Contentful (assignee, due date, dependencies), not just the description field, which already works.
- Support Contentful → Asana custom-field mapping (e.g., a status-style custom field), configurable per customer/project rather than hardcoded.
- Support two-way (or at minimum a reliable Contentful → Asana) status sync: on Contentful entry status change (e.g., publish), update a corresponding Asana status/custom field.
- Support Contentful-configurable field sharing on trigger (e.g., "on update, send field X as a comment/description update to Asana") rather than a fixed set of synced fields.
- Consider surfacing the top-level/nested front-end content reference (where the entry will actually live/publish) as context passed into the Asana task.
- Consider syncing comments bidirectionally (already partially supported) to build a fuller activity-history record.
- Combine the separate "update description" and "add comment" UI actions into a single action if feasible (minor UX simplification Zach flagged himself).

## Decisions

- Zach will not attempt to replicate Asana-side workflow automation logic (e.g., auto-creating QA subtasks) inside the Contentful app; instead the app should reliably fire status/field signals into Asana and let customers configure their own Asana automation rules on top — validated directly by both Bill and Rachel.
- The app does not require a companion Asana Marketplace listing to function; Contentful Marketplace listing is the confirmed distribution path. A parallel Asana Marketplace listing remains an open, non-blocking possibility.
- Near-term prioritization: ship current core functionality (task creation, description/comment sync, creation- and status-change-triggered automations) as sufficient for most use cases; treat two-way status/custom-field sync and "update vs. create" field support as the next-highest-value additions; treat deeper Asana-side automation (e.g., auto-subtask creation) as lower priority / customer-configurable in Asana itself.

## Open Questions

- Has Adam Weinstein (Contentful, integration partnerships) already reached out to Tony Lamb (Asana, partner development)? Zach to confirm and connect them if not.
- Should this integration also be listed on Asana's own app marketplace, or would that create user confusion given no two-way marketplace dependency is technically required?
- What's the right mechanism (app config vs. Contentful workflow-triggered field sharing) for letting customers choose which fields/content gets shared to Asana and when?

## Action Items

- **Zach (owner)**: Finish OAuth authentication flow for the Asana integration (currently incomplete, blocking the more secure connection method demoed today).
- **Zach (owner)**: Build support for updating existing Asana fields (assignee, due date, dependencies) beyond the current description-only update capability.
- **Zach (owner)**: Explore custom-field mapping from Contentful fields to existing Asana custom fields (e.g., status-style fields).
- **Zach (owner)**: Build Contentful → Asana status/custom-field sync (e.g., on publish, update a corresponding Asana status field).
- **Zach (owner)**: Confirm with Adam Weinstein whether he has already connected with Tony Lamb (Asana partner development) on a joint integration go-to-market story; share Tony Lamb's name/role if not.
- **Zach (owner)**: Once the app is in a more stable/demoable state, send Bill and Rachel a video walkthrough for additional feedback (Bill confirmed he's open to this).
- **Zach (owner, lower priority)**: Consider surfacing top-level/nested front-end content reference URLs and configurable field-sharing-on-trigger as follow-on features after the near-term priorities above.

## Links And Source References

- Asana test workspace: pre-built by Zach with sample tasks/statuses for demo purposes (no external link captured).
- Referenced (not linked): a prior, roughly year-old Asana↔Contentful integration discussion involving a company called "Altuto," recalled by Rachel and Bill.
- No explicit GitHub repo, Jira ticket, or marketplace listing URLs were shared in the transcript.
