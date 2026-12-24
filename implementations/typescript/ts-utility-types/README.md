# TypeScript Utility Types

Utility types are built-in mapped and conditional types that transform existing types for common patterns. They help keep type definitions DRY and precise without rewriting structures by hand.

## What you will learn

- How `Partial`, `Required`, `Readonly`, `Pick`, and `Omit` reshape object types.
- How `Record`, `Exclude`, `Extract`, and `NonNullable` work with unions and keys.
- How `ReturnType`, `Parameters`, and `InstanceType` capture function and class shapes.
- Practical pitfalls: over-nesting, loss of specificity, and when a custom mapped type is clearer.
- When utility types are the right tool versus defining a fresh interface.

## Why they matter

Real codebases often need slight variations of a type: a form that starts empty, an update payload that makes every field optional, a configuration that is frozen after creation. Utility types express those variations in a single line while remaining fully checked by the compiler.

## How the examples work

The accompanying `examples.ts` file demonstrates each utility in a small, runnable context. You can copy the file into a TypeScript project (or use the TypeScript playground) and experiment by changing the input types.

## Pitfalls

- Deep partials are not built-in; `Partial<T>` is shallow. Nested objects remain required unless you write a recursive mapped type.
- `Omit` and `Pick` do not distribute over unions in the way some people expect. Check the result with a hover or a type assertion when the input is a union.
- Excessive chaining can produce opaque types that are hard to read. Prefer a named alias when the transformation is non-obvious.
- Utility types do not add runtime behaviour. They exist only for the type checker.

## When to use them

Use a utility type when you already have a canonical type and need a systematic variant. Prefer a new named type when the shape is conceptually distinct or when documentation of the intent is more important than reuse of the structure.

Maintained by maruhsoft. Contributions and corrections are welcome.
