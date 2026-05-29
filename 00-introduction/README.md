# 🚀 Introduction to Design Patterns

Welcome! This section lays the **foundation** you need before diving into specific patterns.

---

## 📖 What You'll Learn Here

| File | Topic | Time |
|------|-------|------|
| [what-are-design-patterns.ts](./what-are-design-patterns.ts) | History, categories, and why patterns matter | 10 min |
| [oop-refresher.ts](./oop-refresher.ts) | Classes, inheritance, polymorphism, interfaces | 15 min |
| [solid-principles.ts](./solid-principles.ts) | The 5 SOLID principles with examples | 20 min |

---

## 🎯 Why Design Patterns?

Design patterns are **proven solutions** to common problems in software design. They were popularized by the "Gang of Four" (GoF) in their 1994 book *Design Patterns: Elements of Reusable Object-Oriented Software*.

### The Three Categories

```
┌─────────────────────────────────────────────────────────────┐
│                    DESIGN PATTERNS                          │
├───────────────┬───────────────────┬─────────────────────────┤
│  CREATIONAL   │   STRUCTURAL      │     BEHAVIORAL          │
│               │                   │                         │
│  • Singleton  │  • Adapter        │  • Observer             │
│  • Factory    │  • Decorator      │  • Strategy             │
│  • Builder    │  • Facade         │  • Command              │
│  • Prototype  │  • Proxy          │  • State                │
│  • Abstract   │  • Bridge         │  • Iterator             │
│    Factory    │  • Composite      │  • Mediator             │
│               │  • Flyweight      │  • Memento              │
│               │                   │  • Chain of Resp.       │
│               │                   │  • Template Method      │
│               │                   │  • Visitor              │
└───────────────┴───────────────────┴─────────────────────────┘
```

---

## 🏃 How to Run

```bash
# Run any file
npx ts-node 00-introduction/what-are-design-patterns.ts
npx ts-node 00-introduction/oop-refresher.ts
npx ts-node 00-introduction/solid-principles.ts

# Or the JavaScript versions
node 00-introduction/what-are-design-patterns.js
node 00-introduction/oop-refresher.js
node 00-introduction/solid-principles.js
```

---

## ➡️ Next Steps

Once you're comfortable with these foundations, proceed to:
📁 [01-creational-patterns](../01-creational-patterns/) — Start with the Singleton pattern!
