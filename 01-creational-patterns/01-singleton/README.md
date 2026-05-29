# 🎯 Singleton Pattern

> Ensure a class has **only one instance** and provide a global point of access to it.

---

## 📐 Structure

```mermaid
classDiagram
    class Singleton {
        -static instance: Singleton
        -constructor()
        +static getInstance(): Singleton
        +businessLogic()
    }
    
    note for Singleton "Only ONE instance exists.\nAll clients share it."
```

---

## 💡 Concept

The Singleton pattern restricts a class to a single instance. This is useful when exactly one object is needed to coordinate actions across the system — like a database connection pool, a configuration manager, or a logger.

### How It Works
1. Make the constructor **private** (or protected)
2. Create a **static method** that returns the single instance
3. On first call, create the instance; on subsequent calls, return the existing one

---

## ✅ When to Use

- **Database connections** — Share a single connection pool
- **Configuration** — One config object for the entire app
- **Logging** — Centralized logger instance
- **Caching** — Single cache store
- **Thread pools** — Manage a shared pool of workers

## ❌ When NOT to Use

- When you need **multiple instances** (obviously!)
- When it makes **unit testing difficult** (hard to mock)
- When it introduces **hidden dependencies** (global state)
- When you're using it as a **glorified global variable**

---

## 🔗 Related Patterns

- **Factory Method** — Can use Singleton to ensure only one factory exists
- **Abstract Factory** — Often implemented as a Singleton
- **Builder** — Can be combined with Singleton for one-time complex object creation

---

## 📚 Further Reading

- [Refactoring Guru — Singleton](https://refactoring.guru/design-patterns/singleton)
- [GoF Book — Chapter 3](https://en.wikipedia.org/wiki/Design_Patterns)
