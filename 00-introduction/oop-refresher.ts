export {};

/**
 * ============================================================
 * 📘 OOP REFRESHER — Object-Oriented Programming in TypeScript
 * ============================================================
 *
 * Before diving into design patterns, let's make sure we're
 * comfortable with OOP concepts. Design patterns build heavily
 * on these fundamentals.
 *
 * Topics covered:
 *   1. Classes & Objects
 *   2. Encapsulation
 *   3. Inheritance
 *   4. Polymorphism
 *   5. Abstraction
 *   6. Interfaces
 *   7. Composition vs Inheritance
 *
 * 🏃 RUN THIS FILE:
 *   npx ts-node 00-introduction/oop-refresher.ts
 * ============================================================
 */

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 OOP REFRESHER                        ║");
console.log("╚══════════════════════════════════════════════╝\n");

// ─────────────────────────────────────────────
// 1️⃣ CLASSES & OBJECTS
// ─────────────────────────────────────────────
console.log("1️⃣  CLASSES & OBJECTS");
console.log("─────────────────────────────────────────────");

class Animal {
  // Properties
  name: string;
  sound: string;

  // Constructor — called when creating a new instance
  constructor(name: string, sound: string) {
    this.name = name;
    this.sound = sound;
  }

  // Method
  speak(): string {
    return `${this.name} says ${this.sound}!`;
  }
}

const dog = new Animal("Dog", "Woof");
const cat = new Animal("Cat", "Meow");
console.log(`  ${dog.speak()}`);
console.log(`  ${cat.speak()}\n`);

// ─────────────────────────────────────────────
// 2️⃣ ENCAPSULATION
// ─────────────────────────────────────────────
console.log("2️⃣  ENCAPSULATION");
console.log("─────────────────────────────────────────────");

class BankAccount {
  private _balance: number; // Private — can't be accessed directly from outside

  constructor(initialBalance: number) {
    this._balance = initialBalance;
  }

  // Public getter — controlled access
  get balance(): number {
    return this._balance;
  }

  // Public methods — the only way to interact with _balance
  deposit(amount: number): void {
    if (amount <= 0) throw new Error("Amount must be positive");
    this._balance += amount;
    console.log(`  💰 Deposited $${amount}. Balance: $${this._balance}`);
  }

  withdraw(amount: number): void {
    if (amount > this._balance) throw new Error("Insufficient funds");
    this._balance -= amount;
    console.log(`  💸 Withdrew $${amount}. Balance: $${this._balance}`);
  }
}

const account = new BankAccount(100);
account.deposit(50);
account.withdraw(30);
// account._balance = 1000000; // ❌ Error! Private property
console.log(`  Final balance: $${account.balance}\n`);

// ─────────────────────────────────────────────
// 3️⃣ INHERITANCE
// ─────────────────────────────────────────────
console.log("3️⃣  INHERITANCE");
console.log("─────────────────────────────────────────────");

class Vehicle {
  constructor(
    public brand: string,
    public speed: number
  ) {}

  describe(): string {
    return `${this.brand} going ${this.speed} km/h`;
  }
}

class Car extends Vehicle {
  constructor(
    brand: string,
    speed: number,
    public doors: number
  ) {
    super(brand, speed); // Call parent constructor
  }

  // Override parent method
  describe(): string {
    return `${super.describe()} with ${this.doors} doors`;
  }
}

class Motorcycle extends Vehicle {
  describe(): string {
    return `🏍️ ${super.describe()}`;
  }
}

const car = new Car("Toyota", 120, 4);
const bike = new Motorcycle("Harley", 100);
console.log(`  ${car.describe()}`);
console.log(`  ${bike.describe()}\n`);

// ─────────────────────────────────────────────
// 4️⃣ POLYMORPHISM
// ─────────────────────────────────────────────
console.log("4️⃣  POLYMORPHISM");
console.log("─────────────────────────────────────────────");
console.log("  (Same interface, different behavior)\n");

