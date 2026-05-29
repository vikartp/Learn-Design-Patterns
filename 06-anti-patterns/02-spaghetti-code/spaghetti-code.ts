export {};

/**
 * ============================================================
 * ⚠️  SPAGHETTI CODE — And How to Refactor It
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 06-anti-patterns/02-spaghetti-code/spaghetti-code.ts
 * ============================================================
 */

// ─── ❌ SPAGHETTI CODE ─────
// Everything is tangled: validation, business logic, formatting,
// error handling — all mixed together with no structure.

function processOrderBad(data: Record<string, unknown>): void {
  console.log("  ❌ Spaghetti version:");
  // Validation mixed with logic mixed with output
  if (data.items && Array.isArray(data.items) && data.items.length > 0) {
    let total = 0;
    for (let i = 0; i < data.items.length; i++) {
      const item = data.items[i] as Record<string, unknown>;
      if (item.price && typeof item.price === "number" && item.price > 0) {
        if (item.qty && typeof item.qty === "number" && item.qty > 0) {
          total += (item.price as number) * (item.qty as number);
          if ((item.qty as number) > 100) {
            total = total * 0.9; // discount buried in logic
          }
        } else {
          console.log("  bad qty");
        }
      } else {
        console.log("  bad price");
      }
    }
    if (data.coupon === "SAVE10") {
      total = total * 0.9; // another discount randomly here
    }
    console.log("  total: " + total);
    // More spaghetti continues...
  }
}

// ─── ✅ CLEAN REFACTORED VERSION ─────
// Using Strategy pattern for discounts, clear separation of concerns

interface DiscountStrategy {
  apply(total: number): number;
  describe(): string;
}

class BulkDiscount implements DiscountStrategy {
  apply(total: number): number { return total * 0.9; }
  describe(): string { return "10% bulk discount"; }
}

class CouponDiscount implements DiscountStrategy {
  constructor(private code: string, private percentage: number) {}
  apply(total: number): number { return total * (1 - this.percentage / 100); }
  describe(): string { return `${this.percentage}% coupon (${this.code})`; }
}

interface OrderItem {
  name: string;
  price: number;
  quantity: number;
}

class OrderValidator {
  validate(items: OrderItem[]): string[] {
    const errors: string[] = [];
    if (items.length === 0) errors.push("No items in order");
    for (const item of items) {
      if (item.price <= 0) errors.push(`Invalid price for ${item.name}`);
      if (item.quantity <= 0) errors.push(`Invalid quantity for ${item.name}`);
    }
    return errors;
  }
}

class OrderCalculator {
  calculateSubtotal(items: OrderItem[]): number {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  applyDiscounts(total: number, discounts: DiscountStrategy[]): number {
    for (const discount of discounts) {
      total = discount.apply(total);
      console.log(`     📉 Applied: ${discount.describe()}`);
    }
    return total;
  }
}

class OrderProcessor {
  private validator = new OrderValidator();
  private calculator = new OrderCalculator();

  process(items: OrderItem[], discounts: DiscountStrategy[] = []): void {
    // 1. Validate
    const errors = this.validator.validate(items);
    if (errors.length > 0) {
      console.log(`  ❌ Validation failed: ${errors.join(", ")}`);
      return;
    }

    // 2. Calculate
    const subtotal = this.calculator.calculateSubtotal(items);
    console.log(`     📦 Subtotal: $${subtotal.toFixed(2)}`);

    // 3. Apply discounts
    const total = this.calculator.applyDiscounts(subtotal, discounts);

    // 4. Display
    console.log(`     💰 Final total: $${total.toFixed(2)}`);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  ⚠️  SPAGHETTI CODE — Anti-Pattern & Fix     ║");
console.log("╚══════════════════════════════════════════════╝\n");

processOrderBad({
  items: [{ price: 10, qty: 5 }, { price: 20, qty: 3 }],
  coupon: "SAVE10",
});

console.log("\n  ✅ Clean refactored version:");
console.log("  ─────────────────────────────────────────");
const processor = new OrderProcessor();
processor.process(
  [
    { name: "Widget", price: 10, quantity: 5 },
    { name: "Gadget", price: 20, quantity: 3 },
  ],
  [new BulkDiscount(), new CouponDiscount("SAVE10", 10)]
);

console.log("\n💡 Separate validation, calculation, and presentation.");
console.log("   Each class is focused, testable, and extensible.\n");
