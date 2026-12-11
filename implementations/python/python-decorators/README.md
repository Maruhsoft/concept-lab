# Python Decorators

## What is a Decorator?

A decorator is a callable that takes another function (or class) and returns a new callable that wraps the original. It lets you extend or modify behavior without changing the wrapped function's source.

Decorators are syntactic sugar over higher-order functions and closures:

```python
@decorator
def func():
    ...
```

is equivalent to:

```python
func = decorator(func)
```

## Why Use Decorators?

- **Cross-cutting concerns**: logging, timing, authentication, caching, validation, rate limiting.
- **Frameworks**: Flask routes, FastAPI dependencies, pytest fixtures, Django middleware-style hooks.
- **Readability**: keep the core logic clean while attaching extra behavior declaratively.
- **Reusability**: write the wrapping logic once and apply it to many functions.

## How This Example Works

The accompanying `decorators_example.py` demonstrates:

1. A simple decorator that logs calls and return values.
2. A timing decorator that measures execution time.
3. A decorator factory (decorator that accepts arguments) for retrying failed calls.
4. Proper use of `functools.wraps` so the wrapped function keeps its original name, docstring, and signature metadata.

Run it with:

```bash
python implementations/python/python-decorators/decorators_example.py
```

## Common Pitfalls

- **Forgetting `functools.wraps`**: the wrapped function loses `__name__`, `__doc__`, and signature information. This breaks debugging, help(), and some frameworks.
- **Decorator order**: `@a @b` means `a(b(func))`. Order matters for composition.
- **Arguments vs. no arguments**: `@dec` vs `@dec(arg)` requires different signatures (function vs. factory).
- **Class methods / static methods**: applying decorators to methods needs care with `self`/`cls` and descriptor protocol.
- **Mutable default arguments** inside the wrapper can cause shared state bugs.
- **Infinite recursion** if the decorator calls the original incorrectly.

## When to Use

- When the same pre-/post-processing applies to many functions.
- For declarative registration (routes, commands, plugins).
- When you want to keep business logic free of infrastructure concerns.

Avoid overusing decorators for logic that belongs in the function itself; they can obscure the call graph if applied heavily.

## Related Concepts

- Closures
- Higher-order functions
- Context managers (sometimes complementary)
