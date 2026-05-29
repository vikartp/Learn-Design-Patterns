export {};

/**
 * ============================================================
 * 🎯 PROTOTYPE PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Create new objects by cloning existing ones.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/05-prototype/prototype.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Prototype Interface
// ─────────────────────────────────────────────

interface Cloneable<T> {
  clone(): T;
}

// ─────────────────────────────────────────────
// 📦 Concrete Prototype — Game Character
// ─────────────────────────────────────────────

class GameCharacter implements Cloneable<GameCharacter> {
  constructor(
    public name: string,
    public health: number,
    public attack: number,
    public defense: number,
    public abilities: string[],
    public position: { x: number; y: number }
  ) {}

  // Deep clone — creates a completely independent copy
  clone(): GameCharacter {
    return new GameCharacter(
      this.name,
      this.health,
      this.attack,
      this.defense,
      [...this.abilities],                          // Clone array
      { x: this.position.x, y: this.position.y }   // Clone nested object
    );
  }

  toString(): string {
    return [
      `  🎮 ${this.name}`,
      `     ❤️  HP: ${this.health} | ⚔️  ATK: ${this.attack} | 🛡️  DEF: ${this.defense}`,
      `     ✨ Abilities: ${this.abilities.join(", ")}`,
      `     📍 Position: (${this.position.x}, ${this.position.y})`,
    ].join("\n");
  }
}

// ─────────────────────────────────────────────
// 📦 Prototype Registry — Stores pre-configured prototypes
// ─────────────────────────────────────────────

class CharacterRegistry {
  private prototypes = new Map<string, GameCharacter>();

  register(key: string, prototype: GameCharacter): void {
    this.prototypes.set(key, prototype);
  }

  create(key: string): GameCharacter {
    const prototype = this.prototypes.get(key);
    if (!prototype) throw new Error(`Prototype "${key}" not found`);
    return prototype.clone();
  }

  listPrototypes(): string[] {
    return Array.from(this.prototypes.keys());
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 PROTOTYPE PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

// 1. Create prototype templates
const registry = new CharacterRegistry();

registry.register(
  "warrior",
  new GameCharacter("Warrior", 100, 25, 15, ["Slash", "Shield Bash"], { x: 0, y: 0 })
);

registry.register(
  "mage",
  new GameCharacter("Mage", 60, 35, 5, ["Fireball", "Ice Blast", "Teleport"], { x: 0, y: 0 })
);

registry.register(
  "archer",
  new GameCharacter("Archer", 80, 30, 10, ["Power Shot", "Rain of Arrows"], { x: 0, y: 0 })
);

console.log(`📋 Available prototypes: ${registry.listPrototypes().join(", ")}\n`);

// 2. Clone and customize
console.log("1️⃣  Original Warrior Template:");
const warriorTemplate = registry.create("warrior");
console.log(warriorTemplate.toString());

console.log("\n2️⃣  Cloned & Customized Warriors:");
console.log("─────────────────────────────────────────────");

const warrior1 = registry.create("warrior");
warrior1.name = "Thorin";
warrior1.health = 120;
warrior1.position = { x: 10, y: 5 };
warrior1.abilities.push("Berserker Rage");
console.log(warrior1.toString());

const warrior2 = registry.create("warrior");
warrior2.name = "Brienne";
warrior2.defense = 25;
warrior2.position = { x: -5, y: 12 };
console.log(warrior2.toString());

// 3. Prove independence
console.log("\n3️⃣  Proving clones are independent:");
console.log("─────────────────────────────────────────────");
console.log(`  Thorin's abilities: ${warrior1.abilities.join(", ")}`);
console.log(`  Brienne's abilities: ${warrior2.abilities.join(", ")}`);
console.log(`  Are they the same object? ${warrior1 === warrior2}`); // false

console.log("\n💡 KEY POINTS:");
console.log("  • Clone creates an independent copy (deep clone!)");
console.log("  • Registry stores reusable prototype templates");
console.log("  • Modifying a clone doesn't affect the original");
console.log("  • Much faster than creating complex objects from scratch\n");
