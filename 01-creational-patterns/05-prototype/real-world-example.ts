export {};

/**
 * ============================================================
 * 🎯 PROTOTYPE — Real-World: Document Template System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/05-prototype/real-world-example.ts
 * ============================================================
 */

interface DocumentPrototype {
  clone(): DocumentPrototype;
}

class DocumentTemplate implements DocumentPrototype {
  constructor(
    public title: string,
    public content: string,
    public metadata: {
      author: string;
      createdAt: Date;
      tags: string[];
      formatting: { font: string; fontSize: number; margins: number };
    }
  ) {}

  clone(): DocumentTemplate {
    return new DocumentTemplate(this.title, this.content, {
      author: this.metadata.author,
      createdAt: new Date(),
      tags: [...this.metadata.tags],
      formatting: { ...this.metadata.formatting },
    });
  }

  display(): void {
    console.log(`  📄 "${this.title}"`);
    console.log(`     Author: ${this.metadata.author}`);
    console.log(`     Tags: ${this.metadata.tags.join(", ")}`);
    console.log(`     Font: ${this.metadata.formatting.font} ${this.metadata.formatting.fontSize}pt`);
    console.log(`     Content: "${this.content.substring(0, 50)}..."`);
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  🎯 PROTOTYPE — Document Templates           ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Create a template
const reportTemplate = new DocumentTemplate(
  "Monthly Report Template",
  "This report covers the key metrics and achievements for the month of [MONTH]...",
  {
    author: "System",
    createdAt: new Date(),
    tags: ["report", "monthly", "template"],
    formatting: { font: "Arial", fontSize: 12, margins: 25 },
  }
);

console.log("📋 Original Template:");
reportTemplate.display();

// Clone and customize for different months
console.log("\n📋 January Report (cloned):");
const janReport = reportTemplate.clone();
janReport.title = "January 2025 Report";
janReport.metadata.author = "Alice";
janReport.metadata.tags.push("Q1");
janReport.display();

console.log("\n📋 February Report (cloned):");
const febReport = reportTemplate.clone();
febReport.title = "February 2025 Report";
febReport.metadata.author = "Bob";
febReport.metadata.formatting.fontSize = 14;
febReport.display();

console.log("\n✅ Original template unchanged:");
reportTemplate.display();
console.log();
