# 🎯 Adapter Pattern

> Convert the interface of a class into another interface that clients expect. Adapter lets classes work together that couldn't otherwise because of incompatible interfaces.

---

## 📐 Structure

```mermaid
classDiagram
    class Target {
        <<interface>>
        +request(): string
    }
    class Adapter {
        -adaptee: Adaptee
        +request(): string
    }
    class Adaptee {
        +specificRequest(): string
    }

    Target <|.. Adapter
    Adapter o-- Adaptee
```

---

## 💡 Concept

The Adapter acts as a **translator** between two incompatible interfaces. It wraps an existing class with a new interface so it can work with other code that expects a different interface.

**Think of it as:** A power plug adapter — your US plug won't fit a European outlet, but an adapter makes them compatible.

---

## ✅ When to Use
- Integrating a **third-party library** with a different interface
- Working with **legacy code** that can't be modified
- Creating a **unified interface** for multiple similar classes

## ❌ When NOT to Use
- When you can modify the source class directly
- When interfaces are already compatible

---

## 🔗 Related Patterns
- **Bridge** — Designed up-front; Adapter makes things work after the fact
- **Decorator** — Enhances without changing interface; Adapter changes the interface
- **Facade** — Defines a new interface; Adapter reuses an existing one
