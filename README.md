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
├── BRANCHES.md                   # Index of every concept branch
├── implementations/              # Placeholder on main; full examples live on concept branches
├── .github/
│   └── ISSUE_TEMPLATE/
└── README.md
```

## Concept branches

Each concept is implemented end to end on its **own branch**.  
`main` stays separate: it holds the database, docs, and an **index of all concept branches**.

See **[BRANCHES.md](BRANCHES.md)** for the full list with links.

Examples of existing branches:

- [`python-decorators`](https://github.com/Maruhsoft/concept-lab/tree/python-decorators)
- [`python-context-managers`](https://github.com/Maruhsoft/concept-lab/tree/python-context-managers)
- [`js-closures`](https://github.com/Maruhsoft/concept-lab/tree/js-closures)
- [`go-interfaces`](https://github.com/Maruhsoft/concept-lab/tree/go-interfaces)
- [`node-event-emitter`](https://github.com/Maruhsoft/concept-lab/tree/node-event-emitter)

## The Database

See [`data/concepts-db.json`](data/concepts-db.json).

Each technology entry contains concepts with:

- Unique `id`
- Clear title & description
- Difficulty level
- Status (`pending` | `in_progress` | `implemented` | `needs_review`)
- Links to branches and issues when work exists
- Tags and related concepts

Cross-cutting concepts (SOLID, design patterns, concurrency models, etc.) are also tracked.

## How Work Happens

Contributors (starting with maruhsoft and the wider community):

1. Choose a pending concept with real educational value (any technology remains eligible; selection is randomised)
2. Open an issue for the concept when starting
3. Create a descriptive branch named after the concept (for example `python-decorators`)
4. Implement an end-to-end example on that branch (working source + teaching README)
5. Update the concept entry in `data/concepts-db.json` on the concept branch, then refresh **BRANCHES.md** (and the database summary if needed) on `main` so the index points at the new branch
6. Close the issue when the concept is fully demonstrated, or leave a precise description of remaining work for a later pass

`main` does not absorb every implementation; it indexes them. Clarity, correctness, and teaching quality matter more than speed or volume.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

Ways to help:

- Review and improve existing implementations on their branches
- Propose new technologies or concepts via issues
- Clarify explanations and add missing edge cases
- Expand the database with high-quality entries

## License

MIT — see [LICENSE](LICENSE).

---

Maintained by [maruhsoft](https://github.com/Maruhsoft)  
Built for the open-source community.
