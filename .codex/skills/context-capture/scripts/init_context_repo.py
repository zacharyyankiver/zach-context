#!/usr/bin/env python3
"""Initialize the personal context repository folder structure."""

from pathlib import Path
import sys


PROJECT = "applied-ai-solutions"


def write_once(path: Path, content: str) -> None:
    if not path.exists():
        path.write_text(content, encoding="utf-8")


def main() -> int:
    if len(sys.argv) != 2:
        print("Usage: init_context_repo.py <repo-path>", file=sys.stderr)
        return 2

    root = Path(sys.argv[1]).expanduser().resolve()
    project = root / "projects" / PROJECT

    dirs = [
        root / "inbox" / "transcripts",
        root / "inbox" / "notes",
        root / "inbox" / "links",
        root / "indexes",
        root / "sources" / "zoom",
        root / "sources" / "google-docs",
        root / "sources" / "slack",
        root / "sources" / "misc",
        root / "templates",
        project / "sources",
        project / "summaries" / "meetings",
        project / "summaries" / "customers",
        project / "summaries" / "research",
        project / "decisions",
        project / "requirements",
    ]

    for directory in dirs:
        directory.mkdir(parents=True, exist_ok=True)

    write_once(
        root / "README.md",
        "# Personal Context\n\nLocal-first private context repository for work notes, transcripts, and synthesized project knowledge.\n",
    )
    write_once(
        root / ".gitignore",
        "inbox/\n.DS_Store\n",
    )
    write_once(
        root / "indexes" / "master-index.md",
        "# Master Index\n\n## Projects\n\n- [Applied AI Solutions](../projects/applied-ai-solutions/index.md)\n",
    )
    write_once(
        project / "index.md",
        "# Applied AI Solutions\n\n## Current Context\n\n## Key Sources\n\n## Decisions\n\n## Requirements\n\n## Open Questions\n\n",
    )
    write_once(project / "open-questions.md", "# Open Questions\n\n")
    write_once(project / "people.md", "# People\n\n")
    write_once(project / "customer-signals.md", "# Customer Signals\n\n")
    write_once(
        root / "templates" / "meeting-summary.md",
        """---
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
""",
    )

    print(root)
    print(project / "index.md")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
