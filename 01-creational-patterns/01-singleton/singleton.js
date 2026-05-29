/**
 * 🎯 SINGLETON PATTERN — JavaScript Version
 *
 * 🏃 RUN: node 01-creational-patterns/01-singleton/singleton.js
 */

// Classic Singleton using closure
class Singleton {
  static #instance = null;
  #value;

  constructor(value) {
    if (Singleton.#instance) {
      return Singleton.#instance;
    }
    this.#value = value;
    Singleton.#instance = this;
  }

  getValue() {
    return this.#value;
  }

  static getInstance(value) {
    if (!Singleton.#instance) {
      Singleton.#instance = new Singleton(value);
      console.log(`  ✨ Created new Singleton with value: "${value}"`);
    } else {
      console.log(`  ♻️  Returning existing Singleton`);
    }
    return Singleton.#instance;
  }
}

// Logger Singleton
class Logger {
  static #instance = null;
  #logs = [];

  constructor() {
    if (Logger.#instance) return Logger.#instance;
    Logger.#instance = this;
  }

  static getInstance() {
    if (!Logger.#instance) {
      Logger.#instance = new Logger();
    }
    return Logger.#instance;
  }

  log(message) {
    const timestamp = new Date().toISOString().split("T")[1].split(".")[0];
    const entry = `[${timestamp}] ${message}`;
    this.#logs.push(entry);
    console.log(`  📝 ${entry}`);
  }

  getHistory() { return [...this.#logs]; }
  get count() { return this.#logs.length; }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 SINGLETON PATTERN (JavaScript)       ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("1️⃣  Classic Singleton:");
const s1 = Singleton.getInstance("FIRST");
const s2 = Singleton.getInstance("SECOND");
console.log(`  Same instance? ${s1 === s2}\n`);

console.log("2️⃣  Logger Singleton:");
const logger1 = Logger.getInstance();
const logger2 = Logger.getInstance();
logger1.log("Application started");
logger2.log("User logged in");
console.log(`  Same instance? ${logger1 === logger2}`);
console.log(`  Total logs: ${logger1.count}\n`);
