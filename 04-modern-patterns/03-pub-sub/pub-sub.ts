export {};

/**
 * ============================================================
 * 🎯 PUB/SUB PATTERN — Type-Safe Event Bus
 * ============================================================
 *
 * Pub/Sub differs from Observer:
 *   - Observer: Subject knows about its observers
 *   - Pub/Sub: Publishers and subscribers are fully decoupled
 *              via a central event bus (broker)
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/03-pub-sub/pub-sub.ts
 * ============================================================
 */

// Type-safe event definitions
interface EventMap {
  "user:login": { userId: string; timestamp: Date };
  "user:logout": { userId: string };
  "order:created": { orderId: string; total: number; items: number };
  "order:shipped": { orderId: string; trackingCode: string };
  "notification:send": { to: string; message: string };
}

// Generic, type-safe event bus
class EventBus {
  private subscribers = new Map<string, Set<Function>>();

  subscribe<K extends keyof EventMap>(
    event: K,
    handler: (data: EventMap[K]) => void
  ): () => void {
    if (!this.subscribers.has(event)) {
      this.subscribers.set(event, new Set());
    }
    this.subscribers.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      this.subscribers.get(event)?.delete(handler);
    };
  }

  publish<K extends keyof EventMap>(event: K, data: EventMap[K]): void {
    const handlers = this.subscribers.get(event);
    if (handlers) {
      for (const handler of handlers) {
        handler(data);
      }
    }
  }

  // Subscribe once — auto-unsubscribe after first event
  once<K extends keyof EventMap>(
    event: K,
    handler: (data: EventMap[K]) => void
  ): void {
    const unsub = this.subscribe(event, (data) => {
      handler(data);
      unsub();
    });
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 PUB/SUB PATTERN — Event Bus          ║");
console.log("╚══════════════════════════════════════════════╝\n");

const bus = new EventBus();

// Subscriber 1: Analytics service
bus.subscribe("user:login", (data) => {
  console.log(`  📊 [Analytics] User ${data.userId} logged in at ${data.timestamp.toISOString()}`);
});

// Subscriber 2: Notification service
bus.subscribe("order:created", (data) => {
  console.log(`  📧 [Notifications] New order ${data.orderId} — ${data.items} items, $${data.total}`);
});

// Subscriber 3: Inventory service
bus.subscribe("order:created", (data) => {
  console.log(`  📦 [Inventory] Reserving ${data.items} items for order ${data.orderId}`);
});

// Subscriber 4: One-time welcome message
bus.once("user:login", (data) => {
  console.log(`  🎉 [Welcome] First-time welcome for ${data.userId}!`);
});

// Publishers don't know about subscribers!
console.log("📤 Publishing events:\n");

bus.publish("user:login", { userId: "alice-123", timestamp: new Date() });
console.log();

bus.publish("user:login", { userId: "bob-456", timestamp: new Date() });
console.log("  ☝️  Notice: Welcome handler didn't fire again (once)\n");

bus.publish("order:created", { orderId: "ORD-001", total: 149.99, items: 3 });
console.log();

console.log("💡 Publishers and subscribers are completely decoupled.");
console.log("   The event bus is the only intermediary.\n");
