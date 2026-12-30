/**
 * JavaScript Prototypal Inheritance
 *
 * Demonstrates the prototype chain, constructor functions,
 * Object.create, and the relationship to class syntax.
 *
 * Run with: node implementations/javascript/js-prototypes/prototypes_example.js
 */

// ---------- 1. Basic prototype chain with Object.create ----------

const animal = {
  type: 'animal',
  speak() {
    return `${this.name || 'Something'} makes a sound`;
  },
};

const dog = Object.create(animal);
dog.name = 'Rex';
dog.speak = function () {
  return `${this.name} barks`;
};

console.log('--- Object.create ---');
console.log(dog.speak());                 // Rex barks
console.log(dog.type);                    // animal (inherited)
console.log(Object.getPrototypeOf(dog) === animal); // true

// ---------- 2. Constructor function + prototype ----------

function Person(name, age) {
  this.name = name;
  this.age = age;
}

Person.prototype.introduce = function () {
  return `Hello, I am ${this.name}, aged ${this.age}`;
};

Person.prototype.isAdult = function () {
  return this.age >= 18;
};

const alice = new Person('Alice', 30);
const bob = new Person('Bob', 16);

console.log('\n--- Constructor + prototype ---');
console.log(alice.introduce());
console.log(bob.isAdult());
console.log(alice.introduce === bob.introduce); // true — shared method

// ---------- 3. Inheritance with constructors ----------

function Employee(name, age, role) {
  Person.call(this, name, age); // call parent constructor
  this.role = role;
}

// Set up the prototype chain
Employee.prototype = Object.create(Person.prototype);
Employee.prototype.constructor = Employee; // restore constructor

Employee.prototype.introduce = function () {
  return `${Person.prototype.introduce.call(this)} and I work as a ${this.role}`;
};

const carol = new Employee('Carol', 28, 'developer');

console.log('\n--- Constructor inheritance ---');
console.log(carol.introduce());
console.log(carol instanceof Employee); // true
console.log(carol instanceof Person);   // true

// ---------- 4. class syntax (syntactic sugar) ----------

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
}

class Cat extends Animal {
  speak() {
    return `${this.name} meows`;
  }
}

const whiskers = new Cat('Whiskers');

console.log('\n--- class syntax ---');
console.log(whiskers.speak());
console.log(Object.getPrototypeOf(whiskers) === Cat.prototype); // true
console.log(Object.getPrototypeOf(Cat.prototype) === Animal.prototype); // true

// ---------- 5. Property lookup demonstration ----------

console.log('\n--- Property lookup ---');
console.log('name' in whiskers);          // true (own)
console.log(whiskers.hasOwnProperty('name')); // true
console.log(whiskers.hasOwnProperty('speak')); // false (on prototype)
