/**
 * Educational example: JavaScript Closures
 *
 * Demonstrates:
 * - Private state via closure (counter)
 * - Function factories that capture configuration
 * - Partial application
 * - The classic loop-capture pitfall and its fix
 *
 * Run with: node closures_example.js
 */

'use strict';

// ---------------------------------------------------------------------------
// 1. Private counter (encapsulation)
// ---------------------------------------------------------------------------
function createCounter(initial = 0) {
  let count = initial; // captured by the returned methods

  return {
    increment(step = 1) {
      count += step;
      return count;
    },
    decrement(step = 1) {
      count -= step;
      return count;
    },
    value() {
      return count;
    },
    // A method that itself returns a closure
    makeAdder(delta) {
      return () => {
        count += delta;
        return count;
      };
    }
  };
}

console.log('=== Private counter ===');
const counter = createCounter(10);
console.log(counter.increment()); // 11
console.log(counter.increment(5)); // 16
console.log(counter.value()); // 16

const addThree = counter.makeAdder(3);
console.log(addThree()); // 19
console.log(addThree()); // 22

// count cannot be reached from outside
// console.log(counter.count); // undefined

// ---------------------------------------------------------------------------
// 2. Function factory capturing configuration
// ---------------------------------------------------------------------------
function createGreeter(greeting) {
  // greeting is closed over
  return function greet(name) {
    return `${greeting}, ${name}!`;
  };
}

console.log('\n=== Greeter factory ===');
const sayHello = createGreeter('Hello');
const sayHi = createGreeter('Hi');
console.log(sayHello('Alice')); // Hello, Alice!
console.log(sayHi('Bob'));     // Hi, Bob!

// ---------------------------------------------------------------------------
// 3. Simple partial application
// ---------------------------------------------------------------------------
function multiply(a, b) {
  return a * b;
}

function partial(fn, ...fixedArgs) {
  return (...remainingArgs) => fn(...fixedArgs, ...remainingArgs);
}

const double = partial(multiply, 2);
const triple = partial(multiply, 3);

console.log('\n=== Partial application ===');
console.log(double(5)); // 10
console.log(triple(5)); // 15

// ---------------------------------------------------------------------------
// 4. Loop variable capture (pitfall demonstration)
// ---------------------------------------------------------------------------
console.log('\n=== Loop capture (illustrative) ===');

// With var – all closures share the same i (final value)
const varResults = [];
for (var i = 0; i < 3; i++) {
  varResults.push(() => i); // each arrow closes over the same var i
}
console.log('var results:', varResults.map(fn => fn())); // [3, 3, 3]

// With let – each iteration gets its own binding
const letResults = [];
for (let j = 0; j < 3; j++) {
  letResults.push(() => j);
}
console.log('let results:', letResults.map(fn => fn())); // [0, 1, 2]

// Explicit capture (works even with var)
const explicitResults = [];
for (var k = 0; k < 3; k++) {
  explicitResults.push(((captured) => () => captured)(k));
}
console.log('explicit capture:', explicitResults.map(fn => fn())); // [0, 1, 2]

console.log('\nAll examples finished.');
