export {};

/**
 * ============================================================
 * 📘 WHAT ARE DESIGN PATTERNS?
 * ============================================================
 *
 * Design patterns are reusable solutions to commonly occurring
 * problems in software design. They are NOT finished code you
 * can copy-paste — they are templates for solving problems.
 *
 * 📜 HISTORY
 * ----------
 * The concept was popularized by the "Gang of Four" (GoF):
 *   - Erich Gamma
 *   - Richard Helm
 *   - Ralph Johnson
 *   - John Vlissides
 *
 * Their 1994 book "Design Patterns: Elements of Reusable
 * Object-Oriented Software" cataloged 23 patterns in three
 * categories: Creational, Structural, and Behavioral.
 *
 * 🏃 RUN THIS FILE:
 *   npx ts-node 00-introduction/what-are-design-patterns.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 🔴 WITHOUT patterns — tightly coupled code
// ─────────────────────────────────────────────

class BadNotificationService {
  send(message: string, type: string): void {
    if (type === "email") {
      console.log(`  📧 Sending email: ${message}`);
    } else if (type === "sms") {
      console.log(`  📱 Sending SMS: ${message}`);
    } else if (type === "push") {
      console.log(`  🔔 Sending push notification: ${message}`);
    }
    // Adding a new channel means modifying THIS class — violating Open/Closed Principle!
  }
}

// ─────────────────────────────────────────────
// 🟢 WITH patterns — using Strategy pattern
// ─────────────────────────────────────────────

// Step 1: Define a common interface
interface NotificationChannel {
  send(message: string): void;
}

// Step 2: Implement concrete strategies
class EmailChannel implements NotificationChannel {
  send(message: string): void {
    console.log(`  📧 Sending email: ${message}`);
  }
}

class SMSChannel implements NotificationChannel {
  send(message: string): void {
    console.log(`  📱 Sending SMS: ${message}`);
  }
}

class PushChannel implements NotificationChannel {
  send(message: string): void {
    console.log(`  🔔 Sending push: ${message}`);
  }
}

// Step 3: Context uses the strategy
class NotificationService {
  constructor(private channel: NotificationChannel) {}

  notify(message: string): void {
    this.channel.send(message);
  }

  // Swap strategy at runtime!
  setChannel(channel: NotificationChannel): void {
    this.channel = channel;
  }
}

// ─────────────────────────────────────────────
// 📋 THE THREE CATEGORIES OF DESIGN PATTERNS
// ─────────────────────────────────────────────

interface PatternCategory {
  name: string;
  purpose: string;
  patterns: string[];
}

const categories: PatternCategory[] = [
  {
    name: "🏭 Creational",
    purpose: "Deal with object creation mechanisms",
    patterns: [
      "Singleton",
      "Factory Method",
      "Abstract Factory",
      "Builder",
      "Prototype",
    ],
  },
  {
    name: "🏗️ Structural",
    purpose: "Deal with object composition and relationships",
    patterns: [
      "Adapter",
      "Bridge",
      "Composite",
      "Decorator",
      "Facade",
      "Flyweight",
      "Proxy",
    ],
  },
  {
    name: "🎭 Behavioral",
    purpose: "Deal with communication between objects",
    patterns: [
      "Chain of Responsibility",
      "Command",
      "Iterator",
      "Mediator",
      "Memento",
      "Observer",
      "State",
      "Strategy",
      "Template Method",
      "Visitor",
    ],
  },
];

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 WHAT ARE DESIGN PATTERNS?            ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Demo: Without patterns
console.log("❌ WITHOUT patterns (tightly coupled):");
const badService = new BadNotificationService();
badService.send("Hello!", "email");
badService.send("Hello!", "sms");

console.log("\n✅ WITH patterns (Strategy pattern):");
const service = new NotificationService(new EmailChannel());
service.notify("Hello via Email!");
service.setChannel(new SMSChannel());
service.notify("Hello via SMS!");
service.setChannel(new PushChannel());
service.notify("Hello via Push!");

console.log("\n─────────────────────────────────────────────");
console.log("📋 THE 23 GoF PATTERNS BY CATEGORY:\n");

for (const category of categories) {
  console.log(`  ${category.name}`);
  console.log(`  Purpose: ${category.purpose}`);
  console.log(`  Patterns: ${category.patterns.join(", ")}`);
  console.log();
}

console.log("─────────────────────────────────────────────");
console.log("💡 KEY TAKEAWAYS:");
console.log("  1. Patterns are proven solutions, not invented code");
console.log("  2. They improve communication between developers");
console.log("  3. They make code more flexible and maintainable");
console.log("  4. Don't force patterns — use them when they fit!\n");
