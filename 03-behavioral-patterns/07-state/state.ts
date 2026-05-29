export {};

/**
 * ============================================================
 * 🎯 STATE PATTERN — Vending Machine
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/07-state/state.ts
 * ============================================================
 */

// State interface
interface VendingState {
  insertCoin(): void;
  selectProduct(): void;
  dispense(): void;
}

// Context
class VendingMachine {
  private state: VendingState;

  public idleState: VendingState;
  public hasCoinState: VendingState;
  public dispensingState: VendingState;
  public soldOutState: VendingState;

  constructor(public stock: number) {
    this.idleState = new IdleState(this);
    this.hasCoinState = new HasCoinState(this);
    this.dispensingState = new DispensingState(this);
    this.soldOutState = new SoldOutState(this);

    this.state = stock > 0 ? this.idleState : this.soldOutState;
  }

  setState(state: VendingState): void { this.state = state; }
  insertCoin(): void { this.state.insertCoin(); }
  selectProduct(): void { this.state.selectProduct(); }
  dispense(): void { this.state.dispense(); }
}

// Concrete States
class IdleState implements VendingState {
  constructor(private machine: VendingMachine) {}
  insertCoin(): void {
    console.log("  🪙 Coin inserted!");
    this.machine.setState(this.machine.hasCoinState);
  }
  selectProduct(): void { console.log("  ⚠️  Insert a coin first!"); }
  dispense(): void { console.log("  ⚠️  Insert a coin and select a product!"); }
}

class HasCoinState implements VendingState {
  constructor(private machine: VendingMachine) {}
  insertCoin(): void { console.log("  ⚠️  Coin already inserted!"); }
  selectProduct(): void {
    console.log("  ✅ Product selected!");
    this.machine.setState(this.machine.dispensingState);
    this.machine.dispense();
  }
  dispense(): void { console.log("  ⚠️  Select a product first!"); }
}

class DispensingState implements VendingState {
  constructor(private machine: VendingMachine) {}
  insertCoin(): void { console.log("  ⚠️  Please wait, dispensing..."); }
  selectProduct(): void { console.log("  ⚠️  Please wait, dispensing..."); }
  dispense(): void {
    this.machine.stock--;
    console.log(`  🎁 Product dispensed! (stock: ${this.machine.stock})`);
    this.machine.setState(
      this.machine.stock > 0 ? this.machine.idleState : this.machine.soldOutState
    );
  }
}

class SoldOutState implements VendingState {
  constructor(private _machine: VendingMachine) {}
  insertCoin(): void { console.log("  🚫 SOLD OUT — returning coin"); }
  selectProduct(): void { console.log("  🚫 SOLD OUT"); }
  dispense(): void { console.log("  🚫 SOLD OUT"); }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 STATE PATTERN — Vending Machine       ║");
console.log("╚══════════════════════════════════════════════╝\n");

const machine = new VendingMachine(2); // 2 items in stock

console.log("  --- Purchase 1 ---");
machine.selectProduct();  // ⚠️ No coin!
machine.insertCoin();     // 🪙
machine.insertCoin();     // ⚠️ Already inserted
machine.selectProduct();  // ✅ → dispense

console.log("\n  --- Purchase 2 ---");
machine.insertCoin();
machine.selectProduct();

console.log("\n  --- Purchase 3 (sold out) ---");
machine.insertCoin();     // 🚫
console.log();
