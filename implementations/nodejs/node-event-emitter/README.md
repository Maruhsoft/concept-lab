# Node.js EventEmitter

## What is it?

`EventEmitter` is a core Node.js class that implements the observer (publish–subscribe) pattern. Objects that inherit from `EventEmitter` can emit named events and register listeners that are invoked when those events occur.

Many built-in Node.js APIs (`http.Server`, `fs` streams, `net.Socket`, etc.) are EventEmitters.

## Why use it?

- Decouple producers of events from consumers.
- Enable reactive, event-driven architectures common in Node.js.
- Provide a standard, well-understood API for notifications.

## How it works

1. Create an instance (or subclass) of `EventEmitter`.
2. Register listeners with `.on(event, listener)` or `.once(event, listener)`.
3. Emit events with `.emit(event, ...args)`.
4. Listeners receive the arguments passed to `emit`.

### Basic example

```js
const { EventEmitter } = require('events');

const emitter = new EventEmitter();

emitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

emitter.emit('greet', 'Alice');
// Output: Hello, Alice!
```

## Common patterns

- **Custom EventEmitters**: extend the class for domain-specific events.
- **`.once()`**: for one-shot listeners (e.g. "ready").
- **Error handling**: always listen for the `'error'` event; an unhandled `'error'` event will crash the process.
- **Removing listeners**: use `.off()` / `.removeListener()` to avoid memory leaks.

## Common pitfalls

- Forgetting to handle the `'error'` event → uncaught exception and process exit.
- Adding listeners inside hot paths without removing them → memory leaks.
- Relying on the order of listeners (it is registration order, but not a guarantee you should depend on for correctness).
- Emitting events synchronously can surprise callers if a listener throws.

## When to use

- When you need loose coupling between parts of a system.
- For streams, servers, and other long-lived objects that produce asynchronous notifications.
- Prefer simpler callbacks or promises for one-off asynchronous operations.

## Further reading

- [Node.js Events documentation](https://nodejs.org/api/events.html)
- [Observer pattern](https://en.wikipedia.org/wiki/Observer_pattern)
