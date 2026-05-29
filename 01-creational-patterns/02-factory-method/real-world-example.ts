export {};

/**
 * ============================================================
 * 🎯 FACTORY METHOD — Real-World: Payment Processor Factory
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/02-factory-method/real-world-example.ts
 * ============================================================
 */

// Payment processor interface
interface PaymentProcessor {
  name: string;
  processPayment(amount: number): string;
  refund(transactionId: string): string;
}

// Concrete processors
class StripeProcessor implements PaymentProcessor {
  name = "Stripe";
  processPayment(amount: number): string {
    return `💳 Stripe: Charged $${amount.toFixed(2)} (txn: stripe_${Date.now()})`;
  }
  refund(transactionId: string): string {
    return `↩️  Stripe: Refunded ${transactionId}`;
  }
}

class PayPalProcessor implements PaymentProcessor {
  name = "PayPal";
  processPayment(amount: number): string {
    return `🅿️  PayPal: Charged $${amount.toFixed(2)} (txn: pp_${Date.now()})`;
  }
  refund(transactionId: string): string {
    return `↩️  PayPal: Refunded ${transactionId}`;
  }
}

class CryptoProcessor implements PaymentProcessor {
  name = "Crypto";
  processPayment(amount: number): string {
    return `₿  Crypto: Charged $${amount.toFixed(2)} (txn: btc_${Date.now()})`;
  }
  refund(transactionId: string): string {
    return `↩️  Crypto: Refunded ${transactionId}`;
  }
}

// Abstract checkout — uses Factory Method
abstract class Checkout {
  abstract createProcessor(): PaymentProcessor;

  processOrder(amount: number): void {
    const processor = this.createProcessor();
    console.log(`  📦 Processing order with ${processor.name}...`);
    console.log(`  ${processor.processPayment(amount)}`);
  }
}

// Concrete checkouts
class StripeCheckout extends Checkout {
  createProcessor(): PaymentProcessor { return new StripeProcessor(); }
}

class PayPalCheckout extends Checkout {
  createProcessor(): PaymentProcessor { return new PayPalProcessor(); }
}

class CryptoCheckout extends Checkout {
  createProcessor(): PaymentProcessor { return new CryptoProcessor(); }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  🎯 FACTORY METHOD — Payment Processors      ║");
console.log("╚══════════════════════════════════════════════╝\n");

const checkouts: Checkout[] = [
  new StripeCheckout(),
  new PayPalCheckout(),
  new CryptoCheckout(),
];

for (const checkout of checkouts) {
  checkout.processOrder(99.99);
  console.log();
}
