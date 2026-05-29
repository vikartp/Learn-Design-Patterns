export {};

/**
 * ============================================================
 * 🎯 PROXY PATTERN — Multiple Proxy Types
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/07-proxy/proxy.ts
 * ============================================================
 */

// Subject interface
interface DataService {
  fetchData(query: string): string;
}

// Real Subject — expensive, sensitive
class RealDataService implements DataService {
  fetchData(query: string): string {
    // Simulate expensive operation
    return `📊 Data result for "${query}": [row1, row2, row3]`;
  }
}

// ─── 1. PROTECTION PROXY (Access Control) ─────

class AuthProxy implements DataService {
  constructor(
    private service: DataService,
    private userRole: string
  ) {}

  fetchData(query: string): string {
    if (this.userRole !== "admin" && this.userRole !== "analyst") {
      return `🚫 Access denied for role "${this.userRole}"`;
    }
    console.log(`  🔐 Auth check passed (role: ${this.userRole})`);
    return this.service.fetchData(query);
  }
}

// ─── 2. CACHING PROXY ─────

class CachingProxy implements DataService {
  private cache = new Map<string, string>();

  constructor(private service: DataService) {}

  fetchData(query: string): string {
    if (this.cache.has(query)) {
      console.log(`  ⚡ Cache HIT for "${query}"`);
      return this.cache.get(query)!;
    }
    console.log(`  🔄 Cache MISS for "${query}" — fetching...`);
    const result = this.service.fetchData(query);
    this.cache.set(query, result);
    return result;
  }
}

// ─── 3. LOGGING PROXY ─────

class LoggingProxy implements DataService {
  constructor(private service: DataService) {}

  fetchData(query: string): string {
    const start = Date.now();
    console.log(`  📝 [LOG] fetchData("${query}") called at ${new Date().toISOString()}`);
    const result = this.service.fetchData(query);
    console.log(`  📝 [LOG] Completed in ${Date.now() - start}ms`);
    return result;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 PROXY PATTERN                        ║");
console.log("╚══════════════════════════════════════════════╝\n");

const realService = new RealDataService();

// 1. Protection Proxy
console.log("1️⃣  Protection Proxy (Access Control):");
console.log("─────────────────────────────────────────────");
const adminAccess = new AuthProxy(realService, "admin");
console.log(`  ${adminAccess.fetchData("SELECT * FROM users")}`);
const guestAccess = new AuthProxy(realService, "guest");
console.log(`  ${guestAccess.fetchData("SELECT * FROM users")}`);

// 2. Caching Proxy
console.log("\n2️⃣  Caching Proxy:");
console.log("─────────────────────────────────────────────");
const cachedService = new CachingProxy(realService);
console.log(`  ${cachedService.fetchData("popular-query")}`);
console.log(`  ${cachedService.fetchData("popular-query")}`);  // Cache hit!
console.log(`  ${cachedService.fetchData("new-query")}`);

// 3. Logging Proxy
console.log("\n3️⃣  Logging Proxy:");
console.log("─────────────────────────────────────────────");
const loggedService = new LoggingProxy(realService);
console.log(`  ${loggedService.fetchData("analytics-query")}`);

// 4. Stacking proxies!
console.log("\n4️⃣  Stacked Proxies (Auth → Cache → Log → Real):");
console.log("─────────────────────────────────────────────");
const stacked = new AuthProxy(new CachingProxy(new LoggingProxy(realService)), "admin");
console.log(`  ${stacked.fetchData("stacked-query")}`);
console.log();
