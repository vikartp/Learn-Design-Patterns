# 🎯 Prototype Pattern

> Create new objects by **cloning existing ones**, avoiding the cost of creating from scratch.

---

## 📐 Structure

```mermaid
classDiagram
    class Prototype {
        <<interface>>
        +clone(): Prototype
    }
    class ConcretePrototype {
        -field1
        -field2
        +clone(): ConcretePrototype
    }

    Prototype <|.. ConcretePrototype
    ConcretePrototype ..> ConcretePrototype : clones
```

---

## 💡 Concept

The Prototype pattern lets you copy existing objects without making your code dependent on their classes. The cloned object is an exact copy that you can modify independently.

**Think of it as:** A copy machine for objects. Instead of building a new car from scratch, you duplicate an existing one and change the color.

---

## ✅ When to Use
- When object creation is **expensive** (DB calls, complex computation)
- When you need many **similar objects** with slight variations
- When you want to **avoid subclassing** just for configuration differences

## ❌ When NOT to Use
- When objects are simple and cheap to create
- When objects have **circular references** (cloning becomes complex)

---

## 🔗 Related Patterns
- **Factory Method** — Alternative when objects are simple to create
- **Memento** — Can use Prototype to store/restore state snapshots
- **Composite + Decorator** — Often use Prototype for cloning complex structures

---

## 📚 Further Reading
- [Refactoring Guru — Prototype](https://refactoring.guru/design-patterns/prototype)
