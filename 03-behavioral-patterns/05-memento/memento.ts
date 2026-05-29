export {};

/**
 * ============================================================
 * 🎯 MEMENTO PATTERN — Text Editor with Save/Restore
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/05-memento/memento.ts
 * ============================================================
 */

// Memento — stores the snapshot
class EditorMemento {
  constructor(
    private readonly content: string,
    private readonly cursorPosition: number,
    private readonly timestamp: Date = new Date()
  ) {}

  getContent(): string { return this.content; }
  getCursorPosition(): number { return this.cursorPosition; }
  getTimestamp(): string { return this.timestamp.toISOString().split("T")[1].split(".")[0]; }
}

// Originator — the editor whose state we save
class TextEditor {
  private content: string = "";
  private cursorPosition: number = 0;

  type(text: string): void {
    this.content = this.content.slice(0, this.cursorPosition) + text + this.content.slice(this.cursorPosition);
    this.cursorPosition += text.length;
  }

  save(): EditorMemento {
    return new EditorMemento(this.content, this.cursorPosition);
  }

  restore(memento: EditorMemento): void {
    this.content = memento.getContent();
    this.cursorPosition = memento.getCursorPosition();
  }

  display(): string {
    return `📄 "${this.content}" (cursor: ${this.cursorPosition})`;
  }
}

// Caretaker — manages save history
class EditorHistory {
  private snapshots: EditorMemento[] = [];

  push(memento: EditorMemento): void {
    this.snapshots.push(memento);
  }

  pop(): EditorMemento | undefined {
    return this.snapshots.pop();
  }

  get count(): number { return this.snapshots.length; }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MEMENTO PATTERN — Save/Restore        ║");
console.log("╚══════════════════════════════════════════════╝\n");

const editor = new TextEditor();
const history = new EditorHistory();

// Type and save
editor.type("Hello");
history.push(editor.save());
console.log(`  ${editor.display()} → Saved ✅`);

editor.type(" World");
history.push(editor.save());
console.log(`  ${editor.display()} → Saved ✅`);

editor.type("!!!");
console.log(`  ${editor.display()} → Not saved`);

// Undo!
console.log("\n  ↩️  Undo...");
const previous = history.pop();
if (previous) editor.restore(previous);
console.log(`  ${editor.display()}`);

console.log("\n  ↩️  Undo again...");
const older = history.pop();
if (older) editor.restore(older);
console.log(`  ${editor.display()}\n`);

console.log("💡 Memento captures state without exposing internals.");
console.log("   The Caretaker manages saves but can't modify them.\n");
