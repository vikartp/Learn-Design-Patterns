export {};

/**
 * ============================================================
 * 🎯 COMMAND PATTERN — Text Editor with Undo/Redo
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/02-command/command.ts
 * ============================================================
 */

// Command interface
interface Command {
  execute(): void;
  undo(): void;
  describe(): string;
}

// Receiver — the text editor
class TextEditor {
  private content: string = "";

  getContent(): string { return this.content; }

  insertText(text: string, position: number): void {
    this.content = this.content.slice(0, position) + text + this.content.slice(position);
  }

  deleteText(position: number, length: number): string {
    const deleted = this.content.slice(position, position + length);
    this.content = this.content.slice(0, position) + this.content.slice(position + length);
    return deleted;
  }
}

// Concrete Commands
class InsertCommand implements Command {
  constructor(
    private editor: TextEditor,
    private text: string,
    private position: number
  ) {}

  execute(): void { this.editor.insertText(this.text, this.position); }
  undo(): void { this.editor.deleteText(this.position, this.text.length); }
  describe(): string { return `Insert "${this.text}" at ${this.position}`; }
}

class DeleteCommand implements Command {
  private deletedText: string = "";

  constructor(
    private editor: TextEditor,
    private position: number,
    private length: number
  ) {}

  execute(): void { this.deletedText = this.editor.deleteText(this.position, this.length); }
  undo(): void { this.editor.insertText(this.deletedText, this.position); }
  describe(): string { return `Delete ${this.length} chars at ${this.position}`; }
}

// Invoker — manages command history
class CommandManager {
  private history: Command[] = [];
  private redoStack: Command[] = [];

  execute(command: Command): void {
    command.execute();
    this.history.push(command);
    this.redoStack = []; // Clear redo stack on new action
    console.log(`  ▶️  ${command.describe()}`);
  }

  undo(): void {
    const cmd = this.history.pop();
    if (cmd) {
      cmd.undo();
      this.redoStack.push(cmd);
      console.log(`  ↩️  Undo: ${cmd.describe()}`);
    }
  }

  redo(): void {
    const cmd = this.redoStack.pop();
    if (cmd) {
      cmd.execute();
      this.history.push(cmd);
      console.log(`  ↪️  Redo: ${cmd.describe()}`);
    }
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 COMMAND PATTERN — Text Editor         ║");
console.log("╚══════════════════════════════════════════════╝\n");

const editor = new TextEditor();
const manager = new CommandManager();

manager.execute(new InsertCommand(editor, "Hello", 0));
console.log(`  📄 Content: "${editor.getContent()}"\n`);

manager.execute(new InsertCommand(editor, " World", 5));
console.log(`  📄 Content: "${editor.getContent()}"\n`);

manager.execute(new InsertCommand(editor, " Beautiful", 5));
console.log(`  📄 Content: "${editor.getContent()}"\n`);

console.log("  --- Undo twice ---");
manager.undo();
console.log(`  📄 Content: "${editor.getContent()}"`);
manager.undo();
console.log(`  📄 Content: "${editor.getContent()}"\n`);

console.log("  --- Redo ---");
manager.redo();
console.log(`  📄 Content: "${editor.getContent()}"\n`);
