/**
 * End-to-end demonstration of JavaScript Promises and async/await.
 * Run with: node promises_example.js
 */

// Helper: a Promise that settles after a delay
function delay(ms, value, shouldReject = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldReject) {
        reject(new Error(`Rejected after ${ms}ms`));
      } else {
        resolve(value);
      }
    }, ms);
  });
}

// 1. Basic Promise consumption
console.log('1. Basic .then / .catch / .finally');
delay(100, 'Hello from Promise')
  .then(result => {
    console.log('  Resolved:', result);
    return result.toUpperCase();
  })
  .then(upper => console.log('  Chained:', upper))
  .catch(err => console.error('  Caught:', err.message))
  .finally(() => console.log('  Finally always runs'));

// 2. Rejection path
setTimeout(() => {
  console.log('\n2. Rejection');
  delay(50, null, true)
    .then(v => console.log('  This should not run', v))
    .catch(err => console.log('  Caught rejection:', err.message))
    .finally(() => console.log('  Finally after rejection'));
}, 200);

// 3. async/await sequential
async function sequentialExample() {
  console.log('\n3. async/await sequential');
  try {
    const a = await delay(80, 'first');
    console.log('  Got:', a);
    const b = await delay(80, 'second');
    console.log('  Got:', b);
    return `${a} then ${b}`;
  } catch (err) {
    console.error('  Error in sequential:', err.message);
  }
}

setTimeout(() => sequentialExample().then(r => console.log('  Sequential result:', r)), 400);

// 4. Parallel with Promise.all
async function parallelExample() {
  console.log('\n4. Promise.all (parallel)');
  try {
    const results = await Promise.all([
      delay(100, 'A'),
      delay(150, 'B'),
      delay(50, 'C')
    ]);
    console.log('  All settled:', results);
  } catch (err) {
    console.error('  One failed:', err.message);
  }
}

setTimeout(parallelExample, 700);

// 5. Promise.allSettled and Promise.race
async function combinators() {
  console.log('\n5. allSettled and race');
  const settled = await Promise.allSettled([
    delay(60, 'ok'),
    delay(60, null, true)
  ]);
  console.log('  allSettled:', settled.map(s => s.status + (s.value || s.reason.message)));

  try {
    const winner = await Promise.race([
      delay(200, 'slow'),
      delay(40, 'fast')
    ]);
    console.log('  race winner:', winner);
  } catch (err) {
    console.log('  race rejected:', err.message);
  }
}

setTimeout(combinators, 1000);

// 6. Common pitfall: forgetting await
async function forgettingAwait() {
  console.log('\n6. Pitfall – forgetting await');
  const p = delay(30, 'I am a Promise');
  console.log('  Without await I see:', p); // Promise object
  const value = await p;
  console.log('  With await I see:', value);
}

setTimeout(forgettingAwait, 1300);

console.log('Script started – asynchronous work will print later...');
