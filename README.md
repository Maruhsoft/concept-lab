# Concept Lab

**Educating the open-source community through living, implemented concepts.**

This repository maintains a structured JSON database that maps programming languages, frameworks, libraries, and tools to core computer science and software engineering concepts. A daily process we call **the Weaver** continuously:

1. Selects high-value pending concepts
2. Implements clean, educational examples on well-named feature branches
3. Opens pull requests with clear explanations
4. Creates issues for remaining or complex work
5. Progressively closes issues and expands the knowledge base

The goal is a living textbook of practical implementations that anyone can learn from, contribute to, and reuse.

## Repository Structure

```
.
├── data/
│   └── concepts-db.json          # The living knowledge base
├── schemas/
│   └── concepts-db.schema.json   # JSON Schema for validation
├── implementations/              # Educational examples (by technology)
├── docs/
│   └── WEAVER.md                 # Guidelines for the Weaver process
├── .github/
│   └── ISSUE_TEMPLATE/
└── README.md
```

## The Database

See [`data/concepts-db.json`](data/concepts-db.json).

Each technology entry contains concepts with:

- Unique `id`
- Clear title & description
- Difficulty level
- Status (`pending` | `in_progress` | `implemented` | `needs_review`)
- Links to branches, PRs, and issues
- Tags and related concepts

Cross-cutting concepts (SOLID, design patterns, concurrency models, etc.) are also tracked.

## How the Weaver Works

A scheduled process runs several times daily. On each run the Weaver:

1. Reads the current `concepts-db.json`
2. Prioritizes pending concepts (educational value, difficulty balance, coverage)
3. Creates a branch named `weave/<tech>-<concept-slug>`
4. Implements a focused, well-documented example (code + teaching README)
5. Updates the database status and links
6. Opens a PR (or continues existing work)
7. Creates GitHub issues for concepts that need more human insight or larger scope
8. Attempts to close previously opened issues by completing remaining work

Community members are encouraged to review PRs, improve implementations, and propose new concepts via issues.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

Ways to help:

- Review and merge PRs from the Weaver
- Improve existing implementations
- Propose new technologies or concepts via issues
- Fix bugs or clarify explanations
- Expand the database with high-quality entries

## License

MIT — see [LICENSE](LICENSE).

---

Maintained by [Maruhsoft](https://github.com/Maruhsoft)  
Built for the open-source community.
