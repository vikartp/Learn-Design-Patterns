# 🎭 Behavioral Design Patterns

> **Behavioral patterns** are concerned with algorithms and the assignment of responsibilities between objects. They describe communication patterns between objects.

---

## 📋 Patterns in This Section

| # | Pattern | Intent | Difficulty |
|---|---------|--------|------------|
| 1 | [Chain of Responsibility](./01-chain-of-responsibility/) | Pass request along a chain of handlers | ⭐⭐ Medium |
| 2 | [Command](./02-command/) | Encapsulate a request as an object | ⭐⭐ Medium |
| 3 | [Iterator](./03-iterator/) | Access elements sequentially | ⭐ Easy |
| 4 | [Mediator](./04-mediator/) | Centralize complex communication | ⭐⭐ Medium |
| 5 | [Memento](./05-memento/) | Save and restore object state | ⭐⭐ Medium |
| 6 | [Observer](./06-observer/) | Notify dependents of state changes | ⭐⭐ Medium |
| 7 | [State](./07-state/) | Alter behavior when state changes | ⭐⭐ Medium |
| 8 | [Strategy](./08-strategy/) | Define interchangeable algorithms | ⭐ Easy |
| 9 | [Template Method](./09-template-method/) | Define algorithm skeleton with hooks | ⭐⭐ Medium |
| 10 | [Visitor](./10-visitor/) | Add operations without modifying objects | ⭐⭐⭐ Hard |

---

## 🗺️ Recommended Learning Order

```
Strategy → Observer → Command → State → Iterator
    ↓         ↓         ↓        ↓        ↓
  Most    Event-     Undo/    State     Collections
  common  driven     Redo     machines
  
→ Template Method → Chain of Resp → Mediator → Memento → Visitor
       ↓                ↓              ↓          ↓         ↓
    Algorithm      Middleware      Chat rooms   Snapshots   AST
    hooks          pipelines                               traversal
```

---

## ➡️ Next Section

📁 [04-modern-patterns](../04-modern-patterns/) — JS/TS-specific patterns used in modern development!
