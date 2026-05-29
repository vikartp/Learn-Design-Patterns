# 🎯 Facade Pattern

> Provide a **simplified interface** to a complex subsystem of classes, libraries, or frameworks.

## 📐 Structure
```mermaid
classDiagram
    class Facade {
        +simpleOperation()
    }
    class SubsystemA {
        +operationA()
    }
    class SubsystemB {
        +operationB()
    }
    class SubsystemC {
        +operationC()
    }
    Facade --> SubsystemA
    Facade --> SubsystemB
    Facade --> SubsystemC
```

## ✅ When to Use
- When you need a **simple interface** to a complex system
- When you want to **decouple** client code from subsystem internals
- When layering your system (facades define entry points to each layer)

## 🔗 Related Patterns
- **Adapter** — Wraps one object; Facade wraps an entire subsystem
- **Mediator** — Similar simplification, but Mediator centralizes communication between peers
