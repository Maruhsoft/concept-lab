# Concept Lab

**Educating the open-source community through living, implemented concepts.**

This repository maintains a structured JSON database that maps programming languages, frameworks, libraries, and tools to core computer science and software engineering concepts. The aim is a living textbook of practical implementations that anyone can learn from, contribute to, and reuse.

Human ingenuity drives every example: careful selection of concepts, clear teaching material, idiomatic code, and thoughtful documentation.

## Repository Structure

```
.
├── data/
│   └── concepts-db.json          # The living knowledge base
├── schemas/
│   └── concepts-db.schema.json   # JSON Schema for validation
├── implementations/              # Educational examples (by technology)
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
- Links to branches, PRs, and issues when work exists
- Tags and related concepts

Cross-cutting concepts (SOLID, design patterns, concurrency models, etc.) are also tracked.

## How Work Happens

Contributors (starting with maruhsoft and the wider community):

1. Choose a pending concept with real educational value
2. Create a focused branch (e.g. `python-decorators` or `weave/python-decorators`)
3. Write a clear, idiomatic example plus a teaching README
4. Update the concept status and links in the database
5. Open a pull request that helps reviewers and learners understand the idea
6. Use issues to track remaining depth or ideas that need more thought

Clarity, correctness, and teaching quality matter more than speed or volume.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

Ways to help:

- Review and improve existing implementations
- Propose new technologies or concepts via issues
- Clarify explanations and add missing edge cases
- Expand the database with high-quality entries

## License

MIT — see [LICENSE](LICENSE).

---

Maintained by [maruhsoft](https://github.com/Maruhsoft)  
Built for the open-source community.
