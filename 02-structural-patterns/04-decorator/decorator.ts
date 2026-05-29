export {};

/**
 * ============================================================
 * 🎯 DECORATOR PATTERN — Coffee Shop Example
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/04-decorator/decorator.ts
 * ============================================================
 */

// Component interface
interface Coffee {
  cost(): number;
  description(): string;
}

// Base concrete component
class SimpleCoffee implements Coffee {
  cost(): number { return 5; }
  description(): string { return "Simple coffee"; }
}

// Base decorator
abstract class CoffeeDecorator implements Coffee {
  constructor(protected coffee: Coffee) {}
  cost(): number { return this.coffee.cost(); }
  description(): string { return this.coffee.description(); }
}

// Concrete decorators
class MilkDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 2; }
  description(): string { return `${this.coffee.description()} + milk 🥛`; }
}

class SugarDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 1; }
  description(): string { return `${this.coffee.description()} + sugar 🍬`; }
}

class WhippedCreamDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 3; }
  description(): string { return `${this.coffee.description()} + whipped cream 🍦`; }
}

class CaramelDecorator extends CoffeeDecorator {
  cost(): number { return this.coffee.cost() + 2.5; }
  description(): string { return `${this.coffee.description()} + caramel 🍯`; }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 DECORATOR PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Order 1: Simple coffee
let coffee1: Coffee = new SimpleCoffee();
console.log(`  ☕ Order 1: ${coffee1.description()}`);
console.log(`     💰 Cost: $${coffee1.cost().toFixed(2)}\n`);

// Order 2: Coffee with milk and sugar (stacking decorators!)
let coffee2: Coffee = new SimpleCoffee();
coffee2 = new MilkDecorator(coffee2);
coffee2 = new SugarDecorator(coffee2);
console.log(`  ☕ Order 2: ${coffee2.description()}`);
console.log(`     💰 Cost: $${coffee2.cost().toFixed(2)}\n`);

// Order 3: Fancy coffee — stack all the decorators!
let coffee3: Coffee = new SimpleCoffee();
coffee3 = new MilkDecorator(coffee3);
coffee3 = new WhippedCreamDecorator(coffee3);
coffee3 = new CaramelDecorator(coffee3);
coffee3 = new SugarDecorator(coffee3);
console.log(`  ☕ Order 3: ${coffee3.description()}`);
console.log(`     💰 Cost: $${coffee3.cost().toFixed(2)}\n`);

console.log("💡 Each decorator wraps the previous one, adding cost & description.");
console.log("   You can combine them in any order and quantity!\n");
