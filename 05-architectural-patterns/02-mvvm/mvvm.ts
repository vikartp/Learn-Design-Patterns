export {};

/**
 * ============================================================
 * 🎯 MVVM PATTERN — Reactive Data Binding
 * ============================================================
 *
 * MVVM adds a ViewModel layer that acts as a data transformer
 * between Model and View. The View binds to the ViewModel's
 * reactive properties and updates automatically.
 *
 * 🏃 RUN: npx ts-node 05-architectural-patterns/02-mvvm/mvvm.ts
 * ============================================================
 */

// ─── Observable (reactive primitive) ─────

class Observable<T> {
  private value: T;
  private subscribers: Array<(value: T) => void> = [];

  constructor(initialValue: T) {
    this.value = initialValue;
  }

  get(): T {
    return this.value;
  }

  set(newValue: T): void {
    if (this.value !== newValue) {
      this.value = newValue;
      this.subscribers.forEach((fn) => fn(newValue));
    }
  }

  subscribe(fn: (value: T) => void): () => void {
    this.subscribers.push(fn);
    fn(this.value); // Emit current value immediately
    return () => {
      this.subscribers = this.subscribers.filter((s) => s !== fn);
    };
  }
}

// ─── MODEL ─────

interface Product {
  name: string;
  price: number;
  quantity: number;
}

// ─── VIEW MODEL — Reactive bridge ─────

class ShoppingCartViewModel {
  // Observable properties that the View binds to
  items = new Observable<Product[]>([]);
  totalPrice = new Observable<number>(0);
  itemCount = new Observable<number>(0);
  isEmpty = new Observable<boolean>(true);

  addItem(name: string, price: number, quantity: number = 1): void {
    const current = this.items.get();
    const existing = current.find((i) => i.name === name);

    if (existing) {
      existing.quantity += quantity;
      this.items.set([...current]);
    } else {
      this.items.set([...current, { name, price, quantity }]);
    }

    this.recalculate();
  }

  removeItem(name: string): void {
    const current = this.items.get().filter((i) => i.name !== name);
    this.items.set(current);
    this.recalculate();
  }

  private recalculate(): void {
    const items = this.items.get();
    const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const count = items.reduce((sum, i) => sum + i.quantity, 0);

    this.totalPrice.set(total);
    this.itemCount.set(count);
    this.isEmpty.set(items.length === 0);
  }
}

// ─── VIEW — Binds to ViewModel ─────

class CartView {
  constructor(private vm: ShoppingCartViewModel) {
    // BIND to ViewModel observables — auto-update!
    this.vm.items.subscribe((items) => {
      console.log("  🛒 Cart updated:");
      if (items.length === 0) {
        console.log("     (empty)");
      } else {
        items.forEach((i) =>
          console.log(`     • ${i.name} × ${i.quantity} = $${(i.price * i.quantity).toFixed(2)}`)
        );
      }
    });

    this.vm.totalPrice.subscribe((total) => {
      console.log(`  💰 Total: $${total.toFixed(2)}`);
    });

    this.vm.itemCount.subscribe((count) => {
      console.log(`  📦 Items: ${count}`);
    });
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MVVM PATTERN — Shopping Cart          ║");
console.log("╚══════════════════════════════════════════════╝\n");

const viewModel = new ShoppingCartViewModel();
const _cartView = new CartView(viewModel);

console.log("\n─── Adding items ───");
viewModel.addItem("Laptop", 999.99);
console.log("\n─── Adding more ───");
viewModel.addItem("Mouse", 29.99, 2);
console.log("\n─── Remove mouse ───");
viewModel.removeItem("Mouse");

console.log("\n💡 View updates AUTOMATICALLY when ViewModel changes.");
console.log("   No manual DOM updates — just reactive data binding.\n");
