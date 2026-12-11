# Contributing to Concept Lab

Thank you for helping educate the open-source community!

## Ways to Contribute

### 1. Review Automation PRs
The automated agent creates PRs with educational implementations. Review them for correctness, clarity, and pedagogical value. Suggest improvements or approve/merge.

### 2. Improve Existing Implementations
Found a clearer example, better test coverage, or a missing edge case? Open a PR against the relevant branch or main.

### 3. Propose New Concepts or Technologies
Open an issue with the label `new-concept` or `new-technology`. Include:
- Technology name and category
- Concept title and short description
- Why it is educationally valuable
- Suggested difficulty

### 4. Expand the Database Manually
Edit `data/concepts-db.json` following the schema in `schemas/concepts-db.schema.json`. Keep IDs stable and status accurate.

### 5. Close the Loop on Issues
Many issues are created by the agent for remaining work. Claiming and completing them is highly valuable.

## Code Style for Implementations

- Prefer clarity over cleverness
- Include a short Markdown explanation next to the code
- Add comments that teach, not just describe
- Keep examples focused (one concept per directory when possible)
- Use modern, idiomatic style for the language/framework
- Include a minimal runnable example when feasible

## Branch Naming

- Automation uses: `concept/<tech-slug>-<concept-slug>`
- Human contributions: `improve/<description>` or `docs/<description>`

## Commit Messages

Follow conventional style where practical:
- `feat(python): implement decorators concept`
- `docs: clarify ownership in Rust example`
- `chore(db): mark concept as implemented`

## Questions?

Open a discussion or issue. All constructive feedback is welcome.
