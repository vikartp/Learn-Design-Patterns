export {};

/**
 * ============================================================
 * 🎯 EVENT-DRIVEN ARCHITECTURE — E-Commerce System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 05-architectural-patterns/03-event-driven/event-driven.ts
 * ============================================================
 */

// ─── Event Bus ─────

type EventHandler = (payload: Record<string, unknown>) => void;

class EventBus {
  private handlers = new Map<string, Set<EventHandler>>();

  on(event: string, handler: EventHandler): void {
    if (!this.handlers.has(event)) this.handlers.set(event, new Set());
    this.handlers.get(event)!.add(handler);
  }

  emit(event: string, payload: Record<string, unknown>): void {
    console.log(`\n  📡 Event: "${event}"`);
    const handlers = this.handlers.get(event);
    if (handlers) {
      handlers.forEach((h) => h(payload));
    }
  }
}

// ─── Services (loosely coupled via events) ─────

class OrderService {
  constructor(private bus: EventBus) {}

  placeOrder(orderId: string, items: string[], total: number): void {
    console.log(`\n  🛒 OrderService: Placing order ${orderId}`);
    // Business logic...
    this.bus.emit("order:placed", { orderId, items, total });
  }
}

class PaymentService {
  constructor(bus: EventBus) {
    bus.on("order:placed", (payload) => {
      console.log(`  💳 PaymentService: Charging $${payload.total} for ${payload.orderId}`);
      bus.emit("payment:completed", { orderId: payload.orderId, amount: payload.total });
    });
  }
}

class InventoryService {
  constructor(bus: EventBus) {
    bus.on("order:placed", (payload) => {
      const items = payload.items as string[];
      console.log(`  📦 InventoryService: Reserving ${items.length} items for ${payload.orderId}`);
    });
  }
}

class NotificationService {
  constructor(bus: EventBus) {
    bus.on("order:placed", (payload) => {
      console.log(`  📧 NotificationService: Sending confirmation for ${payload.orderId}`);
    });

    bus.on("payment:completed", (payload) => {
      console.log(`  📧 NotificationService: Payment of $${payload.amount} received for ${payload.orderId}`);
    });
  }
}

class AnalyticsService {
  constructor(bus: EventBus) {
    bus.on("order:placed", (payload) => {
      console.log(`  📊 AnalyticsService: Tracking order ${payload.orderId} — $${payload.total}`);
    });
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 EVENT-DRIVEN ARCHITECTURE             ║");
console.log("╚══════════════════════════════════════════════╝");

const bus = new EventBus();

// Wire up services — they only know about the event bus, not each other!
const _paymentService = new PaymentService(bus);
const _inventoryService = new InventoryService(bus);
const _notificationService = new NotificationService(bus);
const _analyticsService = new AnalyticsService(bus);
const orderService = new OrderService(bus);

// One action triggers a cascade of events across all services
orderService.placeOrder("ORD-001", ["Laptop", "Mouse"], 1029.98);

console.log("\n─────────────────────────────────────────────");
console.log("💡 One event triggers 5 independent services!");
console.log("   Services don't know about each other.\n");
