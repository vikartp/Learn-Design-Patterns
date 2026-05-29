# 🎯 Flyweight Pattern

> Use **sharing** to support large numbers of fine-grained objects efficiently by separating intrinsic (shared) state from extrinsic (unique) state.

## 📐 Structure
```mermaid
classDiagram
    class FlyweightFactory {
        -cache: Map
        +getFlyweight(sharedState): Flyweight
    }
    class Flyweight {
        -sharedState
        +operation(uniqueState)
    }
    FlyweightFactory o-- Flyweight
```

## ✅ When to Use
- When an app uses a **huge number of similar objects** that eat up RAM
- When most of each object's state can be **shared** (intrinsic)
- **Text editors** (character formatting), **game engines** (particles, tiles)

## 🔗 Related Patterns
- **Composite** — Often combined — shared leaf nodes
- **Singleton** — Flyweight is like many shared mini-singletons
