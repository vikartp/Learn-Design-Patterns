export {};

/**
 * ============================================================
 * 🎯 BUILDER PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Construct complex objects step by step. The same
 *         process can create different representations.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/04-builder/builder.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Product — The complex object being built
// ─────────────────────────────────────────────

class QueryResult {
  parts: string[] = [];

  toString(): string {
    return this.parts.join(" ");
  }
}

// ─────────────────────────────────────────────
// 📦 Builder Interface
// ─────────────────────────────────────────────

interface SQLBuilder {
  reset(): void;
  setSelect(fields: string[]): SQLBuilder;
  setFrom(table: string): SQLBuilder;
  setWhere(condition: string): SQLBuilder;
  setOrderBy(field: string, direction?: "ASC" | "DESC"): SQLBuilder;
  setLimit(limit: number): SQLBuilder;
}

// ─────────────────────────────────────────────
// 📦 Concrete Builder — MySQL Query Builder
// ─────────────────────────────────────────────

class MySQLQueryBuilder implements SQLBuilder {
  private query!: QueryResult;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.query = new QueryResult();
  }

  setSelect(fields: string[]): this {
    this.query.parts.push(`SELECT ${fields.join(", ")}`);
    return this; // Fluent interface — enables method chaining!
  }

  setFrom(table: string): this {
    this.query.parts.push(`FROM ${table}`);
    return this;
  }

  setWhere(condition: string): this {
    this.query.parts.push(`WHERE ${condition}`);
    return this;
  }

  setOrderBy(field: string, direction: "ASC" | "DESC" = "ASC"): this {
    this.query.parts.push(`ORDER BY ${field} ${direction}`);
    return this;
  }

  setLimit(limit: number): this {
    this.query.parts.push(`LIMIT ${limit}`);
    return this;
  }

  getResult(): string {
    const result = this.query.toString() + ";";
    this.reset(); // Reset for next build
    return result;
  }
}

// ─────────────────────────────────────────────
// 📦 Director — Knows HOW to build common queries
// ─────────────────────────────────────────────

class QueryDirector {
  constructor(private builder: MySQLQueryBuilder) {}

  buildSimpleSelect(table: string): string {
    return this.builder
      .setSelect(["*"])
      .setFrom(table)
      .getResult();
  }

  buildPaginatedQuery(table: string, page: number, perPage: number): string {
    return this.builder
      .setSelect(["*"])
      .setFrom(table)
      .setOrderBy("created_at", "DESC")
      .setLimit(perPage)
      .getResult();
  }

  buildFilteredQuery(table: string, condition: string): string {
    return this.builder
      .setSelect(["id", "name", "email"])
      .setFrom(table)
      .setWhere(condition)
      .setOrderBy("name")
      .getResult();
  }
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 BUILDER PATTERN                      ║");
console.log("╚══════════════════════════════════════════════╝\n");

const builder = new MySQLQueryBuilder();
const director = new QueryDirector(builder);

// Using the Director for common queries
console.log("1️⃣  Director-built queries:");
console.log("─────────────────────────────────────────────");
console.log(`  ${director.buildSimpleSelect("users")}`);
console.log(`  ${director.buildPaginatedQuery("posts", 1, 10)}`);
console.log(`  ${director.buildFilteredQuery("users", "age > 18")}`);

// Using the Builder directly for custom queries
console.log("\n2️⃣  Custom builder query (method chaining):");
console.log("─────────────────────────────────────────────");
const customQuery = builder
  .setSelect(["u.name", "COUNT(o.id) as order_count"])
  .setFrom("users u JOIN orders o ON u.id = o.user_id")
  .setWhere("o.status = 'completed'")
  .setOrderBy("order_count", "DESC")
  .setLimit(5)
  .getResult();

console.log(`  ${customQuery}`);

console.log("\n💡 KEY POINTS:");
console.log("  • Builder constructs step by step (fluent interface)");
console.log("  • Director encapsulates common construction sequences");
console.log("  • Client can use builder directly or through director");
console.log("  • Method chaining makes code readable\n");
