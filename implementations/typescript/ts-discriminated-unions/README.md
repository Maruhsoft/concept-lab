# TypeScript Discriminated Unions

A discriminated union (also called a tagged union or algebraic data type) is a union of object types that share a common literal property known as the discriminant. TypeScript uses the discriminant to narrow the type automatically inside conditionals, enabling exhaustive and type-safe handling of every variant.

## What you will learn

- How to define a discriminated union with a shared literal property
- Automatic type narrowing with `switch` or `if`
- Exhaustiveness checking so the compiler catches missing cases
- Practical modelling of shapes, states, or actions
- Common mistakes that lose the narrowing benefit

## Why use discriminated unions

Without a discriminant, a union of objects forces repeated type guards or type assertions. With a literal discriminant the compiler knows exactly which fields are available in each branch.

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;   // radius is known
    case "rectangle":
      return shape.width * shape.height;    // width and height are known
  }
}
```

## How it works

1. Each member of the union has a property with a distinct literal type (usually a string).
2. When you inspect that property, TypeScript narrows the whole object to the matching member.
3. If the switch is not exhaustive, a `never` check or the absence of a default can produce a compile-time error.

### Exhaustiveness

Assigning the remaining value to `never` forces the compiler to complain when a new variant is added and not handled:

```ts
function assertNever(value: never): never {
  throw new Error(`Unhandled variant: ${JSON.stringify(value)}`);
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    default:
      return assertNever(shape);
  }
}
```

## Pitfalls

- Forgetting the discriminant turns the union into a plain union; narrowing no longer works reliably.
- Using a non-literal type (for example `string` instead of `"circle"`) disables the discrimination.
- Optional discriminants or unions that mix objects without the shared key break the pattern.
- Relying on `as` assertions instead of proper narrowing hides mistakes the compiler could have caught.

## When to use

- Modelling finite sets of related shapes, events, or states (loading / success / error, payment methods, UI actions)
- Redux-style action objects
- Any place where you would otherwise write a series of type guards on the same property

## Running the example

The accompanying `discriminated-unions.ts` file contains a self-contained demonstration of shapes and an asynchronous state machine. Compile it with the TypeScript compiler or run it under a TypeScript-aware environment (ts-node, Deno, Bun, or a modern editor with type checking).

```bash
# if you have ts-node
npx ts-node discriminated-unions.ts
```

The file exercises narrowing, exhaustiveness, and a practical state-machine example.
