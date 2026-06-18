---
name: personal-context-recall
description: Use when answering questions from Zach's personal-context repo, gathering work context, recalling meetings, finding what Zach knows about a topic, preparing manager updates, drafting status bullets, summarizing current work, checking action items, or connecting notes across personal-context projects, summaries, sources, actions, and open questions.
---

# Personal Context Recall

Use this skill to turn Zach's personal context repo into useful working memory. Prefer concise synthesis over dumping notes.

Do not use this skill for general company knowledge that is not in personal-context; use `knowledge-lookup` or `resource-lookup` for that.

Check: confirm the request is about Zach's work memory, notes, meetings, actions, or personal project context.

## Context Roots

Search these first:

- `/Users/zachary.yankiver/personal-context/indexes/master-index.md`
- `/Users/zachary.yankiver/personal-context/projects/**/index.md`
- `/Users/zachary.yankiver/personal-context/projects/**/summaries/`
- `/Users/zachary.yankiver/personal-context/projects/**/open-questions.md`
- `/Users/zachary.yankiver/personal-context/projects/**/customer-signals.md`
- `/Users/zachary.yankiver/personal-context/projects/**/people.md`
- `/Users/zachary.yankiver/personal-context/actions/board.md`
- `/Users/zachary.yankiver/personal-context/actions/items.json`
- `/Users/zachary.yankiver/personal-context/projects/**/sources/`

Check: list relevant files before the final answer. If no personal-context files match, say so and use the best fallback.

## Retrieval Workflow

1. Start with targeted `rg` searches over `/Users/zachary.yankiver/personal-context`.
2. Search exact nouns first: people, projects, meetings, customers, product areas, acronyms, and dates.
3. If results are broad, read the relevant index or processed summary before raw sources.
4. Read raw transcripts or source notes only when the summary is missing, ambiguous, or the user needs nuance.
5. Cross-check action items, open questions, and customer signals when the user asks what to do next or what matters.

Check: say whether the answer is based on a summary, raw source, action item, or inferred connection.

## Source Priority

Use this priority order:

1. Processed summaries in `projects/**/summaries/`
2. Project index pages and master index
3. `open-questions.md`, `customer-signals.md`, and `people.md`
4. `actions/board.md` and `actions/items.json`
5. Raw sources and transcripts in `projects/**/sources/`

Treat raw transcripts as evidence, not final output. Clean up transcript artifacts, speaker confusion, filler, and partial sentences.

Check: if sources conflict, name it and prefer the most recent summary unless raw evidence clearly overrides it.

## Synthesis Rules

Produce the requested shape:

- **Manager update**: 2-4 short bullets, plain language, insights first.
- **Status update**: completed, in progress, blockers, next steps.
- **Meeting recall**: who/when/topic, key takeaways, decisions, open questions, action items.
- **Question answering**: direct answer first, then supporting context and source files.
- **BRD/RFC input**: strategic framing, customer signals, requirements, risks, open questions.
- **Action review**: grouped by priority/status with source links.

Avoid overclaiming. If a source does not prove something, phrase it as "this suggests," "directionally," or "I found related context, but not a direct note."

Check: include only the detail requested, plus source file links when helpful.

## Style

Default to Zach's informal work voice: concise, collaborative, clear, and low on jargon. For manager updates, use plain language.

When drafting user-facing text, also apply the `writing-style` skill if available.

Check: remove unnecessary headers, caveats, and process notes unless requested.
