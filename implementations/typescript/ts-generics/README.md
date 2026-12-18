# TypeScript Generics

Generics allow you to write reusable, type-safe components that work over a variety of types while preserving type information. Instead of using `any` (which loses type safety) or writing duplicate code for each type, generics parameterise the type.

## What you will learn

- How to declare generic functions, interfaces, and classes
- Type inference and explicit type arguments
- Constraints with `extends`
- Default type parameters
- When generics improve code versus when they add unnecessary complexity

## Why use generics

Without generics, a function that returns the first element of an array might be written as:

```ts
function first(arr: any[]): any {
  return arr[0];
}
```

Callers lose type information. With a generic:

```ts
function first<T>(arr: T[]): T {
  return arr[0];
}
```

TypeScript infers `T` from the argument, and the return type stays precise.

## How it works

A type parameter is declared in angle brackets after the name. It acts as a placeholder that is filled in when the function, interface, or class is used.

### Generic functions

```ts
function identity<T>(value: T): T {
  return value;
}

const num = identity(42);       // T inferred as number
const str = identity("hello");  // T inferred as string
const explicit = identity<boolean>(true);
```

### Generic interfaces and types

```ts
interface Box<T> {
  value: T;
}

type Pair<T, U> = {
  first: T;
  second: U;
};
```

### Generic classes

```ts
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }
}
```

### Constraints

Use `extends` to restrict the type parameter:

```ts
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

longest("apple", "pear");     // OK
longest([1, 2], [1]);         // OK
// longest(10, 20);           // Error: number has no length
```

### Default type parameters

```ts
function createArray<T = string>(length: number, value: T): T[] {
  return Array(length).fill(value);
}
```

## Pitfalls

- Over-using generics can make signatures harder to read. Prefer concrete types when the abstraction is not needed.
- Type inference sometimes fails with complex nested generics; provide explicit arguments when necessary.
- Generics are erased at runtime. You cannot do `typeof T` or use `T` as a value.
- Avoid unconstrained `T` when you need methods that only exist on certain types—use constraints.

## When to use

- Utility functions that operate on many types (arrays, promises, containers)
- Data structures (lists, maps, trees) that should preserve element type
- React components or hooks that accept and return related types
- API clients that map response shapes without losing precision

## Running the example

The accompanying `generics.ts` file contains a self-contained demonstration. Compile it with the TypeScript compiler or run it under a TypeScript-aware environment (ts-node, Deno, Bun, or a modern editor with type checking).

```bash
# if you have ts-node
npx ts-node generics.ts
```

The file exercises function, interface, and class generics, inference, and constraints.
