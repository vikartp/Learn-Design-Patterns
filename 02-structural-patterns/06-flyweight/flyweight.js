/**
 * 🎯 FLYWEIGHT — JavaScript Version
 * 🏃 RUN: node 02-structural-patterns/06-flyweight/flyweight.js
 */

class ParticleType {
  constructor(color, sprite, sizeKB) { this.color = color; this.sprite = sprite; this.sizeKB = sizeKB; }
  render(x, y) { return `${this.sprite} [${this.color}] at (${x.toFixed(0)}, ${y.toFixed(0)})`; }
}

class ParticleTypeFactory {
  #cache = new Map();
  getType(color, sprite, sizeKB) {
    const key = `${color}-${sprite}`;
    if (!this.#cache.has(key)) { this.#cache.set(key, new ParticleType(color, sprite, sizeKB)); }
    return this.#cache.get(key);
  }
  get totalTypes() { return this.#cache.size; }
}

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FLYWEIGHT (JavaScript)               ║");
console.log("╚══════════════════════════════════════════════╝\n");

const factory = new ParticleTypeFactory();
const particles = [];
const types = [["red", "🔴"], ["blue", "🔵"], ["green", "🟢"]];
for (let i = 0; i < 500; i++) {
  const [c, s] = types[i % 3];
  const type = factory.getType(c, s, 64);
  particles.push({ type, x: Math.random() * 800, y: Math.random() * 600 });
}
console.log(`  Particles: ${particles.length}, Shared types: ${factory.totalTypes}`);
console.log(`  Memory: ${factory.totalTypes * 64} KB instead of ${particles.length * 64} KB\n`);
