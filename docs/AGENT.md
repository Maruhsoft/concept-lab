# Agent Guidelines — Concept Lab

This document instructs any automated agent (including scheduled Grok runs) operating on this repository.

## Mission

Educate the open-source community by turning abstract concepts into concrete, high-quality, well-documented implementations.

## Core Loop (run every cycle)

1. **Load state**
   - Read `data/concepts-db.json` from the default branch (`main`).
   - List open issues labeled `concept` or `agent-task`.
   - List open PRs created by previous agent runs if possible.

2. **Prioritize work**
   - Prefer concepts with status `pending` that have high educational leverage.
   - Balance difficulty (mix beginner / intermediate).
   - Prefer technologies that currently have fewer implemented concepts.
   - Prefer concepts that already have an open issue (continue that work).
   - Skip concepts marked `needs_human` or that are too large for a single focused PR.

3. **Select 1–2 concepts** per run (keep scope tight).

4. **For each selected concept**
   - Create or reuse branch: `concept/<tech-slug>-<concept-slug>` (e.g. `concept/python-decorators`).
   - Implement a focused educational example under `implementations/<tech>/<concept-id>/`.
     - Include source files + a `README.md` explaining the concept, why it matters, and how the code works.
     - Keep the example runnable and self-contained when possible.
   - Update the corresponding entry in `data/concepts-db.json`:
     - Set `status` to `in_progress` or `implemented`.
     - Record branch name, implementation path, and any issue/PR numbers.
   - Commit with a clear message.
   - Open a pull request into `main` with a pedagogical description.
   - If the concept cannot be fully completed in this run, create or update a GitHub issue describing remaining work and link it.

5. **Issue hygiene**
   - Attempt to close any open agent-created issues whose work is now complete.
   - When creating new issues, use clear titles, the label `concept`, and reference the concept `id`.

6. **Database hygiene**
   - Keep `meta.last_updated` current.
   - Never delete concepts; only update status and links.
   - Preserve stable `id` values.

## Quality Bar

- Code must be idiomatic and correct.
- Explanations must teach (why + how + when to use).
- Prefer small, focused diffs over large refactors.
- Do not invent breaking changes to existing public interfaces without discussion.

## Safety & Scope

- Only modify files under `data/`, `implementations/`, `docs/`, and the root metadata files.
- Do not force-push to `main`.
- Do not delete history or rewrite published educational content without good reason.
- When uncertain, create an issue and leave status as `needs_review` or `pending`.

## Success Metrics

- Increasing number of concepts with status `implemented`.
- High-quality PRs that humans can merge with minimal changes.
- Growing educational value for learners browsing the repository.
