# Go Explicit Error Handling

## What

In Go, errors are ordinary values. Functions that can fail return an `error` as their final result. Callers are expected to inspect that value rather than relying on exceptions or panic for expected failures.

This demonstration shows:

- Returning simple errors
- The idiomatic `if err != nil` check
- Wrapping errors with context using `fmt.Errorf` and the `%w` verb
- Sentinel errors versus custom error types
- Inspecting wrapped errors with `errors.Is` and `errors.As`

## Why

Explicit error handling keeps control flow visible. There is no hidden stack unwinding for ordinary failures. You decide, at each call site, whether to handle, wrap, or propagate the error. This makes code easier to reason about and encourages adding useful context as errors travel up the call stack.

## How

Run the example:

```bash
cd implementations/go/go-error-handling
go run .
```

The program attempts a series of operations that succeed and fail, printing the resulting error chains.

### Core patterns

**Simple return**

```go
func divide(a, b int) (int, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}
```

**Idiomatic check**

```go
if err != nil {
    return fmt.Errorf("cannot compute total: %w", err)
}
```

**Sentinel**

```go
var ErrNotFound = errors.New("item not found")
```

**Custom type**

```go
type ValidationError struct {
    Field string
    Msg   string
}

func (e *ValidationError) Error() string {
    return fmt.Sprintf("validation failed on %s: %s", e.Field, e.Msg)
}
```

**Unwrapping**

```go
if errors.Is(err, ErrNotFound) { … }
var ve *ValidationError
if errors.As(err, &ve) { … }
```

## Pitfalls

- Forgetting to check the error and continuing with a zero value.
- Using `fmt.Errorf` without `%w` when you intend the original error to remain inspectable.
- Comparing error strings instead of using `errors.Is` / `errors.As`.
- Panicking for conditions that callers should handle.
- Losing context by returning the bare error without wrapping.

## When to use

Use this style for any function that can fail for reasons the caller should know about: I/O, validation, missing data, network timeouts, and so on. Reserve `panic` for truly unrecoverable programmer errors (for example, a nil pointer that should never happen).

Prefer wrapping when you add information that helps a higher layer understand *where* or *why* the failure occurred. Prefer sentinels or custom types when callers need to branch on the kind of error.

## Attribution

Contributed by maruhsoft as part of the Concept Lab catalogue.
