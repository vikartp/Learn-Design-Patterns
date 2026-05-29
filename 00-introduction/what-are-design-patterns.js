/**
 * ============================================================
 * 📘 WHAT ARE DESIGN PATTERNS? (JavaScript Version)
 * ============================================================
 *
 * 🏃 RUN THIS FILE:
 *   node 00-introduction/what-are-design-patterns.js
 * ============================================================
 */

// ─────────────────────────────────────────────
// 🔴 WITHOUT patterns — tightly coupled code
// ─────────────────────────────────────────────

class BadNotificationService {
  send(message, type) {
    if (type === "email") {
      console.log(`  📧 Sending email: ${message}`);
    } else if (type === "sms") {
      console.log(`  📱 Sending SMS: ${message}`);
    } else if (type === "push") {
      console.log(`  🔔 Sending push notification: ${message}`);
    }
  }
}

// ─────────────────────────────────────────────
// 🟢 WITH patterns — using Strategy pattern
// ─────────────────────────────────────────────

class EmailChannel {
  send(message) {
    console.log(`  📧 Sending email: ${message}`);
  }
}

class SMSChannel {
  send(message) {
    console.log(`  📱 Sending SMS: ${message}`);
  }
}

class PushChannel {
  send(message) {
    console.log(`  🔔 Sending push: ${message}`);
  }
}

class NotificationService {
  constructor(channel) {
    this.channel = channel;
  }

  notify(message) {
    this.channel.send(message);
  }

  setChannel(channel) {
    this.channel = channel;
  }
}

// ─────────────────────────────────────────────
// 📋 THE THREE CATEGORIES
// ─────────────────────────────────────────────

const categories = [
  {
    name: "🏭 Creational",
    purpose: "Deal with object creation mechanisms",
    patterns: ["Singleton", "Factory Method", "Abstract Factory", "Builder", "Prototype"],
  },
  {
    name: "🏗️ Structural",
    purpose: "Deal with object composition and relationships",
    patterns: ["Adapter", "Bridge", "Composite", "Decorator", "Facade", "Flyweight", "Proxy"],
  },
  {
    name: "🎭 Behavioral",
    purpose: "Deal with communication between objects",
    patterns: ["Chain of Responsibility", "Command", "Iterator", "Mediator", "Memento", "Observer", "State", "Strategy", "Template Method", "Visitor"],
  },
];

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     📘 WHAT ARE DESIGN PATTERNS?            ║");
console.log("╚══════════════════════════════════════════════╝\n");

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
