# 🎯 Factory Method Pattern

> Define an interface for creating an object, but let **subclasses decide** which class to instantiate.

---

## 📐 Structure

```mermaid
classDiagram
    class Creator {
        <<abstract>>
        +factoryMethod(): Product
        +someOperation(): string
    }
    class ConcreteCreatorA {
        +factoryMethod(): Product
    }
    class ConcreteCreatorB {
        +factoryMethod(): Product
    }
    class Product {
        <<interface>>
        +operation(): string
    }
    class ConcreteProductA {
        +operation(): string
    }
    class ConcreteProductB {
        +operation(): string
    }

    Creator <|-- ConcreteCreatorA
    Creator <|-- ConcreteCreatorB
    Product <|.. ConcreteProductA
    Product <|.. ConcreteProductB
    ConcreteCreatorA ..> ConcreteProductA : creates
    ConcreteCreatorB ..> ConcreteProductB : creates
```

---

## 💡 Concept

Instead of calling `new ClassName()` directly, the Factory Method pattern delegates object creation to subclasses. The parent class defines the interface; subclasses decide what to create.

**Think of it as:** "I need a product, but I don't care which specific type — let the factory decide."

---

## ✅ When to Use
- When you don't know ahead of time which exact class you'll need
- When you want to give subclasses the hook to provide their own implementations
- When you want to decouple object creation from usage

## ❌ When NOT to Use
- When you only have one type of product (overkill)
- When the creation logic is trivial

---

## 🔗 Related Patterns
- **Abstract Factory** — Factory of factories; creates families of related objects
- **Prototype** — Alternative to Factory Method when objects are costly to create
- **Template Method** — Factory Method is a specialization of Template Method

---

## 📚 Further Reading
- [Refactoring Guru — Factory Method](https://refactoring.guru/design-patterns/factory-method)
