# JavaScript Event Loop & Microtasks

## What is the event loop?

JavaScript is single-threaded. It has one call stack and one main thread that executes synchronous code. Asynchronous work is handled by the host environment (browser or Node.js) and coordinated by the **event loop**.

The event loop repeatedly:

1. Executes all synchronous code currently on the call stack.
2. When the stack is empty, drains the **microtask queue** completely.
3. Then takes the next task from the **task (macrotask) queue** and runs it.
4. Repeats.

This model lets JavaScript handle I/O, timers, and promises without blocking the main thread for long periods.

## Why it matters

Understanding the order of execution prevents a whole class of bugs:

- UI freezes when long synchronous work is done on the main thread.
- Unexpected ordering between `setTimeout(fn, 0)`, `Promise.then`, and `queueMicrotask`.
- Starvation if microtasks keep scheduling more microtasks.

## How it works — a practical demonstration

The accompanying script (`event-loop-demo.js`) logs messages at different points so you can see the exact order.

Typical order you will observe:

1. Synchronous code runs to completion.
2. Microtasks (promise callbacks, `queueMicrotask`) run next.
3. Macrotasks (`setTimeout`, `setImmediate` in Node, I/O callbacks) run after the microtask queue is empty.

Run it with:

```bash
node event-loop-demo.js
```

## Pitfalls

- **Microtask starvation**: if a microtask schedules another microtask forever, macrotasks (including rendering in the browser) never run.
- **Assuming `setTimeout(fn, 0)` runs immediately**: it is queued as a macrotask and runs only after the current stack and all microtasks finish.
- **Blocking the event loop**: a long synchronous loop freezes timers, promises, and UI updates.
- **Mixing `async` functions without `await`**: an `async` function returns a promise immediately; the rest of the function body runs as a microtask.

## When to use this knowledge

- Writing responsive browser UIs or Node servers.
- Debugging race conditions or unexpected ordering in asynchronous code.
- Choosing between `queueMicrotask`, `setTimeout`, `setImmediate`, or `process.nextTick` (Node-specific).
- Explaining why a promise callback runs before a timer even when the timer has a delay of zero.

## Further reading

- MDN: [Event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop)
- Jake Archibald: [In the loop](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- Node.js documentation on the event loop phases
