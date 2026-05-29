# 🎯 Decorator Pattern

> Attach additional responsibilities to an object **dynamically**. Decorators provide a flexible alternative to subclassing for extending functionality.

## 📐 Structure
```mermaid
classDiagram
    class Component {
        <<interface>>
        +operation(): string
    }
    class ConcreteComponent {
        +operation(): string
    }
    class BaseDecorator {
        #wrapped: Component
        +operation(): string
    }
    class DecoratorA {
        +operation(): string
    }
    class DecoratorB {
        +operation(): string
    }

    Component <|.. ConcreteComponent
    Component <|.. BaseDecorator
    BaseDecorator <|-- DecoratorA
    BaseDecorator <|-- DecoratorB
    BaseDecorator o-- Component
```

## ✅ When to Use
- Adding **logging, caching, compression** to existing code
- When **subclassing** would create too many class combinations
- When you need to add/remove behavior at **runtime**

## 🔗 Related Patterns
- **Composite** — Similar structure, but Composite aggregates, Decorator adds behavior
- **Strategy** — Changes the guts; Decorator changes the skin
- **Proxy** — Same interface, but Proxy controls access; Decorator adds behavior
