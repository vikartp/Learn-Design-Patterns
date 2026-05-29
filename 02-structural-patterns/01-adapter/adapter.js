/**
 * 🎯 ADAPTER PATTERN — JavaScript Version
 * 🏃 RUN: node 02-structural-patterns/01-adapter/adapter.js
 */

// Old API with different interface
class LegacyPaymentAPI {
  makePayment(amountInCents, currencyCode) {
    return `Legacy API: Charged ${amountInCents} cents (${currencyCode})`;
  }
  reverseTransaction(ref) {
    return `Legacy API: Reversed ${ref}`;
  }
}

// Adapter wraps old API to match new interface
class LegacyPaymentAdapter {
  constructor(legacyApi) { this.legacyApi = legacyApi; }

  charge(amount, currency) {
    return this.legacyApi.makePayment(Math.round(amount * 100), currency);
  }

  refund(transactionId) {
    return this.legacyApi.reverseTransaction(transactionId);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 ADAPTER (JavaScript)                 ║");
console.log("╚══════════════════════════════════════════════╝\n");

function processPayment(gateway, amount) {
  console.log(`  ${gateway.charge(amount, "USD")}`);
  console.log(`  ${gateway.refund("txn-12345")}`);
}

const adapter = new LegacyPaymentAdapter(new LegacyPaymentAPI());
processPayment(adapter, 99.99);
console.log();
