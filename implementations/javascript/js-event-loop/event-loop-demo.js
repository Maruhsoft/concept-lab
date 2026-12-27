/**
 * JavaScript Event Loop & Microtasks — end-to-end demonstration
 *
 * Run with: node event-loop-demo.js
 *
 * The logs appear in the order the event loop processes them:
 * synchronous code → microtasks → macrotasks.
 */

console.log('1. Synchronous start');

setTimeout(() => {
  console.log('5. Macrotask: setTimeout (delay 0)');
}, 0);

Promise.resolve()
  .then(() => {
    console.log('3. Microtask: Promise.then');
  })
  .then(() => {
    console.log('4. Microtask: chained Promise.then');
  });

queueMicrotask(() => {
  console.log('3b. Microtask: queueMicrotask');
});

console.log('2. Synchronous end');

// Expected output (order of the numbered lines):
// 1. Synchronous start
// 2. Synchronous end
// 3. Microtask: Promise.then
// 3b. Microtask: queueMicrotask   (exact interleaving with the promise may vary slightly by engine, but both before the macrotask)
// 4. Microtask: chained Promise.then
// 5. Macrotask: setTimeout (delay 0)
