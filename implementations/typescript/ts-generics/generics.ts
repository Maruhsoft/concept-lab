/**
 * TypeScript Generics — end-to-end demonstration
 *
 * Run with: npx ts-node generics.ts
 * or compile with tsc and run the JavaScript.
 */

// ---------- Generic function ----------
function identity<T>(value: T): T {
  return value;
}

console.log("identity(42):", identity(42));
console.log("identity('hello'):", identity("hello"));

// ---------- Generic function with constraint ----------
function longest<T extends { length: number }>(a: T, b: T): T {
  return a.length >= b.length ? a : b;
}

console.log("longest string:", longest("apple", "pear"));
console.log("longest array:", longest([1, 2, 3], [4]));

// ---------- Generic interface ----------
interface Box<T> {
  value: T;
  label: string;
}

const numberBox: Box<number> = { value: 42, label: "answer" };
const stringBox: Box<string> = { value: "TypeScript", label: "language" };

function describeBox<T>(box: Box<T>): string {
  return `${box.label}: ${String(box.value)}`;
}

console.log(describeBox(numberBox));
console.log(describeBox(stringBox));

// ---------- Generic class ----------
class Stack<T> {
  private items: T[] = [];

  push(item: T): void {
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  get size(): number {
    return this.items.length;
  }
}

const numberStack = new Stack<number>();
numberStack.push(1);
numberStack.push(2);
numberStack.push(3);
console.log("stack size:", numberStack.size);
console.log("popped:", numberStack.pop());
console.log("peek:", numberStack.peek());

const stringStack = new Stack<string>();
stringStack.push("first");
stringStack.push("second");
console.log("string stack peek:", stringStack.peek());

// ---------- Generic with default ----------
function createArray<T = string>(length: number, value: T): T[] {
  return Array(length).fill(value);
}

console.log("default string array:", createArray(3, "x"));
console.log("number array:", createArray<number>(2, 0));

// ---------- Multiple type parameters ----------
type Pair<T, U> = {
  first: T;
  second: U;
};

function makePair<T, U>(first: T, second: U): Pair<T, U> {
  return { first, second };
}

const pair = makePair("name", 42);
console.log("pair:", pair);

console.log("\nAll generic examples executed successfully.");
