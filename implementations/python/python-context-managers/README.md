# Python Context Managers

## What

A context manager is an object that defines the runtime context to be established when executing a `with` statement. It manages the setup and teardown of a resource, ensuring cleanup happens even if an error occurs.

The `with` statement provides a clean, readable way to acquire a resource, use it, and release it reliably.

## Why

Without context managers, resource management often requires nested `try`/`finally` blocks, which are verbose and error-prone. Context managers encapsulate the acquisition and release logic, making code more readable and less likely to leak resources (files, locks, network connections, etc.).

They are a core Python idiom for deterministic resource handling.

## How

### Using the built-in `open` (file context manager)

```python
with open("example.txt", "w") as f:
    f.write("Hello, world!")
# File is automatically closed here, even if an exception occurred
```

### Custom context manager (class-based)

Implement `__enter__` and `__exit__` methods.

### Custom context manager (generator-based via `contextlib`)

Use the `@contextmanager` decorator for simpler cases.

See `context_managers_example.py` for a complete, runnable demonstration that includes both styles, error handling, and a practical timer example.

## Common Pitfalls

- Forgetting to call `super().__exit__` or return a value from `__exit__` when you want to suppress exceptions (rarely needed).
- Using a context manager outside its `with` block after the resource has been released.
- Nested context managers can be written more cleanly with multiple `with` or `contextlib.ExitStack` for dynamic numbers.
- `__exit__` receives exception info; returning `True` suppresses the exception — do this only intentionally.

## When to Use

- Anytime you need guaranteed cleanup of a resource (files, sockets, locks, database transactions, temporary directories).
- When you want to temporarily change state (e.g., change working directory, set a decimal context, enable a feature flag) and restore it afterwards.
- Prefer context managers over manual `try`/`finally` for clarity and safety.

## Running the Example

```bash
python implementations/python/python-context-managers/context_managers_example.py
```

Requires Python 3.7+ (uses `contextlib`).
