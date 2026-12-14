# Concept Lab

**Educating the open-source community through living, implemented concepts.**

This repository maps programming languages, frameworks, libraries, and tools to core computer science and software engineering ideas. Each concept is demonstrated end to end on its own branch—clear code, a teaching README, and practical examples anyone can study and reuse.

Maintained by [maruhsoft](https://github.com/Maruhsoft).

## Where to start

- **[Concept catalogue](BRANCHES.md)** — categories, short explanations, and links to every concept branch
- **[Database](data/concepts-db.json)** — structured status of all concepts (pending through implemented)
- **[Schema](schemas/concepts-db.schema.json)** — shape of the database

## Layout

```
.
├── data/concepts-db.json       # Knowledge base
├── schemas/                    # Validation schema
├── BRANCHES.md                 # Catalogue of concept branches
├── implementations/            # Placeholder on main; full work lives on concept branches
├── .github/ISSUE_TEMPLATE/
└── README.md
```

**main** holds the shared material and the catalogue.  
**Concept branches** (for example `python-decorators`, `go-interfaces`) hold the implementations.

## How work is organised

1. A concept is chosen for its educational value—any language or framework in the database may be next.
2. An issue may track scope or remaining depth.
3. A branch named after the concept receives a complete demonstration.
4. The catalogue on **main** is updated so the new branch is listed under the right category with a short explanation.
5. Issues are closed when the demonstration is complete, or left open with a clear note of what is still needed.

Clarity, correctness, and teaching quality matter more than volume.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

You are welcome to improve an existing branch, propose a new concept, or extend the database. Constructive review and clearer explanations are especially valued.

## Licence

MIT — see [LICENSE](LICENSE).
