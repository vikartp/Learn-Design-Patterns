export {};

/**
 * ============================================================
 * ⚠️  CALLBACK HELL — And How to Fix It
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 06-anti-patterns/03-callback-hell/callback-hell.ts
 * ============================================================
 */

// Simulated async operations
function simulateAsync<T>(value: T, ms: number = 100): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

// ─── ❌ CALLBACK HELL (Pyramid of Doom) ─────

function callbackHellExample(): void {
  console.log("  ❌ Callback Hell (don't do this!):\n");
  console.log(`
    getUser(userId, (err, user) => {
      if (err) { handleError(err); return; }
      getOrders(user.id, (err, orders) => {
        if (err) { handleError(err); return; }
        getOrderDetails(orders[0].id, (err, details) => {
          if (err) { handleError(err); return; }
          getShippingInfo(details.shippingId, (err, shipping) => {
            if (err) { handleError(err); return; }
            updateUI(user, orders, details, shipping);
            // 😱 We're 4 levels deep!
          });
        });
      });
    });
  `);
}

// ─── ✅ FIX 1: Promises ─────

async function promiseExample(): Promise<void> {
  console.log("  ✅ Fix 1 — Promise chain:");

  const user = await simulateAsync({ id: "usr-1", name: "Alice" });
  console.log(`  👤 Got user: ${user.name}`);

  const orders = await simulateAsync([{ id: "ord-1", total: 99.99 }]);
  console.log(`  📦 Got ${orders.length} order(s)`);

  const details = await simulateAsync({ orderId: "ord-1", items: ["Laptop"] });
  console.log(`  📋 Got details: ${details.items.join(", ")}`);

  const shipping = await simulateAsync({ status: "shipped", eta: "2 days" });
  console.log(`  🚚 Shipping: ${shipping.status}, ETA: ${shipping.eta}`);
}

// ─── ✅ FIX 2: Async/Await with Error Handling ─────

async function asyncAwaitExample(): Promise<void> {
  console.log("\n  ✅ Fix 2 — Async/Await with error handling:");

  try {
    const [user, orders] = await Promise.all([
      simulateAsync({ id: "usr-1", name: "Bob" }),
      simulateAsync([{ id: "ord-1" }, { id: "ord-2" }]),
    ]);

    console.log(`  👤 User: ${user.name}`);
    console.log(`  📦 Orders: ${orders.length} (loaded in parallel!)`);

    // Sequential when needed
    const details = await simulateAsync({ items: ["Phone", "Case"] });
    console.log(`  📋 Items: ${details.items.join(", ")}`);
  } catch (error) {
    console.log(`  ❌ Error: ${error}`);
  }
}

// ─── ✅ FIX 3: Composable Functions ─────

async function composableExample(): Promise<void> {
  console.log("\n  ✅ Fix 3 — Composable async functions:");

  // Break into small, named functions
  const fetchUser = () => simulateAsync({ name: "Charlie" });
  const fetchOrders = () => simulateAsync([{ id: "ord-1" }]);
  const fetchShipping = () => simulateAsync({ eta: "tomorrow" });

  // Compose cleanly
  const [user, orders, shipping] = await Promise.all([
    fetchUser(),
    fetchOrders(),
    fetchShipping(),
  ]);

  console.log(`  👤 ${user.name} | 📦 ${orders.length} orders | 🚚 ETA: ${shipping.eta}`);
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  ⚠️  CALLBACK HELL — Anti-Pattern & Fixes    ║");
console.log("╚══════════════════════════════════════════════╝\n");

callbackHellExample();

(async () => {
  await promiseExample();
  await asyncAwaitExample();
  await composableExample();

  console.log("\n💡 SOLUTIONS:");
  console.log("  1. Use Promises to flatten the pyramid");
  console.log("  2. Use async/await for sequential readability");
  console.log("  3. Use Promise.all for parallel operations");
  console.log("  4. Break into small composable functions\n");
})();
