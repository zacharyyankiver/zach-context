# Context Repository Taxonomy

Use this taxonomy to keep the context repository stable and searchable.

## Top-Level Folders

- `inbox/`: Temporary unprocessed drops. Prefer not to commit this folder.
- `sources/`: Raw or lightly cleaned source material that may support multiple projects.
- `projects/`: Project-specific context, summaries, decisions, requirements, and indexes.
- `indexes/`: Cross-project maps for retrieval.
- `templates/`: Markdown templates used by the skill.

## Project Folder Pattern

Each project should use this structure:

```text
projects/<project-slug>/
├── index.md
├── sources/
├── summaries/
│   ├── meetings/
│   ├── customers/
│   └── research/
├── decisions/
├── requirements/
├── open-questions.md
├── people.md
└── customer-signals.md
```

## Categorization Rules

- Use an existing project folder when the artifact clearly relates to that project.
- Create a new project folder only after asking the user to confirm the project name and slug.
- Prefer `projects/applied-ai-solutions/` for Applied AI Solutions opportunity work, customer discovery, AI enablement research, solution requirements, and related leadership notes.
- Use `summaries/meetings/` for call summaries, recurring meeting notes, and transcript distillations.
- Use `summaries/customers/` for one customer or prospect's cumulative context.
- Use `summaries/research/` for synthesized research across multiple sources.
- Use `decisions/` only when a decision is explicit or strongly implied by follow-up commitments.
- Use `requirements/` only when the content can inform BRDs, RFCs, Jira epics, implementation criteria, or product scope.

## Applied AI Solutions Topic Categories

Use these canonical topic categories for Applied AI Solutions context and action items:

- `New Assets Primitives`
- `DAM Integration`
- `ExO`
- `Design System Import`
- `CDF (Career Development)`
- `Brand Audit`
- `Figma Integration`

If the right category is unclear, ask the user before assigning one. Treat `XO` as `ExO`.

## Confidence Labels

- `high`: Clear project/topic, explicit source metadata, and obvious storage location.
- `medium`: Clear project/topic but some metadata or related entities are inferred.
- `low`: Ambiguous topic, weak metadata, or likely overlap with multiple projects.

Ask for confirmation on every `medium` or `low` categorization. For `high`, still show the plan unless the user requested bulk/no-confirmation mode.
