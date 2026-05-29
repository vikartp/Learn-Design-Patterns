export {};

/**
 * ============================================================
 * 🎯 STRATEGY PATTERN — Shipping Cost Calculator
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/08-strategy/strategy.ts
 * ============================================================
 */

// Strategy interface
interface ShippingStrategy {
  calculate(weight: number, distance: number): number;
  name: string;
}

// Concrete strategies
class StandardShipping implements ShippingStrategy {
  name = "📦 Standard (5-7 days)";
  calculate(weight: number, distance: number): number {
    return weight * 0.5 + distance * 0.01;
  }
}

class ExpressShipping implements ShippingStrategy {
  name = "🚀 Express (2-3 days)";
  calculate(weight: number, distance: number): number {
    return weight * 1.5 + distance * 0.03 + 5;
  }
}

class OvernightShipping implements ShippingStrategy {
  name = "⚡ Overnight (next day)";
  calculate(weight: number, distance: number): number {
    return weight * 3 + distance * 0.05 + 15;
  }
}

class FreeShipping implements ShippingStrategy {
  name = "🎉 Free Shipping";
  calculate(_weight: number, _distance: number): number {
    return 0;
  }
}

// Context
class ShippingCalculator {
  private strategy: ShippingStrategy;

  constructor(strategy: ShippingStrategy) {
    this.strategy = strategy;
  }

  setStrategy(strategy: ShippingStrategy): void {
    this.strategy = strategy;
  }

  calculateCost(weight: number, distance: number): void {
    const cost = this.strategy.calculate(weight, distance);
    console.log(`  ${this.strategy.name}: $${cost.toFixed(2)}`);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 STRATEGY PATTERN                     ║");
console.log("╚══════════════════════════════════════════════╝\n");

const calculator = new ShippingCalculator(new StandardShipping());
const weight = 10; // kg
const distance = 500; // km

console.log(`  📦 Package: ${weight}kg, ${distance}km\n`);
console.log("  Comparing shipping options:");
console.log("  ─────────────────────────────────────────");

const strategies: ShippingStrategy[] = [
  new FreeShipping(),
  new StandardShipping(),
  new ExpressShipping(),
  new OvernightShipping(),
];

for (const strategy of strategies) {
  calculator.setStrategy(strategy);
  calculator.calculateCost(weight, distance);
}

console.log("\n💡 Swap algorithms at runtime without changing the calculator!");
console.log("   Adding a new strategy = just add a new class.\n");
