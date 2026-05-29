export {};

/**
 * ============================================================
 * 📘 SOLID PRINCIPLES — The Foundation of Good OOP Design
 * ============================================================
 *
 * SOLID is an acronym for five design principles that help
 * developers create maintainable, flexible, and scalable code.
 *
 *   S — Single Responsibility Principle
 *   O — Open/Closed Principle
 *   L — Liskov Substitution Principle
 *   I — Interface Segregation Principle
 *   D — Dependency Inversion Principle
 *
 * 🏃 RUN THIS FILE:
 *   npx ts-node 00-introduction/solid-principles.ts
 * ============================================================
 */

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 SOLID PRINCIPLES                     ║");
console.log("╚══════════════════════════════════════════════╝\n");

// ═════════════════════════════════════════════
// S — SINGLE RESPONSIBILITY PRINCIPLE (SRP)
// ═════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  S — Single Responsibility Principle");
console.log("  'A class should have only ONE reason to change'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

// ❌ BAD: One class doing too many things
class BadUser {
  constructor(public name: string, public email: string) {}

  saveToDatabase(): void {
    console.log("  Saving to DB...");
  }
  sendEmail(): void {
    console.log("  Sending email...");
  }
  generateReport(): void {
    console.log("  Generating report...");
  }
  // This class has 3 reasons to change: DB logic, email logic, report logic
}

// ✅ GOOD: Each class has ONE responsibility
class User {
  constructor(public name: string, public email: string) {}
}

class UserRepository {
  save(user: User): void {
    console.log(`  💾 Saved ${user.name} to database`);
  }
}

class EmailService {
  sendWelcome(user: User): void {
    console.log(`  📧 Sent welcome email to ${user.email}`);
  }
}

const user = new User("Alice", "alice@example.com");
new UserRepository().save(user);
new EmailService().sendWelcome(user);
console.log();

// ═════════════════════════════════════════════
// O — OPEN/CLOSED PRINCIPLE (OCP)
// ═════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  O — Open/Closed Principle");
console.log("  'Open for extension, closed for modification'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

// ❌ BAD: Must modify this function for every new shape
function badCalculateArea(shape: { type: string; radius?: number; width?: number; height?: number }): number {
  if (shape.type === "circle") return Math.PI * (shape.radius! ** 2);
  if (shape.type === "rectangle") return shape.width! * shape.height!;
  // Adding triangle? Must modify THIS function...
  return 0;
}

// ✅ GOOD: Extend by adding new classes, never modify existing code
interface AreaShape {
  area(): number;
}

class CircleShape implements AreaShape {
  constructor(private radius: number) {}
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}

class RectangleShape implements AreaShape {
  constructor(private width: number, private height: number) {}
  area(): number {
    return this.width * this.height;
  }
}

// Adding a new shape? Just add a new class — no existing code changes!
class TriangleShape implements AreaShape {
  constructor(private base: number, private height: number) {}
  area(): number {
    return 0.5 * this.base * this.height;
  }
}

function calculateTotalArea(shapes: AreaShape[]): number {
  return shapes.reduce((total, shape) => total + shape.area(), 0);
}

const allShapes: AreaShape[] = [
  new CircleShape(5),
  new RectangleShape(4, 6),
  new TriangleShape(3, 8),
];
console.log(`  📐 Total area: ${calculateTotalArea(allShapes).toFixed(2)}\n`);

// ═════════════════════════════════════════════
// L — LISKOV SUBSTITUTION PRINCIPLE (LSP)
// ═════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  L — Liskov Substitution Principle");
console.log("  'Subtypes must be substitutable for their base types'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

// ✅ GOOD: Any Bird subtype can be used where Bird is expected
abstract class Bird {
  abstract move(): string;
}

class Sparrow extends Bird {
  move(): string {
    return "🐦 Sparrow flies through the sky";
  }
}

class Penguin extends Bird {
  move(): string {
    return "🐧 Penguin waddles on the ground"; // Still moves, just differently!
  }
}

// This function works with ANY Bird — no surprises
function makeBirdMove(bird: Bird): void {
  console.log(`  ${bird.move()}`);
}

makeBirdMove(new Sparrow());
makeBirdMove(new Penguin());
console.log();

// ═════════════════════════════════════════════
// I — INTERFACE SEGREGATION PRINCIPLE (ISP)
// ═════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  I — Interface Segregation Principle");
console.log("  'No client should be forced to depend on methods it does not use'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

// ❌ BAD: Fat interface — forces all implementations to have all methods
// interface BadWorker {
//   work(): void;
//   eat(): void;
//   sleep(): void;
// }
// A Robot can work but doesn't eat or sleep!

// ✅ GOOD: Segregated interfaces — each client depends only on what it needs
interface Workable {
  work(): string;
}

interface Eatable {
  eat(): string;
}

class HumanWorker implements Workable, Eatable {
  work(): string {
    return "👨‍💼 Human is working";
  }
  eat(): string {
    return "🍕 Human is eating";
  }
}

class RobotWorker implements Workable {
  work(): string {
    return "🤖 Robot is working";
  }
  // No eat() — robots don't eat!
}

const workers: Workable[] = [new HumanWorker(), new RobotWorker()];
for (const w of workers) {
  console.log(`  ${w.work()}`);
}
console.log();

// ═════════════════════════════════════════════
// D — DEPENDENCY INVERSION PRINCIPLE (DIP)
// ═════════════════════════════════════════════
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  D — Dependency Inversion Principle");
console.log("  'Depend on abstractions, not concretions'");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

// ❌ BAD: High-level module depends on low-level module directly
// class BadOrderService {
//   private db = new MySQLDatabase(); // Tightly coupled!
//   save(order: any) { this.db.insert(order); }
// }

// ✅ GOOD: Both depend on an abstraction (interface)
interface Database {
  insert(data: Record<string, unknown>): void;
}

class MySQLDatabase implements Database {
  insert(data: Record<string, unknown>): void {
    console.log(`  🗄️  MySQL: Inserted ${JSON.stringify(data)}`);
  }
}

class MongoDatabase implements Database {
  insert(data: Record<string, unknown>): void {
    console.log(`  🍃 MongoDB: Inserted ${JSON.stringify(data)}`);
  }
}

// High-level module depends on the abstraction (Database), not MySQL/Mongo
class OrderService {
  constructor(private db: Database) {} // Injected!

  createOrder(item: string, quantity: number): void {
    this.db.insert({ item, quantity });
  }
}

// Easy to swap implementations!
const mysqlService = new OrderService(new MySQLDatabase());
mysqlService.createOrder("Laptop", 1);

const mongoService = new OrderService(new MongoDatabase());
mongoService.createOrder("Phone", 2);
console.log();

// ─────────────────────────────────────────────
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("💡 SOLID SUMMARY:");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("  S — One class, one responsibility");
console.log("  O — Extend behavior without modifying existing code");
console.log("  L — Subtypes must work anywhere the parent works");
console.log("  I — Small, focused interfaces > fat interfaces");
console.log("  D — Depend on abstractions, not concrete classes\n");
