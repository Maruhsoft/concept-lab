# JavaScript Prototypal Inheritance

## What is prototypal inheritance?

JavaScript objects can inherit properties and methods from other objects through a chain of prototypes. When a property is requested on an object and is not found on the object itself, the engine looks up the prototype chain until it finds the property or reaches the end (`null`).

This is the language’s fundamental inheritance model. Classical class hierarchies are not required; the `class` keyword introduced in ES6 is syntactic sugar over the same prototype mechanism.

## Why it matters

- It is the mechanism behind almost every object in JavaScript.
- Understanding it explains `instanceof`, method sharing, and many framework behaviours.
- It enables flexible composition without rigid class trees.

## How this example works

The accompanying `prototypes_example.js` demonstrates four related patterns:

1. **Object.create** — creating an object whose prototype is an existing object, then overriding or adding properties.
2. **Constructor functions** — attaching shared methods to the constructor’s `.prototype` so every instance reuses the same functions.
3. **Constructor inheritance** — calling the parent constructor and linking prototypes with `Object.create`, then restoring the constructor property.
4. **class syntax** — showing that `extends` and method definitions produce the same prototype chain under the hood.

It also illustrates own versus inherited properties with `hasOwnProperty` and the `in` operator.

Run it with:

```bash
node implementations/javascript/js-prototypes/prototypes_example.js
```

## Common pitfalls

- Forgetting to set `Child.prototype.constructor = Child` after reassigning the prototype; this breaks `instanceof` expectations in some libraries and makes `new` less predictable.
- Adding enumerable properties to `Object.prototype` or other built-in prototypes (they appear in `for…in` loops).
- Confusing `this` binding when methods are extracted from their object.
- Mutating a shared prototype object unexpectedly affects all instances.
- Assuming `class` creates a different inheritance model; it does not.

## When to use

- When modelling related objects that should share behaviour without copying methods.
- When building lightweight objects with `Object.create` for delegation.
- When reading or extending existing code that uses constructors or classes.

Prefer composition (mixing behaviour via object assignment or factory functions) when inheritance would create deep or fragile hierarchies.

## Related concepts

- Closures (for private data patterns that complement prototypes)
- The `this` keyword and method extraction
- ES6 classes as syntactic sugar
