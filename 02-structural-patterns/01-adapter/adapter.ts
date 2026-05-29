export {};

/**
 * ============================================================
 * 🎯 ADAPTER PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Convert one interface into another that clients expect.
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/01-adapter/adapter.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Target — The interface our app expects
// ─────────────────────────────────────────────

interface PaymentGateway {
  charge(amount: number, currency: string): string;
  refund(transactionId: string): string;
}

// ─────────────────────────────────────────────
// 📦 Adaptee — Third-party API with incompatible interface
// ─────────────────────────────────────────────

class LegacyPaymentAPI {
  makePayment(amountInCents: number, currencyCode: string, merchantId: string): string {
    return `Legacy API: Charged ${amountInCents} cents (${currencyCode}) via merchant ${merchantId}`;
  }

  reverseTransaction(legacyTxnRef: string, reason: string): string {
    return `Legacy API: Reversed ${legacyTxnRef} (reason: ${reason})`;
  }
}

class ExternalCryptoAPI {
  processBlockchainPayment(amountWei: bigint, walletAddress: string): string {
    return `Crypto API: Sent ${amountWei} wei to ${walletAddress}`;
  }

  revertBlockchainPayment(blockHash: string): string {
    return `Crypto API: Reverted block ${blockHash}`;
  }
}

// ─────────────────────────────────────────────
// 📦 Adapters — Make third-party APIs compatible
// ─────────────────────────────────────────────

class LegacyPaymentAdapter implements PaymentGateway {
  private legacyApi: LegacyPaymentAPI;
  private merchantId: string;

  constructor(legacyApi: LegacyPaymentAPI, merchantId: string) {
    this.legacyApi = legacyApi;
    this.merchantId = merchantId;
  }

  charge(amount: number, currency: string): string {
    // Convert dollars to cents for the legacy API
    const amountInCents = Math.round(amount * 100);
    return this.legacyApi.makePayment(amountInCents, currency, this.merchantId);
  }

  refund(transactionId: string): string {
    return this.legacyApi.reverseTransaction(transactionId, "Customer request");
  }
}

class CryptoPaymentAdapter implements PaymentGateway {
  private cryptoApi: ExternalCryptoAPI;
  private walletAddress: string;

  constructor(cryptoApi: ExternalCryptoAPI, walletAddress: string) {
    this.cryptoApi = cryptoApi;
    this.walletAddress = walletAddress;
  }

  charge(amount: number, _currency: string): string {
    // Convert dollars to wei (simplified)
    const amountWei = BigInt(Math.round(amount * 1e18));
    return this.cryptoApi.processBlockchainPayment(amountWei, this.walletAddress);
  }

  refund(transactionId: string): string {
    return this.cryptoApi.revertBlockchainPayment(transactionId);
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 ADAPTER PATTERN                      ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Client code works with PaymentGateway interface — doesn't know about adapters!
function processPayment(gateway: PaymentGateway, amount: number): void {
  console.log(`  ${gateway.charge(amount, "USD")}`);
  console.log(`  ${gateway.refund("txn-12345")}`);
}

console.log("1️⃣  Legacy Payment System (via Adapter):");
console.log("─────────────────────────────────────────────");
const legacyAdapter = new LegacyPaymentAdapter(new LegacyPaymentAPI(), "MERCH-001");
processPayment(legacyAdapter, 99.99);

console.log("\n2️⃣  Crypto Payment System (via Adapter):");
console.log("─────────────────────────────────────────────");
const cryptoAdapter = new CryptoPaymentAdapter(new ExternalCryptoAPI(), "0xABC123");
processPayment(cryptoAdapter, 49.99);

console.log("\n💡 KEY POINTS:");
console.log("  • Adapter wraps an incompatible object");
console.log("  • Client code only depends on the target interface");
console.log("  • Adding new payment systems = just a new adapter\n");
