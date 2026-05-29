/**
 * 🎯 DECORATOR — JavaScript Version (Coffee Shop)
 * 🏃 RUN: node 02-structural-patterns/04-decorator/decorator.js
 */

class SimpleCoffee {
  cost() { return 5; }
  description() { return "Simple coffee"; }
}

class MilkDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost() + 2; }
  description() { return `${this.coffee.description()} + milk 🥛`; }
}

class SugarDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost() + 1; }
  description() { return `${this.coffee.description()} + sugar 🍬`; }
}

class WhippedCreamDecorator {
  constructor(coffee) { this.coffee = coffee; }
  cost() { return this.coffee.cost() + 3; }
  description() { return `${this.coffee.description()} + whipped cream 🍦`; }
}

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 DECORATOR (JavaScript)               ║");
console.log("╚══════════════════════════════════════════════╝\n");

let coffee = new SimpleCoffee();
coffee = new MilkDecorator(coffee);
coffee = new SugarDecorator(coffee);
coffee = new WhippedCreamDecorator(coffee);

console.log(`  ☕ ${coffee.description()}`);
console.log(`  💰 $${coffee.cost().toFixed(2)}\n`);
