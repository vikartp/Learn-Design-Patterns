# 🏭 Creational Design Patterns

> **Creational patterns** deal with object creation mechanisms, trying to create objects in a manner suitable to the situation.

---

## 🎯 Why Creational Patterns?

Object creation can become complex when:
- You need to control **how** objects are created
- You want to **decouple** the creation process from the using code
- You need **flexibility** in what gets created at runtime

---

## 📋 Patterns in This Section

| # | Pattern | Intent | Difficulty |
|---|---------|--------|------------|
| 1 | [Singleton](./01-singleton/) | Ensure only one instance of a class exists | ⭐ Easy |
| 2 | [Factory Method](./02-factory-method/) | Delegate instantiation to subclasses | ⭐⭐ Medium |
| 3 | [Abstract Factory](./03-abstract-factory/) | Create families of related objects | ⭐⭐⭐ Hard |
| 4 | [Builder](./04-builder/) | Construct complex objects step by step | ⭐⭐ Medium |
| 5 | [Prototype](./05-prototype/) | Clone existing objects | ⭐ Easy |

---

## 🗺️ Recommended Learning Order

```
Singleton → Factory Method → Abstract Factory → Builder → Prototype
    ↓            ↓                 ↓               ↓          ↓
  Simplest    Builds on       Extends          Step-by-    Object
  pattern     class           Factory          step        cloning
              hierarchies     Method           creation
```

---

## ➡️ Next Section

When you've completed these patterns, move to:
📁 [02-structural-patterns](../02-structural-patterns/) — Learn about Adapter, Decorator, Facade, and more!
