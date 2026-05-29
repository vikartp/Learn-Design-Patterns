export {};

/**
 * ============================================================
 * 🎯 FACTORY METHOD PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Define an interface for creating objects, but let
 *         subclasses decide which class to instantiate.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/02-factory-method/factory-method.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Product Interface
// ─────────────────────────────────────────────

interface Transport {
  deliver(cargo: string): string;
}

// ─────────────────────────────────────────────
// 📦 Concrete Products
// ─────────────────────────────────────────────

class Truck implements Transport {
  deliver(cargo: string): string {
    return `🚛 Delivering "${cargo}" by road in a truck`;
  }
}

class Ship implements Transport {
  deliver(cargo: string): string {
    return `🚢 Delivering "${cargo}" by sea in a ship`;
  }
}

class Airplane implements Transport {
  deliver(cargo: string): string {
    return `✈️  Delivering "${cargo}" by air in an airplane`;
  }
}

// ─────────────────────────────────────────────
// 📦 Creator (Abstract)
// ─────────────────────────────────────────────

abstract class Logistics {
  // The FACTORY METHOD — subclasses override this
  abstract createTransport(): Transport;

  // Business logic that uses the factory method
  planDelivery(cargo: string): string {
    // The creator doesn't know which concrete product it gets!
    const transport = this.createTransport();
    return transport.deliver(cargo);
  }
}

// ─────────────────────────────────────────────
// 📦 Concrete Creators
// ─────────────────────────────────────────────

class RoadLogistics extends Logistics {
  createTransport(): Transport {
    return new Truck();
  }
}

class SeaLogistics extends Logistics {
  createTransport(): Transport {
    return new Ship();
  }
}

class AirLogistics extends Logistics {
  createTransport(): Transport {
    return new Airplane();
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FACTORY METHOD PATTERN               ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Client code works with creators through the abstract type
function clientCode(logistics: Logistics, cargo: string): void {
  console.log(`  ${logistics.planDelivery(cargo)}`);
}

console.log("📦 Planning deliveries with different logistics:\n");

clientCode(new RoadLogistics(), "Electronics");
clientCode(new SeaLogistics(), "Furniture");
clientCode(new AirLogistics(), "Medicine");

console.log("\n💡 KEY POINTS:");
console.log("  • Creator declares the factory method (abstract)");
console.log("  • Concrete creators override it to return specific products");
console.log("  • Client code only depends on the abstract Creator");
console.log("  • Adding new transport = new product class + new creator\n");
