export {};

/**
 * ============================================================
 * 🎯 ITERATOR PATTERN — Custom Collection with Symbol.iterator
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/03-iterator/iterator.ts
 * ============================================================
 */

// Custom range iterator using TypeScript's Iterator protocol
class NumberRange implements Iterable<number> {
  constructor(private start: number, private end: number, private step: number = 1) {}

  [Symbol.iterator](): Iterator<number> {
    let current = this.start;
    const end = this.end;
    const step = this.step;

    return {
      next(): IteratorResult<number> {
        if (current <= end) {
          const value = current;
          current += step;
          return { value, done: false };
        }
        return { value: undefined, done: true };
      },
    };
  }
}

// Tree node with iterator for traversal
class TreeNode<T> {
  children: TreeNode<T>[] = [];

  constructor(public value: T) {}

  add(...nodes: TreeNode<T>[]): this {
    this.children.push(...nodes);
    return this;
  }

  // Depth-first iterator using a generator
  *depthFirst(): Generator<T> {
    yield this.value;
    for (const child of this.children) {
      yield* child.depthFirst();
    }
  }

  // Breadth-first iterator
  *breadthFirst(): Generator<T> {
    const queue: TreeNode<T>[] = [this];
    while (queue.length > 0) {
      const node = queue.shift()!;
      yield node.value;
      queue.push(...node.children);
    }
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 ITERATOR PATTERN                     ║");
console.log("╚══════════════════════════════════════════════╝\n");

// 1. Custom range iterator
console.log("1️⃣  Custom Range Iterator:");
console.log("─────────────────────────────────────────────");
const range = new NumberRange(1, 10, 2);
const values: number[] = [];
for (const n of range) values.push(n);
console.log(`  Range(1, 10, step=2): [${values.join(", ")}]`);

// Works with spread, destructuring, etc.!
console.log(`  Spread: [${[...new NumberRange(0, 5)].join(", ")}]\n`);

// 2. Tree traversal iterators
console.log("2️⃣  Tree Traversal Iterators:");
console.log("─────────────────────────────────────────────");

const root = new TreeNode("CEO");
const vp1 = new TreeNode("VP Engineering");
const vp2 = new TreeNode("VP Marketing");
vp1.add(new TreeNode("Dev Lead"), new TreeNode("QA Lead"));
vp2.add(new TreeNode("Brand Manager"), new TreeNode("SEO Specialist"));
root.add(vp1, vp2);

console.log(`  🌳 Depth-first:   [${[...root.depthFirst()].join(" → ")}]`);
console.log(`  🌊 Breadth-first: [${[...root.breadthFirst()].join(" → ")}]\n`);

console.log("💡 TypeScript/JS has built-in iterator support via Symbol.iterator.");
console.log("   Implement it to use for...of, spread, destructuring, and more!\n");
