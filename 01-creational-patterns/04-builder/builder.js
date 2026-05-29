/**
 * 🎯 BUILDER PATTERN — JavaScript Version
 * 🏃 RUN: node 01-creational-patterns/04-builder/builder.js
 */

class MySQLQueryBuilder {
  #parts = [];

  reset() { this.#parts = []; return this; }

  setSelect(fields) { this.#parts.push(`SELECT ${fields.join(", ")}`); return this; }
  setFrom(table) { this.#parts.push(`FROM ${table}`); return this; }
  setWhere(condition) { this.#parts.push(`WHERE ${condition}`); return this; }
  setOrderBy(field, dir = "ASC") { this.#parts.push(`ORDER BY ${field} ${dir}`); return this; }
  setLimit(limit) { this.#parts.push(`LIMIT ${limit}`); return this; }

  getResult() {
    const result = this.#parts.join(" ") + ";";
    this.#parts = [];
    return result;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 BUILDER PATTERN (JavaScript)         ║");
console.log("╚══════════════════════════════════════════════╝\n");

const builder = new MySQLQueryBuilder();

console.log("  Method chaining in action:\n");

const q1 = builder.setSelect(["*"]).setFrom("users").getResult();
console.log(`  ${q1}`);

const q2 = builder
  .setSelect(["name", "email"])
  .setFrom("users")
  .setWhere("age > 18")
  .setOrderBy("name")
  .setLimit(10)
  .getResult();
console.log(`  ${q2}\n`);
