# Personal Context

Local-first private context repository for work notes, transcripts, action items, and synthesized project knowledge.

## Repository Layout

- `projects/` stores captured project context, meeting summaries, source transcripts, people notes, open questions, and customer signals.
- `actions/items.json` is the source of truth for owned and co-owned action items.
- `actions/board.md` is the persisted Markdown/Kanban view generated from `items.json`.
- `actions/app/` contains the local interactive action board.
- `indexes/master-index.md` is the top-level context index.
- `Skills/` indexes personal-context skills for GitHub browsing.
- `.codex/skills/` stores the canonical skill files used by Codex.
- `templates/` stores reusable capture templates.

## Local Action Board

Run the interactive board from this repository:

```bash
node actions/app/server.mjs
```

Then open:

```text
http://127.0.0.1:4177/
```

The board supports:

- Dragging cards between `To Do`, `In Progress`, `On Hold`, `Done`, and `Wont Do`.
- Changing priority from the small dropdown in the top-right of a card.
- Opening `More info` to recover meeting context, source action bullets, related notes, people/topics, and source links.
- Archiving cards without deleting them.
- Restoring archived cards from the Archive view.

## Claude Code Setup

This repository is intentionally plain files plus a small Node.js local app, so it can be used from Claude Code if needed.

1. Clone the private repo:

   ```bash
   git clone git@github.com:zacharyyankiver/zach-context.git ~/personal-context
   cd ~/personal-context
   ```

2. Confirm Node.js is available:

   ```bash
   node --version
   ```

3. Start the action board:

   ```bash
   node actions/app/server.mjs
   ```

4. In Claude Code, use this repository as the working context and tell Claude:

   ```text
   Use ~/personal-context as my personal context repository. Read Skills/README.md first for available personal-context skills. The canonical skill files live in .codex/skills/.

   For context capture, follow .codex/skills/context-capture/SKILL.md.
   For answering questions or drafting updates from stored context, follow .codex/skills/personal-context-recall/SKILL.md.

   Action items live in actions/items.json, the generated board is actions/board.md, and the interactive board runs with node actions/app/server.mjs.
   ```

5. Available personal-context skills:

   - [context-capture](.codex/skills/context-capture/SKILL.md) - capture transcripts, notes, docs, Slack excerpts, research, and project artifacts into this repository.
   - [personal-context-recall](.codex/skills/personal-context-recall/SKILL.md) - retrieve and synthesize stored context for manager updates, meeting recall, status updates, action review, and current-work questions.

6. For context capture, ask Claude to create or update files under:

   ```text
   projects/applied-ai-solutions/
   ```

7. For action tracking, ask Claude to update `actions/items.json` and regenerate `actions/board.md` using the same status and priority conventions described above.

## Data Conventions

Action item statuses:

- `todo`
- `in_progress`
- `on_hold`
- `done`
- `wont_do`

Display labels:

- `todo` renders as `To Do`.
- `wont_do` renders as `Wont Do`.

Action item priorities:

- `high`
- `medium`
- `low`

Canonical action/topic categories:

- `New Assets Primitives`
- `DAM Integration`
- `ExO`
- `Design System Import`
- `CDF (Career Development)`
- `Brand Audit`
- `Figma Integration`

If the right category is unclear, ask before assigning one. Treat `XO` as `ExO`.

Archived items:

- Archive by setting `archived_at` to an ISO date string.
- Restore by clearing `archived_at`.
- Archived items remain in `actions/items.json` but are hidden from active board columns.

## Git Workflow

This repo is private and should stay private. After meaningful context, action, or app changes:

```bash
git status --short
git add .
git commit -m "docs: update context"
git push
```
