# Go Interfaces (Implicit)

## What is an Interface in Go?

An interface is a set of method signatures. Any type that implements those methods satisfies the interface — no explicit `implements` declaration is required.

This is called *structural typing* or *duck typing* with static checks: "if it walks like a duck and quacks like a duck, it is a duck."

## Why Use Interfaces?

- **Decoupling**: code depends on behavior, not concrete types.
- **Composition**: small interfaces are easy to implement and combine.
- **Testing**: easy to inject mocks or fakes.
- **Standard library**: `io.Reader`, `io.Writer`, `fmt.Stringer`, `error` are ubiquitous.

The Go proverb: "The bigger the interface, the weaker the abstraction." Prefer small, focused interfaces.

## How This Example Works

`interfaces_example.go` defines a tiny `Shape` interface with `Area()` and `Perimeter()`.

Two concrete types (`Circle` and `Rectangle`) implement it simply by having the methods. A function `Describe` accepts any `Shape` and prints a summary.

No type hierarchy or explicit interface declaration on the structs is needed.

Run it with:

```bash
cd implementations/go/go-interfaces
go run interfaces_example.go
```

## Common Pitfalls

- **Nil interface vs. nil pointer**: a nil concrete value stored in an interface is not a nil interface. This often surprises beginners when checking `if err != nil` or comparing to nil.
- **Empty interface `interface{}` / `any`**: loses type information; prefer specific interfaces or generics (Go 1.18+) when possible.
- **Method set rules**: pointer vs. value receivers determine which methods are in the method set. A value does not automatically have pointer-receiver methods.
- **Interface pollution**: creating interfaces with too many methods or creating them prematurely.
- **Embedding and promotion**: embedding can satisfy interfaces unexpectedly; understand the method set.

## When to Use

- When you need polymorphism or dependency injection.
- For accepting multiple concrete types that share behavior (e.g., anything that can be written to).
- In library APIs so callers can provide their own implementations.

Start with concrete types; extract an interface only when you have a second implementation or a clear need for abstraction.

## Related Concepts

- Composition over inheritance
- Dependency inversion (SOLID)