// All these are Vehicles, but describe() behaves differently
const vehicles: Vehicle[] = [
  new Car("BMW", 200, 4),
  new Motorcycle("Ducati", 180),
  new Vehicle("Bicycle", 25),
];

for (const v of vehicles) {
  console.log(`  → ${v.describe()}`);
}
console.log();

// ─────────────────────────────────────────────
// 5️⃣ ABSTRACTION
// ─────────────────────────────────────────────
console.log("5️⃣  ABSTRACTION");
console.log("─────────────────────────────────────────────");

abstract class Shape {
  abstract area(): number; // Must be implemented by subclasses
  abstract name: string;

  // Concrete method — shared by all subclasses
  describe(): string {
    return `${this.name} with area ${this.area().toFixed(2)}`;
  }
}

class Circle extends Shape {
  name = "Circle";
  constructor(private radius: number) {
    super();
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle extends Shape {
  name = "Rectangle";
  constructor(
    private width: number,
    private height: number
  ) {
    super();
  }
  area(): number {
    return this.width * this.height;
  }
}

const shapes: Shape[] = [new Circle(5), new Rectangle(4, 6)];
for (const s of shapes) {
  console.log(`  📐 ${s.describe()}`);
}
console.log();

// ─────────────────────────────────────────────
// 6️⃣ INTERFACES
// ─────────────────────────────────────────────
console.log("6️⃣  INTERFACES");
console.log("─────────────────────────────────────────────");

// Interfaces define contracts — what methods/properties a class MUST have
interface Printable {
  print(): string;
}

interface Loggable {
  log(): void;
}

// A class can implement multiple interfaces
class Report implements Printable, Loggable {
  constructor(private title: string, private content: string) {}

  print(): string {
    return `📄 ${this.title}: ${this.content}`;
  }

  log(): void {
    console.log(`  [LOG] Report "${this.title}" accessed`);
  }
}

const report = new Report("Sales Q4", "Revenue up 23%");
console.log(`  ${report.print()}`);
report.log();
console.log();

// ─────────────────────────────────────────────
// 7️⃣ COMPOSITION vs INHERITANCE
// ─────────────────────────────────────────────
console.log("7️⃣  COMPOSITION vs INHERITANCE");
console.log("─────────────────────────────────────────────");
console.log('  💡 "Favor composition over inheritance" — GoF\n');

// ❌ Inheritance approach — rigid hierarchy
// class FlyingFish extends Fish, Bird { } // Can't do multiple inheritance!

// ✅ Composition approach — flexible mix-and-match
interface Ability {
  use(): string;
}

class FlyAbility implements Ability {
  use(): string {
    return "can fly 🦅";
  }
}

class SwimAbility implements Ability {
  use(): string {
    return "can swim 🐟";
  }
}

class GameCharacter {
  private abilities: Ability[] = [];

  constructor(public name: string) {}

  addAbility(ability: Ability): void {
    this.abilities.push(ability);
  }

  describe(): string {
    const abilityList = this.abilities.map((a) => a.use()).join(", ");
    return `${this.name}: ${abilityList || "no abilities"}`;
  }
}

const hero = new GameCharacter("Aquaman");
hero.addAbility(new SwimAbility());
hero.addAbility(new FlyAbility());
console.log(`  🎮 ${hero.describe()}`);

const fish = new GameCharacter("Nemo");
fish.addAbility(new SwimAbility());
console.log(`  🎮 ${fish.describe()}\n`);

// ─────────────────────────────────────────────
console.log("─────────────────────────────────────────────");
console.log("💡 KEY TAKEAWAYS:");
console.log("  1. Classes are blueprints, objects are instances");
console.log("  2. Encapsulation hides internal state");
console.log("  3. Inheritance lets you reuse and extend code");
console.log("  4. Polymorphism = same interface, different behavior");
console.log("  5. Interfaces define contracts without implementation");
console.log('  6. Prefer composition over inheritance when possible\n');
