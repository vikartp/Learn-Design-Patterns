/**
 * 🎯 COMPOSITE — JavaScript Version
 * 🏃 RUN: node 02-structural-patterns/03-composite/composite.js
 */

class File {
  constructor(name, size) { this.name = name; this.size = size; }
  getName() { return this.name; }
  getSize() { return this.size; }
  display(indent = "") { console.log(`${indent}📄 ${this.name} (${this.size} KB)`); }
}

class Folder {
  constructor(name) { this.name = name; this.children = []; }
  getName() { return this.name; }
  getSize() { return this.children.reduce((t, c) => t + c.getSize(), 0); }
  add(node) { this.children.push(node); return this; }
  display(indent = "") {
    console.log(`${indent}📁 ${this.name}/ (${this.getSize()} KB)`);
    this.children.forEach(c => c.display(indent + "  "));
  }
}

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 COMPOSITE (JavaScript)               ║");
console.log("╚══════════════════════════════════════════════╝\n");

const src = new Folder("src");
src.add(new File("index.ts", 12)).add(new File("app.ts", 45));
const root = new Folder("project");
root.add(src).add(new File("README.md", 5));
root.display("  ");
console.log(`\n  Total: ${root.getSize()} KB\n`);
