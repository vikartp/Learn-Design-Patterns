# 🎯 Command Pattern
> Encapsulate a request as an object, thereby letting you parameterize clients, queue requests, and support undo/redo.

## 📐 Structure
```mermaid
classDiagram
    class Command { <<interface>> +execute() +undo() }
    class ConcreteCommand { -receiver +execute() +undo() }
    class Invoker { -history: Command[] +executeCommand(cmd) +undoLast() }
    class Receiver { +action() }
    Command <|.. ConcreteCommand
    ConcreteCommand --> Receiver
    Invoker o-- Command
```

## ✅ When to Use
- **Undo/Redo** systems, **macro recording**, **transaction logs**, **task queues**
