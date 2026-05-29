/**
 * ============================================================
 * 📘 OOP REFRESHER — Object-Oriented Programming (JavaScript)
 * ============================================================
 *
 * 🏃 RUN THIS FILE:
 *   node 00-introduction/oop-refresher.js
 * ============================================================
 */

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 OOP REFRESHER (JavaScript)           ║");
console.log("╚══════════════════════════════════════════════╝\n");

// 1️⃣ CLASSES & OBJECTS
console.log("1️⃣  CLASSES & OBJECTS");
console.log("─────────────────────────────────────────────");

class Animal {
  constructor(name, sound) {
    this.name = name;
    this.sound = sound;
  }
  speak() {
    return `${this.name} says ${this.sound}!`;
  }
}

const dog = new Animal("Dog", "Woof");
const cat = new Animal("Cat", "Meow");
console.log(`  ${dog.speak()}`);
console.log(`  ${cat.speak()}\n`);

// 2️⃣ ENCAPSULATION (using # private fields)
console.log("2️⃣  ENCAPSULATION");
console.log("─────────────────────────────────────────────");

class BankAccount {
  #balance; // Private field (ES2022+)

  constructor(initialBalance) {
    this.#balance = initialBalance;
  }

  get balance() {
    return this.#balance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.#balance += amount;
    console.log(`  💰 Deposited $${amount}. Balance: $${this.#balance}`);
  }

  withdraw(amount) {
    if (amount > this.#balance) throw new Error("Insufficient funds");
    this.#balance -= amount;
    console.log(`  💸 Withdrew $${amount}. Balance: $${this.#balance}`);
  }
}

const account = new BankAccount(100);
account.deposit(50);
account.withdraw(30);
console.log(`  Final balance: $${account.balance}\n`);

// 3️⃣ INHERITANCE
console.log("3️⃣  INHERITANCE");
console.log("─────────────────────────────────────────────");

class Vehicle {
  constructor(brand, speed) {
    this.brand = brand;
    this.speed = speed;
  }
  describe() {
    return `${this.brand} going ${this.speed} km/h`;
  }
}

class Car extends Vehicle {
  constructor(brand, speed, doors) {
    super(brand, speed);
    this.doors = doors;
  }
  describe() {
    return `${super.describe()} with ${this.doors} doors`;
  }
}

class Motorcycle extends Vehicle {
  describe() {
    return `🏍️ ${super.describe()}`;
  }
}

const car = new Car("Toyota", 120, 4);
const bike = new Motorcycle("Harley", 100);
console.log(`  ${car.describe()}`);
console.log(`  ${bike.describe()}\n`);

// 4️⃣ POLYMORPHISM
console.log("4️⃣  POLYMORPHISM");
console.log("─────────────────────────────────────────────");

const vehicles = [
  new Car("BMW", 200, 4),
  new Motorcycle("Ducati", 180),
  new Vehicle("Bicycle", 25),
];

for (const v of vehicles) {
  console.log(`  → ${v.describe()}`);
}
console.log();

// 5️⃣ COMPOSITION vs INHERITANCE
console.log("5️⃣  COMPOSITION vs INHERITANCE");
console.log("─────────────────────────────────────────────");

class FlyAbility {
  use() { return "can fly 🦅"; }
}

class SwimAbility {
  use() { return "can swim 🐟"; }
}

class GameCharacter {
  constructor(name) {
    this.name = name;
    this.abilities = [];
  }
  addAbility(ability) {
    this.abilities.push(ability);
  }
  describe() {
    const list = this.abilities.map(a => a.use()).join(", ");
    return `${this.name}: ${list || "no abilities"}`;
  }
}

const hero = new GameCharacter("Aquaman");
hero.addAbility(new SwimAbility());
hero.addAbility(new FlyAbility());
console.log(`  🎮 ${hero.describe()}\n`);

console.log("💡 KEY TAKEAWAYS:");
console.log("  1. Classes are blueprints, objects are instances");
console.log("  2. Encapsulation hides internal state (#private)");
console.log("  3. Inheritance lets you reuse and extend code");
console.log("  4. Polymorphism = same interface, different behavior");
console.log("  5. Prefer composition over inheritance when possible\n");
