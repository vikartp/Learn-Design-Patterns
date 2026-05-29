<div align="center">

# 🏗️ Learn Design Patterns

### The Ultimate Design Patterns Guide for JavaScript & TypeScript Developers

**From Zero to Mastery — 34 Patterns with Real-World Examples**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES2020-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-Welcome-brightgreen?style=for-the-badge)](./CONTRIBUTING.md)
[![Patterns](https://img.shields.io/badge/Patterns-34-blueviolet?style=for-the-badge)](#-whats-inside)

---

*A comprehensive, hands-on repository designed to help millions of developers learn, understand, and apply design patterns in real-world JavaScript and TypeScript projects.*

**[📖 Learning Roadmap](./ROADMAP.md) · [🤝 Contributing](./CONTRIBUTING.md) · [⭐ Star this repo](#)**

</div>

---

## 🎯 Why This Repo?

Design patterns are the **building blocks of scalable software**. Yet most resources are:
- 😴 Too academic (Java/C++ examples with no practical value)
- 📚 Too theoretical (UML diagrams with no runnable code)
- 🏃 Too shallow (one-liner examples that don't stick)

**This repo is different.** Every pattern includes:

✅ **Clear explanation** with real-world analogies
✅ **TypeScript implementation** with strict typing
✅ **JavaScript version** for broader accessibility
✅ **Real-world example** from production scenarios (payment systems, chat apps, game engines)
✅ **UML diagrams** in Mermaid (renders on GitHub!)
✅ **When to use / When NOT to use** guidance

---

## 🚀 Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_USERNAME/Learn-Design-Patterns.git
cd Learn-Design-Patterns

# 2. Install dependencies
npm install

# 3. Run any pattern!
npx ts-node 01-creational-patterns/01-singleton/singleton.ts

# Or the JavaScript version
node 01-creational-patterns/01-singleton/singleton.js

# Type-check all patterns
npm run typecheck
```

---

## 📦 What's Inside

### 📁 [00 — Introduction](./00-introduction/)
> Foundations you need before diving into patterns.

| File | Topic | Time |
|------|-------|------|
| [what-are-design-patterns.ts](./00-introduction/what-are-design-patterns.ts) | History, categories, and why patterns matter | 10 min |
| [oop-refresher.ts](./00-introduction/oop-refresher.ts) | Classes, inheritance, polymorphism, interfaces | 15 min |
| [solid-principles.ts](./00-introduction/solid-principles.ts) | The 5 SOLID principles with examples | 20 min |

---

### 🏭 [01 — Creational Patterns](./01-creational-patterns/) (5 patterns)
> How objects are **created**.

| # | Pattern | Description | Real-World Example |
|---|---------|------------|-------------------|
| 1 | [**Singleton**](./01-creational-patterns/01-singleton/) | Single instance guarantee | Database connection pool |
| 2 | [**Factory Method**](./01-creational-patterns/02-factory-method/) | Delegate creation to subclasses | Payment processor factory |
| 3 | [**Abstract Factory**](./01-creational-patterns/03-abstract-factory/) | Families of related objects | UI theme factory (dark/light) |
| 4 | [**Builder**](./01-creational-patterns/04-builder/) | Step-by-step construction | SQL query builder |
| 5 | [**Prototype**](./01-creational-patterns/05-prototype/) | Clone existing objects | Game character cloning |

---

### 🏗️ [02 — Structural Patterns](./02-structural-patterns/) (7 patterns)
> How objects are **composed**.

| # | Pattern | Description | Real-World Example |
|---|---------|------------|-------------------|
| 1 | [**Adapter**](./02-structural-patterns/01-adapter/) | Interface compatibility | Legacy API adapter |
| 2 | [**Bridge**](./02-structural-patterns/02-bridge/) | Separate abstraction from implementation | Notification system |
| 3 | [**Composite**](./02-structural-patterns/03-composite/) | Tree structures | File system |
| 4 | [**Decorator**](./02-structural-patterns/04-decorator/) | Add behavior dynamically | Coffee shop add-ons |
| 5 | [**Facade**](./02-structural-patterns/05-facade/) | Simplified interface | Home theater system |
| 6 | [**Flyweight**](./02-structural-patterns/06-flyweight/) | Share state for efficiency | Game particle system |
| 7 | [**Proxy**](./02-structural-patterns/07-proxy/) | Controlled access | Caching / Auth proxy |

---

### 🎭 [03 — Behavioral Patterns](./03-behavioral-patterns/) (10 patterns)
> How objects **communicate**.

| # | Pattern | Description | Real-World Example |
|---|---------|------------|-------------------|
| 1 | [**Chain of Responsibility**](./03-behavioral-patterns/01-chain-of-responsibility/) | Pass requests along a chain | Support ticket routing |
| 2 | [**Command**](./03-behavioral-patterns/02-command/) | Encapsulate actions | Text editor undo/redo |
| 3 | [**Iterator**](./03-behavioral-patterns/03-iterator/) | Sequential access | Tree traversal |
| 4 | [**Mediator**](./03-behavioral-patterns/04-mediator/) | Centralized communication | Chat room |
| 5 | [**Memento**](./03-behavioral-patterns/05-memento/) | Save/restore state | Editor snapshots |
| 6 | [**Observer**](./03-behavioral-patterns/06-observer/) | Event subscription | Stock market ticker |
| 7 | [**State**](./03-behavioral-patterns/07-state/) | Behavior changes with state | Vending machine |
| 8 | [**Strategy**](./03-behavioral-patterns/08-strategy/) | Interchangeable algorithms | Shipping calculator |
| 9 | [**Template Method**](./03-behavioral-patterns/09-template-method/) | Algorithm skeleton | Data processing pipeline |
| 10 | [**Visitor**](./03-behavioral-patterns/10-visitor/) | Operations on structures | Document exporter |

---

### 🔮 [04 — Modern JS/TS Patterns](./04-modern-patterns/) (6 patterns)
> Patterns specific to the **JavaScript/TypeScript ecosystem**.

| # | Pattern | Description | Common In |
|---|---------|------------|-----------|
| 1 | [**Module**](./04-modern-patterns/01-module/) | Encapsulation via modules | ES Modules, Node.js |
| 2 | [**Revealing Module**](./04-modern-patterns/02-revealing-module/) | Expose only public API | Library design |
| 3 | [**Pub/Sub**](./04-modern-patterns/03-pub-sub/) | Decoupled events | Event buses |
| 4 | [**Middleware**](./04-modern-patterns/04-middleware/) | Pipeline processing | Express, Redux |
| 5 | [**Dependency Injection**](./04-modern-patterns/05-dependency-injection/) | Inversion of control | NestJS, Angular |
| 6 | [**Repository**](./04-modern-patterns/06-repository/) | Data access abstraction | Backend services |

---

### 🏛️ [05 — Architectural Patterns](./05-architectural-patterns/) (3 patterns)
> High-level **application structure**.

| # | Pattern | Description | Used In |
|---|---------|------------|---------|
| 1 | [**MVC**](./05-architectural-patterns/01-mvc/) | Model-View-Controller | Express, Rails |
| 2 | [**MVVM**](./05-architectural-patterns/02-mvvm/) | Reactive data binding | Vue, Angular |
| 3 | [**Event-Driven**](./05-architectural-patterns/03-event-driven/) | Event-based architecture | Microservices |

---

### ⚠️ [06 — Anti-Patterns](./06-anti-patterns/) (3 anti-patterns)
> What **NOT** to do — and how to fix it.

| # | Anti-Pattern | Problem | Solution |
|---|-------------|---------|----------|
| 1 | [**God Object**](./06-anti-patterns/01-god-object/) | One class does everything | SRP decomposition |
| 2 | [**Spaghetti Code**](./06-anti-patterns/02-spaghetti-code/) | Tangled, unstructured mess | Patterns & modularization |
| 3 | [**Callback Hell**](./06-anti-patterns/03-callback-hell/) | Nested async callbacks | Promises & async/await |

---

## 🗺️ Learning Roadmap

We've created a detailed [**Learning Roadmap**](./ROADMAP.md) with four phases:

```
🟢 Phase 1: Foundation (Days 1-2)
│  Introduction + OOP + SOLID + First Patterns
│
🟡 Phase 2: Core Patterns (Days 3-7)
│  Creational + Structural Patterns
│
🟠 Phase 3: Advanced (Days 8-12)
│  Behavioral Patterns (the largest category)
│
🔴 Phase 4: Mastery (Days 13-15)
   Modern + Architectural + Anti-Patterns
```

👉 **[View Full Roadmap →](./ROADMAP.md)**

---

## 🏃 How to Use This Repo

### Option 1: Follow the Roadmap (Recommended)
Follow the [Learning Roadmap](./ROADMAP.md) from Phase 1 to Phase 4. Each phase builds on the previous one.

### Option 2: Jump to What You Need
Each pattern folder is self-contained. Jump directly to any pattern:
```bash
npx ts-node 03-behavioral-patterns/06-observer/observer.ts
```

### Option 3: Read → Run → Modify
1. **Read** the pattern's `README.md`
2. **Run** the implementation: `npx ts-node <file>`
3. **Modify** the code — break it, extend it, experiment!

---

## 🧭 Pattern Finder

**Not sure which pattern to use?** Ask yourself:

| Question | Pattern |
|----------|---------|
| Need only ONE instance of something? | **Singleton** |
| Creating objects without specifying exact class? | **Factory Method** |
| Building complex objects step by step? | **Builder** |
| Need objects to work together despite different interfaces? | **Adapter** |
| Want to add features without modifying existing code? | **Decorator** |
| Need a simple interface to a complex system? | **Facade** |
| Want to react to state changes automatically? | **Observer** |
| Need to swap algorithms at runtime? | **Strategy** |
| Want to undo/redo actions? | **Command** + **Memento** |
| Processing requests through a pipeline? | **Chain of Responsibility** / **Middleware** |

---

## 📁 Project Structure

```
Learn-Design-Patterns/
├── 📄 README.md              ← You are here
├── 📄 ROADMAP.md             ← Learning path
├── 📄 CONTRIBUTING.md        ← How to contribute
├── 📄 LICENSE                ← MIT License
├── 📄 package.json           ← Dependencies
├── 📄 tsconfig.json          ← TypeScript config
│
├── 📁 00-introduction/       ← Start here!
├── 📁 01-creational-patterns/ ← 5 patterns
├── 📁 02-structural-patterns/ ← 7 patterns
├── 📁 03-behavioral-patterns/ ← 10 patterns
├── 📁 04-modern-patterns/     ← 6 JS/TS patterns
├── 📁 05-architectural-patterns/ ← 3 patterns
└── 📁 06-anti-patterns/       ← 3 anti-patterns
```

---

## 🤝 Contributing

We welcome contributions! Whether it's fixing a typo, improving an explanation, or adding a new pattern — every contribution helps.

👉 **[Read Contributing Guidelines →](./CONTRIBUTING.md)**

---

## 📜 License

This project is licensed under the [MIT License](./LICENSE) — feel free to use it for learning, teaching, or building upon it.

---

<div align="center">

### ⭐ Found this helpful? Give it a star!

**Made with ❤️ for the developer community**

*If this repo helped you understand design patterns, please consider sharing it with others!*

</div>
