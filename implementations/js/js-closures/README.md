# JavaScript Closures

## What is a Closure?

A closure is the combination of a function and the lexical environment in which that function was declared. This means the function retains access to the variables from its outer (enclosing) scope even after the outer function has finished executing.

In other words, the inner function “closes over” the variables it needs.

## Why Use Closures?

- **Data privacy / encapsulation**: Hide state so it cannot be accessed or modified from outside.
- **Stateful functions**: Create functions that remember values between calls (e.g. counters, memoisation).
- **Partial application / currying**: Pre-fill some arguments and return a specialised function.
- **Callback factories**: Produce customised callbacks that carry their own context.

Closures are fundamental to many JavaScript patterns and to the language itself (modules, event handlers, etc.).

## How Closures Work

When a function is created, it captures the scope chain of the context in which it was defined. Later invocations still see those captured variables (which live on as long as the closure exists).

### Simple example: private counter

```js
function createCounter() {
  let count = 0; // private variable

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    value() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.value());     // 2
// count is not accessible from outside
```

See `closures_example.js` for a runnable demonstration including further patterns.

## Common Pitfalls

1. **Loop variable capture (classic bug)**  
   With `var` (function-scoped), all closures in a loop often share the same variable, so they all see the final value. Prefer `let` (block-scoped) or capture the value explicitly:
   ```js
   // Problematic with var
   for (var i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 10); // often prints 3, 3, 3
   }

   // Correct with let
   for (let i = 0; i < 3; i++) {
     setTimeout(() => console.log(i), 10); // 0, 1, 2
   }
   ```

2. **Accidental memory retention**  
   A long-lived closure that closes over a large object (or DOM node) can prevent that object from being garbage-collected. Be mindful of what you capture.

3. **Unexpected shared state**  
   If multiple functions close over the same mutable variable, they share that state. This is powerful but can be surprising if not intended.

4. **`this` is not closed over in the same way**  
   `this` is determined by the call site (or bound with arrow functions / `bind`). Closures capture variables, not the `this` binding of the outer function unless you explicitly save it.

## When to Use Closures

- When you need private state without using a class or module.
- For factory functions that produce specialised behaviour.
- In event handlers, timers, or async callbacks that must remember context.
- Implementing the module pattern or simple dependency injection.

Avoid overusing closures for complex state machines where a class or explicit object might be clearer. Prefer `let`/`const` and modern syntax so the intent is obvious.

## Running the Example

```bash
node implementations/js/js-closures/closures_example.js
```

(Requires a recent Node.js; the example uses standard language features.)
