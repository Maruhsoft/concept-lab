# Result & Option in Rust

Rust encodes the possibility of failure or absence directly in the type system. `Option<T>` represents a value that may or may not be present. `Result<T, E>` represents an operation that may succeed with a value of type `T` or fail with an error of type `E`.

This forces the programmer to confront both cases explicitly, which eliminates a large class of null-pointer and unhandled-exception bugs.

## What you will learn

- How to create and pattern-match on `Option` and `Result`
- Propagation with the `?` operator
- Useful combinators (`map`, `and_then`, `unwrap_or`, `ok_or`, …)
- Practical patterns for error context and conversion
- When these types are preferable to panics or silent defaults

## Why this matters

In many languages, a function may return a value, return null, or throw. Callers can forget to check. In Rust the type signature itself documents the contract and the compiler enforces that you handle both arms.

## How the example works

The accompanying program (`src/main.rs`) simulates a small pipeline that:

1. Looks up a user by id (`Option`)
2. Validates an age (`Result`)
3. Combines the two with `?` and combinators
4. Prints a friendly message or a clear error

Run it with:

```bash
cargo run
```

(The crate is self-contained; no external dependencies are required.)

## Pitfalls

- Calling `unwrap` or `expect` in library code turns a recoverable error into a panic. Prefer propagation or explicit handling.
- Over-using `map` / `and_then` chains can become harder to read than a straightforward `match` or early `?` returns.
- Forgetting to add context when converting errors loses diagnostic information higher up the stack.
- `Option` is not a substitute for `Result` when a failure has a meaningful reason.

## When to use

- `Option` for optional configuration, lookup results, or values that legitimately may be absent.
- `Result` for any fallible operation (I/O, parsing, validation, network calls).
- Prefer these over panics for expected failure modes; reserve panics for programmer errors or truly unrecoverable states.

---

Maintained by maruhsoft. Contributions and improvements welcome.
