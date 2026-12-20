# Goroutines & Channels

**Concept id:** `go-goroutines-channels`  
**Language:** Go  
**Difficulty:** Intermediate

## What

Goroutines are lightweight concurrent functions managed by the Go runtime. Channels are typed conduits used to send and receive values between goroutines. Together they form Go’s preferred concurrency model: communicate by sharing values rather than by sharing memory.

This demonstration shows a small but complete pipeline that processes a set of work items concurrently, collects results, and handles both success and failure paths.

## Why

- Goroutines are cheap to create (far lighter than OS threads), so it is practical to launch many of them.
- Channels provide a clear, type-safe way to transfer data and synchronisation points without explicit locks in the common case.
- The model encourages designs that are easier to reason about because data flow is explicit.

## How

The example program:

1. Accepts a slice of tasks (simple integer work items).
2. Starts a fixed number of worker goroutines.
3. Sends tasks to the workers via a jobs channel.
4. Workers process each task (simulate work, occasionally fail) and send results or errors back on a results channel.
5. The main goroutine collects all results using a `select` statement and a done signal.
6. Prints a summary.

### Running the example

```bash
cd implementations/go/go-goroutines-channels
go run .
```

You should see workers processing tasks, occasional simulated errors, and a final tally.

## Pitfalls

- **Deadlocks.** Sending on an unbuffered channel blocks until a receiver is ready. Always ensure every send has a matching receive, or use buffered channels / context cancellation carefully.
- **Goroutine leaks.** If a goroutine is blocked forever on a channel receive or send and nothing closes or signals it, the goroutine never exits. Use `done` channels, `context.Context`, or `errgroup` patterns in production code.
- **Closing channels.** Only the sender should close a channel. Closing a closed channel or sending on a closed channel panics.
- **Range over channels.** `for range ch` exits only when the channel is closed. Forgetting to close leaves the range blocked.

## When to use

Use goroutines and channels when you have independent units of work that can proceed concurrently and need to exchange results or signals. Typical cases include:

- Fan-out / fan-in pipelines
- Worker pools for bounded concurrency
- Coordinating timeouts or cancellation with `select`
- Simple producer–consumer relationships

Prefer them over raw mutexes when the primary concern is data flow rather than protecting shared mutable state. For very high contention or complex shared state, a mutex (or higher-level library) may still be clearer.

## Further notes

The accompanying `main.go` is deliberately self-contained so it can be read and run without external dependencies. Production code often layers `context`, `errgroup`, or structured logging on top of the same ideas.
