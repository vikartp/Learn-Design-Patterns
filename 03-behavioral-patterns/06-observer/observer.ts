export {};

/**
 * ============================================================
 * 🎯 OBSERVER PATTERN — Event System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/06-observer/observer.ts
 * ============================================================
 */

// Observer interface
interface Observer<T> {
  update(event: string, data: T): void;
}

// Subject (Observable) — generic, reusable
class EventEmitter<T> {
  private listeners = new Map<string, Set<Observer<T>>>();

  subscribe(event: string, observer: Observer<T>): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(observer);

    // Return unsubscribe function (like React useEffect cleanup)
    return () => this.listeners.get(event)?.delete(observer);
  }

  notify(event: string, data: T): void {
    const observers = this.listeners.get(event);
    if (observers) {
      for (const observer of observers) {
        observer.update(event, data);
      }
    }
  }
}

// Concrete Observers
interface StockPrice { symbol: string; price: number; change: number }

class PriceDisplay implements Observer<StockPrice> {
  constructor(private name: string) {}
  update(_event: string, data: StockPrice): void {
    const arrow = data.change >= 0 ? "📈" : "📉";
    console.log(`  ${arrow} [${this.name}] ${data.symbol}: $${data.price.toFixed(2)} (${data.change >= 0 ? "+" : ""}${data.change.toFixed(2)}%)`);
  }
}

class PriceAlert implements Observer<StockPrice> {
  constructor(private threshold: number) {}
  update(_event: string, data: StockPrice): void {
    if (Math.abs(data.change) > this.threshold) {
      console.log(`  🚨 ALERT! ${data.symbol} moved ${data.change.toFixed(2)}% (threshold: ${this.threshold}%)`);
    }
  }
}

class TradeLogger implements Observer<StockPrice> {
  private log: string[] = [];
  update(_event: string, data: StockPrice): void {
    const entry = `${data.symbol}=$${data.price.toFixed(2)}`;
    this.log.push(entry);
    console.log(`  📝 [Logger] Recorded: ${entry} (total: ${this.log.length})`);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 OBSERVER PATTERN                     ║");
console.log("╚══════════════════════════════════════════════╝\n");

const stockMarket = new EventEmitter<StockPrice>();

const mobileApp = new PriceDisplay("Mobile App");
const webDashboard = new PriceDisplay("Dashboard");
const alertSystem = new PriceAlert(3);
const logger = new TradeLogger();

// Subscribe
stockMarket.subscribe("price-update", mobileApp);
stockMarket.subscribe("price-update", webDashboard);
stockMarket.subscribe("price-update", alertSystem);
const unsubLogger = stockMarket.subscribe("price-update", logger);

console.log("📊 Stock price updates:\n");

stockMarket.notify("price-update", { symbol: "AAPL", price: 178.50, change: 1.2 });
console.log();
stockMarket.notify("price-update", { symbol: "TSLA", price: 245.00, change: -5.3 });
console.log();

// Unsubscribe logger
console.log("  ─── Logger unsubscribed ───\n");
unsubLogger();

stockMarket.notify("price-update", { symbol: "GOOGL", price: 142.80, change: 0.5 });
console.log();

console.log("💡 Observers are notified automatically when the subject changes.");
console.log("   Unsubscribe returns a cleanup function (like React!).\n");
