# Contributing to Concept Lab

Thank you for helping educate the open-source community.

## Ways to Contribute

### 1. Improve Existing Implementations
Found a clearer example, better test coverage, or a missing edge case? Open a PR against the relevant branch or main.

### 2. Propose New Concepts or Technologies
Open an issue with the label `new-concept` or `new-technology`. Include:
- Technology name and category
- Concept title and short description
- Why it is educationally valuable
- Suggested difficulty

### 3. Expand the Database
Edit `data/concepts-db.json` following the schema in `schemas/concepts-db.schema.json`. Keep IDs stable and status accurate.

### 4. Close the Loop on Issues
Issues track remaining depth or ideas that need more thought. Claiming and completing them is highly valuable.

## Code Style for Implementations

- Prefer clarity over cleverness
- Include a short Markdown explanation next to the code
- Add comments that teach, not just describe
- Keep examples focused (one concept per directory when possible)
- Use modern, idiomatic style for the language/framework
- Include a minimal runnable example when feasible

## Branch Naming

- Descriptive and concept-focused, e.g. `python-decorators`, `go-goroutines-channels`, or `weave/python-decorators`
- Human improvements: `improve/<description>` or `docs/<description>`

## Commit Messages

Follow conventional style where practical:
- `feat(python): implement decorators concept`
- `docs: clarify ownership in Rust example`
- `chore(db): mark concept as implemented`

## Questions?

Open a discussion or issue. All constructive feedback is welcome.
