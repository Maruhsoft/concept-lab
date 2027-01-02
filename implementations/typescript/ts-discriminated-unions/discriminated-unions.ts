/**
 * Discriminated unions demonstration.
 * Maintained by maruhsoft.
 */

type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return (shape.base * shape.height) / 2;
    default: {
      // Exhaustiveness check: if a new variant is added, this becomes a type error.
      const _exhaustive: never = shape;
      throw new Error(`Unhandled shape: ${JSON.stringify(_exhaustive)}`);
    }
  }
}

function describe(shape: Shape): string {
  switch (shape.kind) {
    case "circle":
      return `Circle with radius ${shape.radius}`;
    case "rectangle":
      return `Rectangle ${shape.width}×${shape.height}`;
    case "triangle":
      return `Triangle base ${shape.base}, height ${shape.height}`;
    default: {
      const _exhaustive: never = shape;
      return `Unknown (${JSON.stringify(_exhaustive)})`;
    }
  }
}

// Asynchronous resource state machine
type AsyncState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

function renderState<T>(state: AsyncState<T>): string {
  switch (state.status) {
    case "idle":
      return "Ready to load";
    case "loading":
      return "Loading…";
    case "success":
      return `Success: ${JSON.stringify(state.data)}`;
    case "error":
      return `Error: ${state.message}`;
    default: {
      const _exhaustive: never = state;
      return `Unexpected (${JSON.stringify(_exhaustive)})`;
    }
  }
}

// Demonstration
const shapes: Shape[] = [
  { kind: "circle", radius: 3 },
  { kind: "rectangle", width: 4, height: 5 },
  { kind: "triangle", base: 6, height: 2 },
];

console.log("=== Shapes ===");
for (const s of shapes) {
  console.log(`${describe(s)} → area ${area(s).toFixed(2)}`);
}

const states: AsyncState<number>[] = [
  { status: "idle" },
  { status: "loading" },
  { status: "success", data: 42 },
  { status: "error", message: "Network timeout" },
];

console.log("\n=== Async states ===");
for (const st of states) {
  console.log(renderState(st));
}
