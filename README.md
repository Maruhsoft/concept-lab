# Concept Lab

**Educating the open-source community through living, implemented concepts—and clear walkthroughs of popular educational problems.**

This repository maps programming languages, frameworks, libraries, and tools to core computer science and software engineering ideas. It also explores well-known course- and exam-style problems (for example challenges in the spirit of Harvard CS50 and similar public curricula) with full explanations and working solutions meant for learning.

Each topic lives on its own branch: clear code, a teaching README, and practical examples anyone can study and reuse.

Maintained by [maruhsoft](https://github.com/Maruhsoft).

If this material helps you, please **star the repository**, **[follow maruhsoft](https://github.com/Maruhsoft)**, open issues with ideas or corrections, and share branches you found useful. Engagement keeps the catalogue growing.

## Where to start

- **[Concept catalogue](BRANCHES.md)** — categories, short explanations, and links to every concept and problem branch
- **[Database](data/concepts-db.json)** — structured status of language and framework concepts
- **[Schema](schemas/concepts-db.schema.json)** — shape of the database

## Layout

```
.
├── data/concepts-db.json       # Knowledge base
├── schemas/                    # Validation schema
├── BRANCHES.md                 # Catalogue of concept and problem branches
├── implementations/            # Placeholder on main; full work lives on topic branches
├── .github/ISSUE_TEMPLATE/
└── README.md
```

**main** holds the shared material and the catalogue.  
**Topic branches** (for example `python-decorators`, or a CS50-style problem walkthrough) hold the implementations.

## What you will find

1. **Language and framework concepts** — decorators, closures, interfaces, error handling, concurrency primitives, and more, demonstrated end to end.
2. **Educational problems** — walkthroughs of popular exam- and course-style exercises: problem restated in plain language, approach, solution, pitfalls, and how to run the code. These are for study, not for submitting as assessed coursework.

## How work is organised

1. A concept or educational problem is chosen for its teaching value.
2. An issue may track scope or remaining depth.
3. A branch named after the topic receives a complete demonstration.
4. The catalogue on **main** is updated so the new branch is listed under the right category with a short explanation.
5. Issues are closed when the demonstration is complete, or left open with a clear note of what is still needed.

Clarity, correctness, and teaching quality matter more than volume.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

You are welcome to improve an existing branch, propose a new concept or problem, or extend the database. Constructive review and clearer explanations are especially valued.

**Support the work:** star this repo, [follow maruhsoft](https://github.com/Maruhsoft), and engage with issues and discussions so the educational material can continue.

## Licence

MIT — see [LICENSE](LICENSE).
