# Concept Lab

**Living concepts, course-style problems, and interview patterns—implemented end to end for learning.**

This repository maps programming languages, frameworks, libraries, and tools to core computer science and software engineering ideas. It also explores practical problems people meet when studying or interviewing: course- and exam-style challenges (for example in the spirit of Harvard CS50), and coding-interview patterns (arrays, strings, trees, graphs, dynamic programming, and related skills), with full explanations and working solutions meant for understanding.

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
**Topic branches** hold the implementations (concepts, course-style problems, or interview patterns).

## What you will find

1. **Language and framework concepts** — decorators, closures, interfaces, error handling, concurrency primitives, and more, demonstrated end to end.
2. **Educational problems** — walkthroughs of popular exam- and course-style exercises: problem restated in plain language, approach, solution, pitfalls, and how to run the code. These are for study, not for submitting as assessed coursework.
3. **Interview problems** — common coding-interview patterns with approach, complexity, trade-offs, typical follow-up questions, and working code. Framed so you can adapt under pressure—not copy answers into an interview.

## How work is organised

1. A concept or practical problem (course, exam, or interview style) is chosen for its teaching value.
2. An issue may track scope or remaining depth.
3. A branch named after the topic receives a complete demonstration.
4. The catalogue on **main** is updated so the new branch is listed under the right category with a short explanation.
5. Issues are closed when the demonstration is complete, or left open with a clear note of what is still needed.

Clarity, correctness, and teaching quality matter more than volume.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

You are welcome to improve an existing branch, propose a new concept or problem, or extend the database. Constructive review and clearer explanations are especially valued.

**Support the work:** star this repo, [follow maruhsoft](https://github.com/Maruhsoft), and engage with issues and discussions so the material can continue.

## Licence

MIT — see [LICENSE](LICENSE).
