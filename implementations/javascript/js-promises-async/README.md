# JavaScript Promises and async/await

## What are Promises and async/await?

A Promise represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It is a placeholder for a value that is not yet known.

`async/await` is syntactic sugar built on Promises. An `async` function always returns a Promise, and the `await` keyword pauses execution of the async function until the awaited Promise settles, making asynchronous code look more like ordinary sequential code.

## Why Use Them?

- **Non-blocking I/O**: keep the single-threaded event loop free while waiting for network, timers, or disk.
- **Composability**: Promises chain cleanly and support parallel composition (`Promise.all`, etc.).
- **Error handling**: rejection paths are explicit and can be caught at any point in the chain.
- **Readability**: `async/await` avoids deep nesting of callbacks or long `.then` chains.

## How This Example Works

The accompanying `promises_example.js` is a self-contained Node.js script that demonstrates:

1. Creating a Promise that resolves or rejects after a short delay.
2. Consuming Promises with `.then`, `.catch`, and `.finally`.
3. Sequential work with `async/await`.
4. Parallel execution with `Promise.all`, `Promise.allSettled`, and `Promise.race`.
5. Proper error handling and a common pitfall (forgetting to await).

Run it with:

```bash
node implementations/javascript/js-promises-async/promises_example.js
```

## Common Pitfalls

- **Unhandled promise rejections**: a rejected Promise with no `.catch` or surrounding `try/catch` can crash the process (or at least log a warning).
- **Forgetting `await`**: an `async` function returns a Promise immediately; omitting `await` means you continue with a Promise object instead of the resolved value.
- **Mixing styles**: combining raw callbacks with Promises can lead to lost errors or double invocation.
- **Sequential vs parallel**: awaiting inside a loop runs tasks one after another; use `Promise.all` when order of completion does not matter.
- **Error swallowing**: an empty `.catch` or a `try/catch` that does nothing hides failures.

## When to Use

Use Promises / async/await for any I/O-bound or time-delayed work in JavaScript (browser or Node). Prefer `async/await` for clarity when the flow is mostly sequential, and explicit Promise combinators when you need parallelism or racing.

Avoid turning purely synchronous code into async just for the sake of it; the overhead is small but the mental model changes.

## Related Concepts

- Event loop and microtasks
- Closures (used inside Promise executors and async functions)
- Error handling patterns
