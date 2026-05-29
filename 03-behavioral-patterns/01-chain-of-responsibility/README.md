# 🎯 Chain of Responsibility

> Pass a request along a chain of handlers. Each handler either processes the request or passes it to the next handler.

## 📐 Structure
```mermaid
classDiagram
    class Handler {
        <<interface>>
        +setNext(handler): Handler
        +handle(request): string
    }
    class BaseHandler {
        -nextHandler: Handler
        +setNext(handler): Handler
        +handle(request): string
    }
    class ConcreteHandlerA { +handle(request) }
    class ConcreteHandlerB { +handle(request) }
    Handler <|.. BaseHandler
    BaseHandler <|-- ConcreteHandlerA
    BaseHandler <|-- ConcreteHandlerB
    BaseHandler o-- Handler : next
```

## ✅ When to Use
- **Express/Koa middleware** chains
- **Event bubbling** in the DOM
- **Approval workflows** (intern → manager → director → CEO)

## 🔗 Related Patterns
- **Command** — Chain passes requests; Command encapsulates them
- **Decorator** — Similar structure but wraps; Chain passes along
