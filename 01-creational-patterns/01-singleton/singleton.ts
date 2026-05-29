export {};

/**
 * ============================================================
 * 🎯 SINGLETON PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Ensure a class has only ONE instance and provide
 *         a global point of access to it.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/01-singleton/singleton.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Classic Singleton
// ─────────────────────────────────────────────

class Singleton {
  private static instance: Singleton;
  private _value: string;

  // Private constructor prevents direct instantiation
  private constructor(value: string) {
    this._value = value;
  }

  // The only way to get an instance
  public static getInstance(value: string): Singleton {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton(value);
      console.log(`  ✨ Created new Singleton with value: "${value}"`);
    } else {
      console.log(`  ♻️  Returning existing Singleton (requested: "${value}", actual: "${Singleton.instance._value}")`);
    }
    return Singleton.instance;
  }

  public getValue(): string {
    return this._value;
  }
}

// ─────────────────────────────────────────────
// 📦 Modern TypeScript Singleton (Lazy, Thread-safe in JS)
// ─────────────────────────────────────────────

class Logger {
  private static instance: Logger;
  private logs: string[] = [];

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  log(message: string): void {
    const timestamp = new Date().toISOString().split("T")[1].split(".")[0];
    const entry = `[${timestamp}] ${message}`;
    this.logs.push(entry);
    console.log(`  📝 ${entry}`);
  }

  getHistory(): string[] {
    return [...this.logs]; // Return a copy to preserve encapsulation
  }

  get count(): number {
    return this.logs.length;
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 SINGLETON PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Demo 1: Classic Singleton
console.log("1️⃣  Classic Singleton:");
console.log("─────────────────────────────────────────────");
const s1 = Singleton.getInstance("FIRST");
const s2 = Singleton.getInstance("SECOND"); // Won't create a new one!
console.log(`  Same instance? ${s1 === s2}`); // true
console.log();

// Demo 2: Logger Singleton
console.log("2️⃣  Logger Singleton:");
console.log("─────────────────────────────────────────────");
const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();

logger1.log("Application started");
logger2.log("User logged in"); // Same instance!
logger1.log("Processing request");

console.log(`\n  Same instance? ${logger1 === logger2}`); // true
console.log(`  Total logs: ${logger1.count}`); // 3
console.log();

// ─────────────────────────────────────────────
console.log("💡 KEY POINTS:");
console.log("  • Private constructor prevents 'new Singleton()'");
console.log("  • Static getInstance() controls access");
console.log("  • Only ONE instance ever exists");
console.log("  • All references point to the same object\n");
