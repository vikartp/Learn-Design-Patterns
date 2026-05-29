export {};

/**
 * ============================================================
 * 🎯 SINGLETON — Real-World Example: Database Connection Pool
 * ============================================================
 *
 * A database connection pool is a classic use case for Singleton.
 * You want exactly ONE pool shared across your entire application.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/01-singleton/real-world-example.ts
 * ============================================================
 */

interface ConnectionConfig {
  host: string;
  port: number;
  database: string;
  maxConnections: number;
}

class DatabasePool {
  private static instance: DatabasePool;
  private activeConnections: number = 0;
  private config: ConnectionConfig;

  private constructor(config: ConnectionConfig) {
    this.config = config;
    console.log(`  🗄️  Database pool created for ${config.host}:${config.port}/${config.database}`);
    console.log(`  📊 Max connections: ${config.maxConnections}`);
  }

  static getInstance(config?: ConnectionConfig): DatabasePool {
    if (!DatabasePool.instance) {
      if (!config) throw new Error("Config required for first initialization");
      DatabasePool.instance = new DatabasePool(config);
    }
    return DatabasePool.instance;
  }

  async query(sql: string): Promise<string> {
    if (this.activeConnections >= this.config.maxConnections) {
      throw new Error("Connection pool exhausted!");
    }

    this.activeConnections++;
    console.log(`  🔍 Executing: ${sql} (active: ${this.activeConnections}/${this.config.maxConnections})`);

    // Simulate query execution
    await new Promise((resolve) => setTimeout(resolve, 100));

    this.activeConnections--;
    return `Result of "${sql}"`;
  }

  getStatus(): string {
    return `Active: ${this.activeConnections}/${this.config.maxConnections}`;
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO — Simulating Multiple Services Using the Same Pool
// ─────────────────────────────────────────────

async function main(): Promise<void> {
  console.log("╔══════════════════════════════════════════════╗");
  console.log("║  🎯 SINGLETON — Database Connection Pool     ║");
  console.log("╚══════════════════════════════════════════════╝\n");

  // Service A initializes the pool
  console.log("📦 Service A: Initializing database pool...");
  const poolA = DatabasePool.getInstance({
    host: "localhost",
    port: 5432,
    database: "myapp",
    maxConnections: 5,
  });

  // Service B gets the SAME pool (no config needed)
  console.log("\n📦 Service B: Getting database pool...");
  const poolB = DatabasePool.getInstance();
  console.log(`  Same pool? ${poolA === poolB}`); // true

  // Both services use the same pool
  console.log("\n📦 Running queries from different services...");
  await poolA.query("SELECT * FROM users");
  await poolB.query("INSERT INTO orders VALUES (1, 'item')");
  await poolA.query("UPDATE products SET stock = 10");

  console.log(`\n  📊 Pool status: ${poolA.getStatus()}`);
  console.log("\n✅ Both services shared the same connection pool!\n");
}

main();
