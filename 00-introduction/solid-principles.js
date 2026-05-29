/**
 * ============================================================
 * 📘 SOLID PRINCIPLES (JavaScript Version)
 * ============================================================
 *
 * 🏃 RUN THIS FILE:
 *   node 00-introduction/solid-principles.js
 * ============================================================
 */

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 SOLID PRINCIPLES (JavaScript)        ║");
console.log("╚══════════════════════════════════════════════╝\n");

// S — Single Responsibility
console.log("  S — Single Responsibility Principle\n");

class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }
}

class UserRepository {
  save(user) {
    console.log(`  💾 Saved ${user.name} to database`);
  }
}

class EmailService {
  sendWelcome(user) {
    console.log(`  📧 Sent welcome email to ${user.email}`);
  }
}

const user = new User("Alice", "alice@example.com");
new UserRepository().save(user);
new EmailService().sendWelcome(user);
console.log();

// O — Open/Closed
console.log("  O — Open/Closed Principle\n");

class CircleShape {
  constructor(radius) { this.radius = radius; }
  area() { return Math.PI * this.radius ** 2; }
}

class RectangleShape {
  constructor(width, height) { this.width = width; this.height = height; }
  area() { return this.width * this.height; }
}

class TriangleShape {
  constructor(base, height) { this.base = base; this.height = height; }
  area() { return 0.5 * this.base * this.height; }
}

function calculateTotalArea(shapes) {
  return shapes.reduce((total, shape) => total + shape.area(), 0);
}

const allShapes = [new CircleShape(5), new RectangleShape(4, 6), new TriangleShape(3, 8)];
console.log(`  📐 Total area: ${calculateTotalArea(allShapes).toFixed(2)}\n`);

// L — Liskov Substitution
console.log("  L — Liskov Substitution Principle\n");

class Sparrow {
  move() { return "🐦 Sparrow flies through the sky"; }
}

class Penguin {
  move() { return "🐧 Penguin waddles on the ground"; }
}

function makeBirdMove(bird) {
  console.log(`  ${bird.move()}`);
}

makeBirdMove(new Sparrow());
makeBirdMove(new Penguin());
console.log();

// D — Dependency Inversion
console.log("  D — Dependency Inversion Principle\n");

class MySQLDatabase {
  insert(data) { console.log(`  🗄️  MySQL: Inserted ${JSON.stringify(data)}`); }
}

class MongoDatabase {
  insert(data) { console.log(`  🍃 MongoDB: Inserted ${JSON.stringify(data)}`); }
}

class OrderService {
  constructor(db) { this.db = db; }
  createOrder(item, quantity) { this.db.insert({ item, quantity }); }
}

new OrderService(new MySQLDatabase()).createOrder("Laptop", 1);
new OrderService(new MongoDatabase()).createOrder("Phone", 2);
console.log();

console.log("💡 SOLID SUMMARY:");
console.log("  S — One class, one responsibility");
console.log("  O — Extend behavior without modifying existing code");
console.log("  L — Subtypes must work anywhere the parent works");
console.log("  I — Small, focused interfaces > fat interfaces");
console.log("  D — Depend on abstractions, not concrete classes\n");
