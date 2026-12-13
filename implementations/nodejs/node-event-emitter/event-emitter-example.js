/**
 * Educational example: Node.js EventEmitter
 *
 * Demonstrates:
 * - Basic on / emit
 * - once
 * - Custom EventEmitter subclass
 * - Proper error handling
 * - Removing listeners
 *
 * Run with: node event-emitter-example.js
 */

const { EventEmitter } = require('events');

// ---------------------------------------------------------------------------
// 1. Basic usage
// ---------------------------------------------------------------------------

const basic = new EventEmitter();

basic.on('message', (text) => {
  console.log(`[basic] Received: ${text}`);
});

basic.emit('message', 'Hello from the basic emitter');

// ---------------------------------------------------------------------------
// 2. once – fires only the first time
// ---------------------------------------------------------------------------

basic.once('ready', () => {
  console.log('[basic] Ready event (once)');
});

basic.emit('ready');
basic.emit('ready'); // ignored

// ---------------------------------------------------------------------------
// 3. Custom EventEmitter
// ---------------------------------------------------------------------------

class TaskQueue extends EventEmitter {
  constructor() {
    super();
    this.tasks = [];
  }

  enqueue(task) {
    this.tasks.push(task);
    this.emit('enqueued', task);

    if (this.tasks.length === 1) {
      // First task – start processing
      this.emit('started');
    }
  }

  processNext() {
    if (this.tasks.length === 0) {
      this.emit('idle');
      return;
    }

    const task = this.tasks.shift();
    this.emit('processing', task);

    // Simulate work
    setTimeout(() => {
      this.emit('completed', task);
      this.processNext();
    }, 100);
  }
}

const queue = new TaskQueue();

queue.on('enqueued', (task) => console.log(`[queue] Enqueued: ${task}`));
queue.on('started', () => console.log('[queue] Processing started'));
queue.on('processing', (task) => console.log(`[queue] Processing: ${task}`));
queue.on('completed', (task) => console.log(`[queue] Completed: ${task}`));
queue.on('idle', () => console.log('[queue] Idle'));

// Important: always handle errors on EventEmitters
queue.on('error', (err) => {
  console.error('[queue] Error:', err.message);
});

queue.enqueue('task-1');
queue.enqueue('task-2');
queue.processNext();

// ---------------------------------------------------------------------------
// 4. Removing listeners (avoid leaks)
// ---------------------------------------------------------------------------

function temporaryListener(data) {
  console.log('[temp] Temporary listener fired:', data);
}

basic.on('temp', temporaryListener);
basic.emit('temp', 'first');

basic.off('temp', temporaryListener); // or removeListener
basic.emit('temp', 'second'); // silent

// ---------------------------------------------------------------------------
// 5. Demonstrating unhandled error (commented out – would crash)
// ---------------------------------------------------------------------------

// const dangerous = new EventEmitter();
// dangerous.emit('error', new Error('Boom')); // process exits

console.log('\nExample finished. Check the output above.');
