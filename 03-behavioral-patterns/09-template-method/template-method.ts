export {};

/**
 * ============================================================
 * 🎯 TEMPLATE METHOD — Data Processing Pipeline
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/09-template-method/template-method.ts
 * ============================================================
 */

// Abstract class with template method
abstract class DataProcessor {
  // TEMPLATE METHOD — defines the algorithm skeleton
  process(source: string): void {
    console.log(`  📂 Source: ${source}`);
    const rawData = this.readData(source);
    const parsed = this.parseData(rawData);
    const processed = this.processData(parsed);
    this.saveResult(processed);
    this.hook(); // Optional hook for subclasses
    console.log(`  ✅ Done!\n`);
  }

  // Steps to be implemented by subclasses
  protected abstract readData(source: string): string;
  protected abstract parseData(data: string): Record<string, unknown>[];
  protected abstract processData(data: Record<string, unknown>[]): string;

  // Default implementation (can be overridden)
  protected saveResult(result: string): void {
    console.log(`  💾 Saving: ${result}`);
  }

  // Hook — optional, subclass can override
  protected hook(): void {}
}

// CSV Processor
class CSVProcessor extends DataProcessor {
  protected readData(source: string): string {
    console.log(`  📄 Reading CSV from ${source}`);
    return "name,age\nAlice,30\nBob,25";
  }

  protected parseData(data: string): Record<string, unknown>[] {
    const lines = data.split("\n");
    const headers = lines[0].split(",");
    const result = lines.slice(1).map((line) => {
      const values = line.split(",");
      const obj: Record<string, unknown> = {};
      headers.forEach((h, i) => (obj[h] = values[i]));
      return obj;
    });
    console.log(`  🔍 Parsed ${result.length} CSV records`);
    return result;
  }

  protected processData(data: Record<string, unknown>[]): string {
    const summary = `${data.length} users processed`;
    console.log(`  ⚙️  ${summary}`);
    return summary;
  }
}

// JSON Processor
class JSONProcessor extends DataProcessor {
  protected readData(source: string): string {
    console.log(`  📄 Reading JSON from ${source}`);
    return '[{"product":"Laptop","price":999},{"product":"Phone","price":599}]';
  }

  protected parseData(data: string): Record<string, unknown>[] {
    const result = JSON.parse(data);
    console.log(`  🔍 Parsed ${result.length} JSON objects`);
    return result;
  }

  protected processData(data: Record<string, unknown>[]): string {
    const total = data.reduce((sum, item) => sum + (item.price as number), 0);
    const summary = `Total value: $${total}`;
    console.log(`  ⚙️  ${summary}`);
    return summary;
  }

  // Override hook
  protected hook(): void {
    console.log(`  📊 JSON processing analytics recorded`);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 TEMPLATE METHOD PATTERN              ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("1️⃣  CSV Processing Pipeline:");
console.log("─────────────────────────────────────────────");
new CSVProcessor().process("users.csv");

console.log("2️⃣  JSON Processing Pipeline:");
console.log("─────────────────────────────────────────────");
new JSONProcessor().process("products.json");

console.log("💡 Same algorithm structure (read → parse → process → save).");
console.log("   Each subclass fills in the specific steps.\n");
