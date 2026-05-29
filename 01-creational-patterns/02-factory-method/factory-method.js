/**
 * 🎯 FACTORY METHOD PATTERN — JavaScript Version
 * 🏃 RUN: node 01-creational-patterns/02-factory-method/factory-method.js
 */

class Truck {
  deliver(cargo) { return `🚛 Delivering "${cargo}" by road in a truck`; }
}

class Ship {
  deliver(cargo) { return `🚢 Delivering "${cargo}" by sea in a ship`; }
}

class Airplane {
  deliver(cargo) { return `✈️  Delivering "${cargo}" by air in an airplane`; }
}

class RoadLogistics {
  createTransport() { return new Truck(); }
  planDelivery(cargo) { return this.createTransport().deliver(cargo); }
}

class SeaLogistics {
  createTransport() { return new Ship(); }
  planDelivery(cargo) { return this.createTransport().deliver(cargo); }
}

class AirLogistics {
  createTransport() { return new Airplane(); }
  planDelivery(cargo) { return this.createTransport().deliver(cargo); }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FACTORY METHOD (JavaScript)          ║");
console.log("╚══════════════════════════════════════════════╝\n");

const logistics = [
  { handler: new RoadLogistics(), cargo: "Electronics" },
  { handler: new SeaLogistics(), cargo: "Furniture" },
  { handler: new AirLogistics(), cargo: "Medicine" },
];

for (const { handler, cargo } of logistics) {
  console.log(`  ${handler.planDelivery(cargo)}`);
}
console.log();
