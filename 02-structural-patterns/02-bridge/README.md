# 🎯 Bridge Pattern

> Decouple an abstraction from its implementation so the two can vary independently.

## 📐 Structure

```mermaid
classDiagram
    class Abstraction {
        #implementation: Implementation
        +operation()
    }
    class Implementation {
        <<interface>>
        +operationImpl()
    }
    class ConcreteImplA {
        +operationImpl()
    }
    class ConcreteImplB {
        +operationImpl()
    }

    Abstraction o-- Implementation
    Implementation <|.. ConcreteImplA
    Implementation <|.. ConcreteImplB
```

## 💡 Concept
Bridge separates two orthogonal hierarchies so they can grow independently. Instead of a class explosion (e.g., UrgentEmailNotification, RegularSMSNotification, etc.), you compose the two dimensions.

## ✅ When to Use
- When you have **two independent dimensions** of variation
- When you want to avoid a **class explosion** from combining all variants
- When both the abstraction and implementation need to be **extended independently**

## ❌ When NOT to Use
- When there's only one dimension of variation
- When the complexity isn't justified

## 🔗 Related Patterns
- **Adapter** — Works after design; Bridge is designed up-front
- **Strategy** — Similar structure, but Strategy changes behavior; Bridge separates dimensions
