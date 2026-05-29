export {};

/**
 * ============================================================
 * 🎯 MODULE PATTERN — Encapsulation in JavaScript/TypeScript
 * ============================================================
 *
 * The Module pattern is fundamental to JS/TS. It provides:
 *   - Private state (via closures or ES modules)
 *   - Public API (explicit exports)
 *   - Namespace isolation
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/01-module/module.ts
 * ============================================================
 */

// ─── Approach 1: IIFE Module (Classic JS) ─────

const CounterModule = (() => {
  // Private state
  let count = 0;
  const MAX = 100;

  // Private function
  function validate(value: number): boolean {
    return value >= 0 && value <= MAX;
  }

  // Public API
  return {
    increment(): number {
      if (validate(count + 1)) count++;
      return count;
    },
    decrement(): number {
      if (validate(count - 1)) count--;
      return count;
    },
    reset(): number {
      count = 0;
      return count;
    },
    getCount(): number {
      return count;
    },
  };
})();

// ─── Approach 2: ES Module with Class (Modern TS) ─────

class UserService {
  private users = new Map<string, { name: string; email: string }>();

  addUser(id: string, name: string, email: string): void {
    this.users.set(id, { name, email });
  }

  getUser(id: string) {
    return this.users.get(id);
  }

  listUsers() {
    return Array.from(this.users.values());
  }
}

// Export as singleton module
const userService = new UserService();

// ─── Approach 3: Namespace-like Module ─────

const MathUtils = {
  clamp: (val: number, min: number, max: number): number =>
    Math.min(Math.max(val, min), max),

  lerp: (a: number, b: number, t: number): number =>
    a + (b - a) * t,

  random: (min: number, max: number): number =>
    Math.floor(Math.random() * (max - min + 1)) + min,
} as const;

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MODULE PATTERN                       ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("1️⃣  IIFE Module (Counter):");
console.log(`  Count: ${CounterModule.getCount()}`);
console.log(`  Increment: ${CounterModule.increment()}`);
console.log(`  Increment: ${CounterModule.increment()}`);
console.log(`  Decrement: ${CounterModule.decrement()}`);
console.log(`  Reset: ${CounterModule.reset()}\n`);

console.log("2️⃣  Class Module (UserService):");
userService.addUser("1", "Alice", "alice@example.com");
userService.addUser("2", "Bob", "bob@example.com");
console.log(`  Users: ${JSON.stringify(userService.listUsers())}\n`);

console.log("3️⃣  Namespace Module (MathUtils):");
console.log(`  clamp(15, 0, 10): ${MathUtils.clamp(15, 0, 10)}`);
console.log(`  lerp(0, 100, 0.5): ${MathUtils.lerp(0, 100, 0.5)}`);
console.log(`  random(1, 6): ${MathUtils.random(1, 6)}\n`);
