# 🎯 Proxy Pattern

> Provide a **surrogate or placeholder** for another object to control access to it.

## 📐 Structure
```mermaid
classDiagram
    class Subject {
        <<interface>>
        +request()
    }
    class RealSubject {
        +request()
    }
    class Proxy {
        -realSubject: RealSubject
        +request()
    }
    Subject <|.. RealSubject
    Subject <|.. Proxy
    Proxy --> RealSubject
```

## 💡 Proxy Types
- **Virtual Proxy** — Lazy initialization (delay creation until needed)
- **Protection Proxy** — Access control (check permissions)
- **Logging Proxy** — Log all method calls
- **Caching Proxy** — Cache results of expensive operations

## ✅ When to Use
- **Lazy loading** of heavy objects (images, DB connections)
- **Access control** (authentication/authorization)
- **Logging** and **caching** without modifying the real object

## 🔗 Related Patterns
- **Decorator** — Adds behavior; Proxy controls access
- **Adapter** — Changes interface; Proxy preserves it
- **Facade** — Simplifies; Proxy controls
