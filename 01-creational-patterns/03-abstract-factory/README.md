# 🎯 Abstract Factory Pattern

> Provide an interface for creating **families of related objects** without specifying their concrete classes.

---

## 📐 Structure

```mermaid
classDiagram
    class AbstractFactory {
        <<interface>>
        +createButton(): Button
        +createCheckbox(): Checkbox
    }
    class DarkThemeFactory {
        +createButton(): Button
        +createCheckbox(): Checkbox
    }
    class LightThemeFactory {
        +createButton(): Button
        +createCheckbox(): Checkbox
    }
    class Button {
        <<interface>>
        +render(): string
    }
    class Checkbox {
        <<interface>>
        +render(): string
    }
    
    AbstractFactory <|.. DarkThemeFactory
    AbstractFactory <|.. LightThemeFactory
    DarkThemeFactory ..> Button : creates
    DarkThemeFactory ..> Checkbox : creates
    LightThemeFactory ..> Button : creates
    LightThemeFactory ..> Checkbox : creates
```

---

## 💡 Concept

Abstract Factory is like a **super-factory that creates other factories**. When you have families of related products (e.g., dark theme buttons + dark theme checkboxes), the Abstract Factory ensures you always get matching products.

**Think of it as:** "Give me a UI factory — I don't care if it's dark or light theme, just make sure all the components match."

---

## ✅ When to Use
- When your code needs to work with **families of related products**
- When you want to ensure products from the same family are used together
- When you want to provide a library of products without exposing implementation

## ❌ When NOT to Use
- When you only have one type of product (use Factory Method instead)
- When the families of products rarely change

---

## 🔗 Related Patterns
- **Factory Method** — Abstract Factory uses Factory Methods internally
- **Singleton** — Abstract Factory is often implemented as a Singleton
- **Builder** — Can be used alongside to construct complex products

---

## 📚 Further Reading
- [Refactoring Guru — Abstract Factory](https://refactoring.guru/design-patterns/abstract-factory)
