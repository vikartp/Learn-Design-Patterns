export {};

/**
 * ============================================================
 * 🎯 MVC PATTERN — Todo Application
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 05-architectural-patterns/01-mvc/mvc.ts
 * ============================================================
 */

// ─── MODEL — Data and business logic ─────

interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

class TodoModel {
  private todos: Todo[] = [];
  private nextId = 1;
  private onChangeCallbacks: Array<() => void> = [];

  onChange(callback: () => void): void {
    this.onChangeCallbacks.push(callback);
  }

  private notify(): void {
    this.onChangeCallbacks.forEach((cb) => cb());
  }

  addTodo(text: string): Todo {
    const todo: Todo = { id: this.nextId++, text, completed: false };
    this.todos.push(todo);
    this.notify();
    return todo;
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find((t) => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.notify();
    }
  }

  removeTodo(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.notify();
  }

  getTodos(): Todo[] {
    return [...this.todos];
  }

  getStats(): { total: number; completed: number; pending: number } {
    const total = this.todos.length;
    const completed = this.todos.filter((t) => t.completed).length;
    return { total, completed, pending: total - completed };
  }
}

// ─── VIEW — Presentation (console-based) ─────

class TodoView {
  render(todos: Todo[], stats: { total: number; completed: number; pending: number }): void {
    console.log("  ┌─────────────────────────────────────────┐");
    console.log("  │           📋 TODO LIST                  │");
    console.log("  ├─────────────────────────────────────────┤");

    if (todos.length === 0) {
      console.log("  │  No todos yet! Add one.                │");
    } else {
      for (const todo of todos) {
        const check = todo.completed ? "✅" : "⬜";
        const text = todo.completed ? `~~${todo.text}~~` : todo.text;
        console.log(`  │  ${check} [${todo.id}] ${text}`);
      }
    }

    console.log("  ├─────────────────────────────────────────┤");
    console.log(`  │  📊 Total: ${stats.total} | ✅ Done: ${stats.completed} | ⏳ Pending: ${stats.pending}`);
    console.log("  └─────────────────────────────────────────┘");
  }
}

// ─── CONTROLLER — Handles input, coordinates Model & View ─────

class TodoController {
  constructor(private model: TodoModel, private view: TodoView) {
    // When model changes, re-render the view
    this.model.onChange(() => this.updateView());
  }

  addTodo(text: string): void {
    console.log(`\n  ➕ Adding: "${text}"`);
    this.model.addTodo(text);
  }

  toggleTodo(id: number): void {
    console.log(`\n  🔄 Toggling todo #${id}`);
    this.model.toggleTodo(id);
  }

  removeTodo(id: number): void {
    console.log(`\n  🗑️  Removing todo #${id}`);
    this.model.removeTodo(id);
  }

  private updateView(): void {
    this.view.render(this.model.getTodos(), this.model.getStats());
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MVC PATTERN — Todo App                ║");
console.log("╚══════════════════════════════════════════════╝");

const model = new TodoModel();
const view = new TodoView();
const controller = new TodoController(model, view);

controller.addTodo("Learn Singleton pattern");
controller.addTodo("Learn Factory pattern");
controller.addTodo("Build a real project");

controller.toggleTodo(1);
controller.toggleTodo(2);
controller.removeTodo(2);

console.log("\n💡 Model manages data, View renders, Controller coordinates.\n");
