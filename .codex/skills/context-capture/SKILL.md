---
name: context-capture
description: Use when capturing, ingesting, categorizing, organizing, summarizing, or retrieving personal work context from pasted Zoom transcripts, meeting notes, Google Docs links, Slack excerpts, research notes, customer calls, discovery notes, or historical project artifacts into a private local context repository.
---

# Context Capture

## Default Repository

Use `~/personal-context` as the local-first context repository unless the user gives another path.

Expected starter structure:

```text
~/personal-context/
├── inbox/
├── indexes/
├── projects/
│   └── applied-ai-solutions/
├── sources/
└── templates/
```

If the repository does not exist, run:

```bash
python3 .codex/skills/context-capture/scripts/init_context_repo.py ~/personal-context
```

Verify by listing `~/personal-context/projects/applied-ai-solutions/index.md`. If the path is missing, stop and report the initialization failure.

## Ingestion Workflow

1. Identify the input type: Zoom transcript, meeting notes, Google Doc link, Slack excerpt, research note, or mixed artifact.
2. Extract metadata: title, date, source type, people, companies/customers, projects, products, links, tickets, repos, decisions, requirements, customer signals, open questions, and action items.
3. Read `references/taxonomy.md` before creating new top-level categories or project folders.
4. Propose a storage plan before writing durable files.

Storage plan format:

```text
Proposed storage:
- Raw source:
- Summary:
- Project index updates:
- Cross-links:
- Confidence:
- Needs confirmation:
```

Ask the user to confirm or adjust the plan unless they explicitly asked for no confirmation. Verify that the response clearly approves a location before writing files.

## Writing Files

Preserve raw evidence separately from synthesized context.

- Put raw or lightly cleaned transcripts under `sources/`.
- Put project-specific source copies under `projects/<project>/sources/` only when the source is primarily about that project.
- Put distilled meeting summaries under `projects/<project>/summaries/meetings/`.
- Put customer themes in `projects/<project>/customer-signals.md`.
- Put requirements in `projects/<project>/requirements/`.
- Put durable decisions in `projects/<project>/decisions/`.
- Update `projects/<project>/index.md` after every confirmed ingest.
- Update `indexes/master-index.md` when the artifact adds a new project, customer, decision, theme, or major source.

Every generated markdown artifact must start with YAML frontmatter:

```yaml
---
title: ""
date: YYYY-MM-DD
source_type: ""
projects: []
people: []
customers: []
topics: []
status: processed
confidence: low
---
```

Verify after writing by listing every created or modified file and confirming each has either frontmatter or is an index file.

## Action Tracking

After every meeting, transcript, or notes ingest, extract action items into `~/personal-context/actions/items.json` by default:

1. Read the generated summary's `Action Items` section.
2. Add every explicit Zach-owned or Zach-co-owned action item to the action tracker.
3. Do not add items owned only by other people; leave those in the summary.
4. De-duplicate against existing action items by title, owner, and source.
5. Use the `action-tracker` skill/script rather than editing `items.json` by hand.
6. Render the board after adding items and verify the status counts.

Only skip action tracking when the user explicitly asks to capture context without adding todos.

## GitHub Sync

After every confirmed ingest, sync the context repository to GitHub when it is a git repository with a configured remote:

1. Run `git -C ~/personal-context status --short --branch` and `git -C ~/personal-context remote -v`.
2. Stage the created/modified context files, index updates, and action tracker updates for that ingest. If prior uncommitted context files are already referenced by the same indexes, include them too so GitHub is not left with broken links.
3. Commit with a conventional docs commit, e.g. `docs: ingest <short context name>`.
4. Push the current branch to its upstream remote.
5. If there is no remote, no upstream, or push fails, report that clearly and include the local files that still need syncing.

Do not skip this for future context-capture requests unless the user explicitly asks to keep the context local only.

## Summary Format

Use this structure for meeting or transcript summaries:

```markdown
---
title: ""
date: YYYY-MM-DD
source_type: zoom_transcript
projects: []
people: []
customers: []
topics: []
status: processed
confidence: medium
---

# Title

## Executive Summary

## Key Context

## Customer Signals

## Requirements

## Decisions

## Open Questions

## Action Items

## Links And Source References
```

Omit empty sections only when they genuinely do not apply. Verify that `Open Questions` and `Action Items` are present for meeting transcripts, even if they say `None identified`.

## Retrieval Workflow

When the user asks a question that should use stored context:

1. Read `~/personal-context/indexes/master-index.md`.
2. Read the relevant project `index.md`.
3. Search the repository with `rg` for project names, people, customers, acronyms, and topic keywords.
4. Cite the local files used in the answer with absolute file links.

Verify retrieval by listing the files consulted. If no relevant context exists, say that clearly and suggest what source material would fill the gap.
