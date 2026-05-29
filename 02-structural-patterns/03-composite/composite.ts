export {};

/**
 * ============================================================
 * 🎯 COMPOSITE PATTERN — File System Example
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/03-composite/composite.ts
 * ============================================================
 */

// Component interface — both files and folders implement this
interface FileSystemNode {
  getName(): string;
  getSize(): number;
  display(indent?: string): void;
}

// Leaf — A file (no children)
class File implements FileSystemNode {
  constructor(private name: string, private size: number) {}

  getName(): string { return this.name; }
  getSize(): number { return this.size; }

  display(indent: string = ""): void {
    console.log(`${indent}📄 ${this.name} (${this.size} KB)`);
  }
}

// Composite — A folder (has children)
class Folder implements FileSystemNode {
  private children: FileSystemNode[] = [];

  constructor(private name: string) {}

  getName(): string { return this.name; }

  getSize(): number {
    // Recursively sum sizes of all children
    return this.children.reduce((total, child) => total + child.getSize(), 0);
  }

  add(node: FileSystemNode): Folder {
    this.children.push(node);
    return this;
  }

  display(indent: string = ""): void {
    console.log(`${indent}📁 ${this.name}/ (${this.getSize()} KB)`);
    for (const child of this.children) {
      child.display(indent + "  ");
    }
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 COMPOSITE PATTERN                    ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Build the tree
const root = new Folder("project");

const src = new Folder("src");
src.add(new File("index.ts", 12));
src.add(new File("app.ts", 45));

const components = new Folder("components");
components.add(new File("Header.tsx", 8));
components.add(new File("Footer.tsx", 6));
components.add(new File("Sidebar.tsx", 15));
src.add(components);

const utils = new Folder("utils");
utils.add(new File("helpers.ts", 20));
utils.add(new File("constants.ts", 3));
src.add(utils);

root.add(src);
root.add(new File("package.json", 2));
root.add(new File("tsconfig.json", 1));
root.add(new File("README.md", 5));

root.display("  ");

console.log(`\n  📊 Total project size: ${root.getSize()} KB`);
console.log("\n💡 Both File and Folder implement the same interface.");
console.log("   getSize() works uniformly — files return their size,");
console.log("   folders recursively sum their children.\n");
