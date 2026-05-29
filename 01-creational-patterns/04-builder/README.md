# 🎯 Builder Pattern

> Construct complex objects **step by step**. The same construction process can create different representations.

---

## 📐 Structure

```mermaid
classDiagram
    class Builder {
        <<interface>>
        +reset()
        +setStepA()
        +setStepB()
        +setStepC()
    }
    class ConcreteBuilder {
        -product: Product
        +reset()
        +setStepA()
        +setStepB()
        +setStepC()
        +getResult(): Product
    }
    class Director {
        -builder: Builder
        +construct()
    }
    class Product {
        +partA
        +partB
        +partC
    }

    Builder <|.. ConcreteBuilder
    Director o-- Builder
    ConcreteBuilder ..> Product : builds
```

---

## 💡 Concept

When an object requires many steps or configurations to create, the Builder pattern separates the construction logic from the representation. This avoids "telescoping constructors" with dozens of parameters.

**Think of it as:** Building a pizza — you choose the crust, sauce, toppings, and size step by step. The pizza doesn't need to know the order of assembly.

---

## ✅ When to Use
- When constructors have **too many parameters**
- When you need to create **different representations** of the same object
- When construction involves **multiple steps** that can vary

## ❌ When NOT to Use
- When the object is simple (one or two properties)
- When immutability is more important than step-by-step construction

---

## 🔗 Related Patterns
- **Abstract Factory** — Builder focuses on step-by-step; Abstract Factory on families
- **Prototype** — Builder creates from scratch; Prototype clones existing
- **Composite** — Builders often build Composite trees

---

## 📚 Further Reading
- [Refactoring Guru — Builder](https://refactoring.guru/design-patterns/builder)
