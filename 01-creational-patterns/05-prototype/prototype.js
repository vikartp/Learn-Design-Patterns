/**
 * 🎯 PROTOTYPE PATTERN — JavaScript Version
 * 🏃 RUN: node 01-creational-patterns/05-prototype/prototype.js
 */

class GameCharacter {
  constructor(name, health, attack, defense, abilities, position) {
    this.name = name;
    this.health = health;
    this.attack = attack;
    this.defense = defense;
    this.abilities = abilities;
    this.position = position;
  }

  clone() {
    return new GameCharacter(
      this.name, this.health, this.attack, this.defense,
      [...this.abilities],
      { ...this.position }
    );
  }

  toString() {
    return `  🎮 ${this.name} | HP:${this.health} ATK:${this.attack} DEF:${this.defense} | ${this.abilities.join(", ")}`;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 PROTOTYPE (JavaScript)               ║");
console.log("╚══════════════════════════════════════════════╝\n");

const template = new GameCharacter("Warrior", 100, 25, 15, ["Slash"], { x: 0, y: 0 });
console.log("  Template:", template.toString());

const hero1 = template.clone();
hero1.name = "Thorin";
hero1.abilities.push("Berserker Rage");

const hero2 = template.clone();
hero2.name = "Brienne";
hero2.defense = 25;

console.log("  Clone 1:", hero1.toString());
console.log("  Clone 2:", hero2.toString());
console.log(`  Template unchanged: ${template.abilities.join(", ")}`);
console.log(`  Independent? ${hero1 !== hero2}\n`);
