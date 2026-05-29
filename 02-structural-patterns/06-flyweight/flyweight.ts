export {};

/**
 * ============================================================
 * 🎯 FLYWEIGHT PATTERN — Game Particle System
 * ============================================================
 *
 * Imagine a game rendering 10,000 particles. Without Flyweight,
 * each particle stores its own color, sprite, texture — massive
 * memory waste since most particles share the same appearance.
 *
 * With Flyweight: shared state (color, sprite) is stored ONCE;
 * unique state (x, y, speed) stays per-particle.
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/06-flyweight/flyweight.ts
 * ============================================================
 */

// Flyweight — stores SHARED (intrinsic) state
class ParticleType {
  constructor(
    public readonly color: string,
    public readonly sprite: string,
    public readonly sizeKB: number // Memory cost of the sprite
  ) {}

  render(x: number, y: number): string {
    return `${this.sprite} [${this.color}] at (${x}, ${y})`;
  }
}

// Flyweight Factory — ensures each type is created only ONCE
class ParticleTypeFactory {
  private cache = new Map<string, ParticleType>();

  getType(color: string, sprite: string, sizeKB: number): ParticleType {
    const key = `${color}-${sprite}`;
    if (!this.cache.has(key)) {
      this.cache.set(key, new ParticleType(color, sprite, sizeKB));
      console.log(`  ✨ Created new ParticleType: ${key} (${sizeKB} KB)`);
    }
    return this.cache.get(key)!;
  }

  get totalTypes(): number { return this.cache.size; }
  get totalSharedMemory(): number {
    let total = 0;
    this.cache.forEach(t => total += t.sizeKB);
    return total;
  }
}

// Context — stores UNIQUE (extrinsic) state + reference to shared flyweight
class Particle {
  constructor(
    private type: ParticleType, // Shared!
    public x: number,           // Unique
    public y: number,           // Unique
    public speed: number        // Unique
  ) {}

  render(): string {
    return this.type.render(this.x, this.y);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FLYWEIGHT PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

const factory = new ParticleTypeFactory();
const particles: Particle[] = [];

console.log("📦 Creating 1000 particles (only 3 unique types):\n");

// Create 1000 particles, but only 3 shared types
for (let i = 0; i < 1000; i++) {
  let type: ParticleType;
  const rand = Math.random();

  if (rand < 0.33) {
    type = factory.getType("red", "🔴", 64);
  } else if (rand < 0.66) {
    type = factory.getType("blue", "🔵", 64);
  } else {
    type = factory.getType("green", "🟢", 64);
  }

  particles.push(new Particle(type, Math.random() * 800, Math.random() * 600, Math.random() * 10));
}

console.log(`\n📊 MEMORY SAVINGS:`);
console.log(`  Total particles: ${particles.length}`);
console.log(`  Unique types:    ${factory.totalTypes}`);
console.log(`  Shared memory:   ${factory.totalSharedMemory} KB (instead of ${particles.length * 64} KB)`);
console.log(`  Savings:         ${((1 - factory.totalSharedMemory / (particles.length * 64)) * 100).toFixed(1)}%`);

console.log(`\n🎮 Sample renders:`);
particles.slice(0, 5).forEach(p => console.log(`  ${p.render()}`));
console.log();
