# 🎯 Composite Pattern

> Compose objects into **tree structures** to represent part-whole hierarchies. Composite lets clients treat individual objects and compositions uniformly.

## 📐 Structure
```mermaid
classDiagram
    class Component {
        <<interface>>
        +operation()
    }
    class Leaf {
        +operation()
    }
    class CompositeNode {
        -children: Component[]
        +add(c: Component)
        +remove(c: Component)
        +operation()
    }
    Component <|.. Leaf
    Component <|.. CompositeNode
    CompositeNode o-- Component
```

## ✅ When to Use
- **File systems** (files and folders), **UI component trees**, **menus with submenus**
- When clients should treat single and composite objects the same way

## 🔗 Related Patterns
- **Iterator** — Traverse composite trees
- **Visitor** — Execute operations across the tree
- **Decorator** — Similar recursive structure but different intent
