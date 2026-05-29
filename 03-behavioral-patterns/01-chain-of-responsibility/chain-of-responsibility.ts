export {};

/**
 * ============================================================
 * 🎯 CHAIN OF RESPONSIBILITY — Support Ticket System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/01-chain-of-responsibility/chain-of-responsibility.ts
 * ============================================================
 */

interface SupportRequest {
  type: "general" | "billing" | "technical" | "critical";
  message: string;
}

abstract class SupportHandler {
  private nextHandler: SupportHandler | null = null;

  setNext(handler: SupportHandler): SupportHandler {
    this.nextHandler = handler;
    return handler; // Enables chaining: a.setNext(b).setNext(c)
  }

  handle(request: SupportRequest): string {
    if (this.nextHandler) {
      return this.nextHandler.handle(request);
    }
    return `❌ No handler found for: ${request.type}`;
  }
}

class GeneralSupport extends SupportHandler {
  handle(request: SupportRequest): string {
    if (request.type === "general") {
      return `📋 General Support: Handled "${request.message}"`;
    }
    return super.handle(request);
  }
}

class BillingSupport extends SupportHandler {
  handle(request: SupportRequest): string {
    if (request.type === "billing") {
      return `💰 Billing Dept: Handled "${request.message}"`;
    }
    return super.handle(request);
  }
}

class TechnicalSupport extends SupportHandler {
  handle(request: SupportRequest): string {
    if (request.type === "technical") {
      return `🔧 Tech Support: Handled "${request.message}"`;
    }
    return super.handle(request);
  }
}

class ManagerEscalation extends SupportHandler {
  handle(request: SupportRequest): string {
    if (request.type === "critical") {
      return `🚨 Manager: URGENT handling of "${request.message}"`;
    }
    return super.handle(request);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 CHAIN OF RESPONSIBILITY              ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Build the chain
const general = new GeneralSupport();
const billing = new BillingSupport();
const tech = new TechnicalSupport();
const manager = new ManagerEscalation();

general.setNext(billing).setNext(tech).setNext(manager);

// Send requests — they flow through the chain
const requests: SupportRequest[] = [
  { type: "general", message: "How do I reset my password?" },
  { type: "billing", message: "I was double-charged" },
  { type: "technical", message: "API returning 500 errors" },
  { type: "critical", message: "Production database is down!" },
];

for (const req of requests) {
  console.log(`  ${general.handle(req)}`);
}

console.log("\n💡 Each request flows through the chain until a handler processes it.\n");
