# Concept catalogue

This catalogue is the map of Concept Lab.  
**main** holds the shared database, schema, and this guide.  
Each concept or practical problem is explored in full on its own branch—working code, a teaching README, and an end-to-end demonstration.

Maintained by [maruhsoft](https://github.com/Maruhsoft).

If you learn something here, please **star the repository**, **[follow maruhsoft](https://github.com/Maruhsoft)**, open issues with ideas, and share useful branches. That engagement helps the catalogue keep expanding.

How to open a branch on GitHub:  
`https://github.com/Maruhsoft/concept-lab/tree/<branch-name>`

---

## Languages

### Python

Python is used here for clarity of expression: the examples favour readable idioms and patterns you will meet in real codebases.

#### Decorators
**Branch:** [`python-decorators`](https://github.com/Maruhsoft/concept-lab/tree/python-decorators)  
**Difficulty:** Intermediate  
**What you will learn:** How a function can wrap another to extend behaviour without changing the original source—logging, timing, retries, and the role of `functools.wraps`. Parameterised decorators and class-based forms are included so the idea is shown from simple cases through to practical patterns.

#### Context managers
**Branch:** [`python-context-managers`](https://github.com/Maruhsoft/concept-lab/tree/python-context-managers)  
**Difficulty:** Beginner  
**What you will learn:** The `with` statement and how resources are acquired and released safely. Covers `__enter__` / `__exit__`, `contextlib`, and why guaranteed cleanup matters for files, locks, and connections.

#### Generators & Yield
**Branch:** [`python-generators`](https://github.com/Maruhsoft/concept-lab/tree/python-generators)  
**Difficulty:** Intermediate  
**What you will learn:** How to produce sequences lazily with the `yield` keyword so that large or infinite data can be processed without loading everything into memory. Covers generator functions, generator expressions, sending values into a generator, and practical pipelines.

#### Type hints & static typing
**Branch:** [`python-type-hints`](https://github.com/Maruhsoft/concept-lab/tree/python-type-hints)  
**Difficulty:** Beginner  
**What you will learn:** How optional type annotations document intent, improve tooling, and catch mistakes early without affecting runtime behaviour. The example covers function signatures, TypedDict, type aliases, and practical guidance on when the extra clarity is worthwhile.

#### Async / Await & Event Loop
**Branch:** [`python-async-await`](https://github.com/Maruhsoft/concept-lab/tree/python-async-await)  
**Difficulty:** Advanced  
**What you will learn:** How cooperative multitasking with coroutines and the `asyncio` event loop lets a single thread handle many concurrent I/O operations. The demonstration covers defining and awaiting coroutines, running tasks in parallel with `gather`, and the practical pitfalls of blocking the loop or forgetting to await.

### JavaScript

JavaScript examples focus on the language’s own model of scope, asynchronous work, and inheritance—not on any single framework.

#### Closures
**Branch:** [`js-closures`](https://github.com/Maruhsoft/concept-lab/tree/js-closures)  
**Difficulty:** Intermediate  
**What you will learn:** How a function retains access to the lexical environment in which it was created. Data privacy, partial application, and everyday patterns that depend on closures are demonstrated end to end.

#### Promises & Async/Await
**Branch:** [`js-promises-async`](https://github.com/Maruhsoft/concept-lab/tree/js-promises-async)  
**Difficulty:** Intermediate  
**What you will learn:** How Promises represent the eventual result of asynchronous work and how `async/await` lets you write that work in a sequential style. The demonstration covers creation, chaining, error handling, parallel combinators (`Promise.all`, `allSettled`, `race`), and common pitfalls such as unhandled rejections and forgetting to await.

#### Event Loop & Microtasks
**Branch:** [`js-event-loop`](https://github.com/Maruhsoft/concept-lab/tree/js-event-loop)  
**Difficulty:** Advanced  
**What you will learn:** How JavaScript’s single-threaded event loop coordinates synchronous code, the microtask queue, and the macrotask queue. The demonstration shows why a Promise callback runs before a `setTimeout` of zero, and highlights pitfalls such as microtask starvation and blocking the loop.

#### Prototypal Inheritance
**Branch:** [`js-prototypes`](https://github.com/Maruhsoft/concept-lab/tree/js-prototypes)  
**Difficulty:** Advanced  
**What you will learn:** How objects inherit behaviour through prototype chains rather than classical class hierarchies. The demonstration covers `Object.create`, constructor functions with shared methods, constructor-based inheritance, the equivalence of `class` syntax, and common pitfalls around the constructor property and shared mutable state.

### TypeScript

TypeScript examples focus on the type system: how static types can document intent, catch mistakes early, and support reusable code without sacrificing the flexibility of JavaScript.

#### Generics
**Branch:** [`ts-generics`](https://github.com/Maruhsoft/concept-lab/tree/ts-generics)  
**Difficulty:** Intermediate  
**What you will learn:** How to write reusable, type-safe functions, interfaces, and classes that preserve type information across different concrete types. The demonstration covers inference, constraints with `extends`, default type parameters, and practical pitfalls of over-abstraction.

#### Utility types
**Branch:** [`ts-utility-types`](https://github.com/Maruhsoft/concept-lab/tree/ts-utility-types)  
**Difficulty:** Intermediate  
**What you will learn:** How the built-in mapped and conditional utility types (`Partial`, `Required`, `Pick`, `Omit`, `Record`, `Exclude`, `Extract`, `NonNullable`, `ReturnType`, `Parameters`, and others) transform existing types for everyday patterns. The example shows shallow versus deeper needs, combining utilities, and when a named alias is clearer than a long chain.

#### Discriminated Unions
**Branch:** [`ts-discriminated-unions`](https://github.com/Maruhsoft/concept-lab/tree/ts-discriminated-unions)  
**Difficulty:** Intermediate  
**What you will learn:** How a union of object types that share a common literal property (the discriminant) enables automatic type narrowing and exhaustive handling. The demonstration covers shape calculations and an asynchronous state machine, together with the never-check pattern that catches missing cases at compile time.

### Go

Go examples emphasise composition, explicit error handling, and the language’s approach to interfaces and concurrency.

#### Interfaces (implicit)
**Branch:** [`go-interfaces`](https://github.com/Maruhsoft/concept-lab/tree/go-interfaces)  
**Difficulty:** Beginner  
**What you will learn:** How types satisfy interfaces without an explicit `implements` declaration, and how that supports loose coupling and clear package boundaries. Small, runnable examples show the idea in practice.

#### Explicit error handling
**Branch:** [`go-error-handling`](https://github.com/Maruhsoft/concept-lab/tree/go-error-handling)  
**Difficulty:** Beginner  
**What you will learn:** How Go treats errors as ordinary values. The example covers the idiomatic `if err != nil` pattern, wrapping with context using `%w`, sentinel errors versus custom types, and inspecting the chain with `errors.Is` and `errors.As`. You will see why explicit checks keep control flow visible and how useful context is added as errors travel up the stack.

#### Goroutines & Channels
**Branch:** [`go-goroutines-channels`](https://github.com/Maruhsoft/concept-lab/tree/go-goroutines-channels)  
**Difficulty:** Intermediate  
**What you will learn:** How lightweight goroutines and typed channels form Go’s preferred concurrency model. The demonstration covers worker pools, buffered channels, collecting results, and the practical discipline of communicating by sharing values rather than by sharing memory. Common pitfalls such as deadlocks and goroutine leaks are also highlighted.

### Rust

Rust examples highlight the language’s emphasis on safety, explicitness, and zero-cost abstractions.

#### Result & Option
**Branch:** [`rust-error-handling`](https://github.com/Maruhsoft/concept-lab/tree/rust-error-handling)  
**Difficulty:** Beginner  
**What you will learn:** How Rust encodes success, failure, and absence in the type system with `Result<T, E>` and `Option<T>`. The demonstration shows pattern matching, the `?` operator for propagation, useful combinators, and why forcing explicit handling removes whole classes of runtime surprises.

#### Ownership, Borrowing & Lifetimes
**Branch:** [`rust-ownership`](https://github.com/Maruhsoft/concept-lab/tree/rust-ownership)  
**Difficulty:** Advanced  
**What you will learn:** How Rust’s ownership system gives every value a single owner, how borrowing lets you use data without transferring ownership, and how lifetime annotations express the relationships that keep references valid. The demonstration covers moves versus copies, shared versus exclusive borrows, the classic longest-string pattern, and a struct that holds a reference.

---

## Runtimes

### Node.js

Node.js examples sit at the boundary between language and platform: events, streams, and the APIs that shape server-side JavaScript.

#### EventEmitter
**Branch:** [`node-event-emitter`](https://github.com/Maruhsoft/concept-lab/tree/node-event-emitter)  
**Difficulty:** Beginner  
**What you will learn:** The observer pattern as implemented by Node’s `EventEmitter`—`on`, `emit`, error handling, and why so many core APIs are built this way. A complete walkthrough from subscription to emission.

---

## Educational problems

Walkthroughs of popular course- and exam-style exercises (including problems in the spirit of Harvard CS50 and similar public curricula). Each branch restates the problem in plain language, shows a full approach and solution, notes common mistakes, and explains how to run the code. **These materials are for learning—not for submitting as assessed coursework.**

#### CS50 Cash (minimum coins)
**Branch:** [`cs50-cash`](https://github.com/Maruhsoft/concept-lab/tree/cs50-cash)  
**Difficulty:** Beginner  
**What you will learn:** The greedy algorithm applied to making change with US coins. The walkthrough covers converting a dollar amount to cents carefully, repeatedly taking the largest possible coin, why the method is optimal for these denominations, and the usual pitfalls with floating-point and input handling. In the style of CS50’s Cash problem.

---

## Interview problems

Common coding-interview patterns and exercises: arrays, strings, trees, graphs, dynamic programming, and related skills. Each branch explains the approach, complexity, trade-offs, typical follow-up questions, and provides working code. **Framed for understanding so you can adapt under pressure—not for copying answers into an interview.**

#### Two Sum
**Branch:** [`two-sum`](https://github.com/Maruhsoft/concept-lab/tree/two-sum)  
**Difficulty:** Easy  
**What you will learn:** The classic hash-map complement pattern. Given an unsorted array, find the indices of two numbers that add to a target in linear time by remembering values you have already seen. Includes the brute-force comparison, complexity notes, common mistakes, and the follow-ups interviewers usually ask (sorted array, multiple answers, O(1) space).

#### Valid Parentheses
**Branch:** [`valid-parentheses`](https://github.com/Maruhsoft/concept-lab/tree/valid-parentheses)  
**Difficulty:** Easy  
**What you will learn:** The classic stack pattern for matching brackets. Given a string of parentheses, braces and brackets, determine whether every opener is closed by the correct type in the correct order. The walkthrough covers the stack approach, complexity, common mistakes (forgetting the final empty-stack check, mismatched types), and typical follow-ups such as returning the first mismatch index or supporting extra bracket kinds.

---

## Cross-cutting ideas (planned)

These appear in the database and will gain dedicated branches as work progresses:

- **SOLID principles** — design guidance that keeps modules understandable and flexible
- **Classic design patterns** — reusable structures with clear conditions for use
- **Concurrency models** — threads and locks, actors, CSP, async/await, and when each fits
- **Testing strategies** — unit, integration, and end-to-end approaches that stay maintainable

---

## How this catalogue grows

When a new concept or practical problem is ready, it receives its own branch with a full demonstration.  
This file on **main** is then updated so every branch remains discoverable by category, with a short explanation of what the branch teaches.

For the structured status of language and framework concepts, see [`data/concepts-db.json`](data/concepts-db.json).

**Keep it going:** star this repository, [follow maruhsoft](https://github.com/Maruhsoft), and share branches that helped you.
