# Ownership, Borrowing & Lifetimes in Rust

Rust's ownership system is the foundation of its memory safety guarantees. Every value has a single owner. When the owner goes out of scope the value is dropped and its memory is freed. This eliminates the need for a garbage collector and for manual free calls, while the borrow checker prevents data races and dangling references at compile time.

## What you will learn

- The three ownership rules and the difference between move and copy
- Shared borrowing (`&T`) versus exclusive mutable borrowing (`&mut T`)
- Why the borrow checker enforces "either many readers or one writer"
- Lifetime annotations that express how long a reference remains valid
- Practical patterns such as functions that return references and structs that hold references
- Common mistakes that trigger compile errors and how to resolve them

## Why this matters

Understanding ownership lets you write systems code that is both safe and fast. The rules feel strict at first, but they make whole classes of bugs impossible. Once the mental model clicks, most borrow-checker errors become straightforward to fix.

## How the example works

The accompanying program (`src/main.rs`) walks through the core ideas:

1. A `String` is moved on assignment; an integer is copied because it implements `Copy`.
2. An explicit `.clone()` creates a second independent owner when needed.
3. A function takes a shared reference so the caller retains ownership.
4. Multiple shared references may coexist; a mutable reference must be exclusive.
5. The classic `longest` function uses an explicit lifetime parameter `'a` so the compiler knows the returned reference is valid only as long as both inputs.
6. A small struct holds a reference and therefore also carries a lifetime parameter.

Run it with:

```bash
cargo run
```

(The crate is self-contained; no external dependencies are required.)

## Pitfalls

- Using a value after it has been moved (the classic "use of moved value" error).
- Trying to hold both a shared reference and a mutable reference at the same time.
- Returning a reference to a local variable (the reference would dangle).
- Forgetting a lifetime annotation when a function or struct relates multiple references whose relationship the compiler cannot infer.
- Over-cloning to silence the borrow checker instead of restructuring the code to use borrows.

## When to use

Ownership and borrowing are not optional; they are how every Rust program manages memory. Prefer borrows for temporary access, move (or clone) when ownership must transfer, and lifetime annotations when the compiler needs help expressing relationships between references.

---

Maintained by maruhsoft. Contributions and improvements welcome.
