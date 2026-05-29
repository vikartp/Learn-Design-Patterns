# 🗺️ Learning Roadmap

> A structured path from beginner to advanced — follow this roadmap to master design patterns systematically.

---

## 📊 Estimated Timeline

| Phase | Duration | Sections |
|-------|----------|----------|
| 🟢 Foundation | ~2 days | Introduction + First 3 Creational |
| 🟡 Core Patterns | ~5 days | Remaining Creational + Structural |
| 🟠 Advanced Patterns | ~5 days | Behavioral Patterns |
| 🔴 Mastery | ~3 days | Modern + Architectural + Anti-Patterns |
| **Total** | **~15 days** | **34 patterns** |

---

## 🟢 Phase 1: Foundation (Days 1–2)

> **Goal:** Understand what patterns are, refresh OOP, and learn SOLID principles.

- [ ] 📁 `00-introduction/what-are-design-patterns.ts`
- [ ] 📁 `00-introduction/oop-refresher.ts`
- [ ] 📁 `00-introduction/solid-principles.ts`

**Then start your first patterns:**

- [ ] 📁 `01-creational-patterns/01-singleton/`
- [ ] 📁 `01-creational-patterns/02-factory-method/`
- [ ] 📁 `01-creational-patterns/04-builder/`

### ✅ Milestone Check
> Can you explain Singleton, Factory Method, and Builder to someone? Try implementing one from memory!

---

## 🟡 Phase 2: Core Patterns (Days 3–7)

> **Goal:** Complete creational patterns and tackle structural patterns.

**Finish Creational:**
- [ ] 📁 `01-creational-patterns/03-abstract-factory/`
- [ ] 📁 `01-creational-patterns/05-prototype/`

**Structural Patterns (start with the easiest):**
- [ ] 📁 `02-structural-patterns/01-adapter/` ⭐ Easy
- [ ] 📁 `02-structural-patterns/05-facade/` ⭐ Easy
- [ ] 📁 `02-structural-patterns/04-decorator/` ⭐⭐ Medium
- [ ] 📁 `02-structural-patterns/03-composite/` ⭐⭐ Medium
- [ ] 📁 `02-structural-patterns/07-proxy/` ⭐⭐ Medium
- [ ] 📁 `02-structural-patterns/02-bridge/` ⭐⭐⭐ Hard
- [ ] 📁 `02-structural-patterns/06-flyweight/` ⭐⭐⭐ Hard

### ✅ Milestone Check
> Pick a real project you've worked on. Can you identify where Adapter, Facade, or Decorator could have been used?

---

## 🟠 Phase 3: Advanced Patterns (Days 8–12)

> **Goal:** Master behavioral patterns — the largest and most impactful category.

**Start with the most practical:**
- [ ] 📁 `03-behavioral-patterns/08-strategy/` ⭐ Easy
- [ ] 📁 `03-behavioral-patterns/06-observer/` ⭐⭐ Must-know!
- [ ] 📁 `03-behavioral-patterns/02-command/` ⭐⭐ Medium
- [ ] 📁 `03-behavioral-patterns/07-state/` ⭐⭐ Medium
- [ ] 📁 `03-behavioral-patterns/03-iterator/` ⭐ Easy

**Then tackle the rest:**
- [ ] 📁 `03-behavioral-patterns/09-template-method/`
- [ ] 📁 `03-behavioral-patterns/01-chain-of-responsibility/`
- [ ] 📁 `03-behavioral-patterns/04-mediator/`
- [ ] 📁 `03-behavioral-patterns/05-memento/`
- [ ] 📁 `03-behavioral-patterns/10-visitor/` ⭐⭐⭐ Hardest

### ✅ Milestone Check
> Build a mini-project that uses Observer + Strategy + Command (e.g., a text editor or game).

---

## 🔴 Phase 4: Mastery (Days 13–15)

> **Goal:** Learn modern JS/TS-specific patterns, architectural patterns, and anti-patterns.

**Modern Patterns (JS/TS specific):**
- [ ] 📁 `04-modern-patterns/01-module/`
- [ ] 📁 `04-modern-patterns/02-revealing-module/`
- [ ] 📁 `04-modern-patterns/03-pub-sub/`
- [ ] 📁 `04-modern-patterns/04-middleware/`
- [ ] 📁 `04-modern-patterns/05-dependency-injection/`
- [ ] 📁 `04-modern-patterns/06-repository/`

**Architectural Patterns:**
- [ ] 📁 `05-architectural-patterns/01-mvc/`
- [ ] 📁 `05-architectural-patterns/02-mvvm/`
- [ ] 📁 `05-architectural-patterns/03-event-driven/`

**Anti-Patterns (what NOT to do):**
- [ ] 📁 `06-anti-patterns/01-god-object/`
- [ ] 📁 `06-anti-patterns/02-spaghetti-code/`
- [ ] 📁 `06-anti-patterns/03-callback-hell/`

### ✅ Final Milestone
> You should now be able to:
> 1. Identify patterns in existing codebases (libraries, frameworks)
> 2. Choose the right pattern for a given problem
> 3. Implement any of the 23 GoF patterns from memory
> 4. Explain the trade-offs of each pattern

---

## 🎯 How to Get the Most Out of This Repo

### 1. Read → Run → Modify
```bash
# Step 1: Read the README for each pattern
# Step 2: Run the TypeScript implementation
npx ts-node 01-creational-patterns/01-singleton/singleton.ts

# Step 3: Modify it! Break it! Add features!
# This is how you truly learn.
```

### 2. Draw It Out
For each pattern, try drawing the UML diagram from memory. If you can sketch the relationships between classes, you understand the pattern.

### 3. Real-World Spotting
As you learn each pattern, look for it in codebases you use:
- **React** → Observer (state updates), Strategy (render props)
- **Express** → Chain of Responsibility (middleware), Decorator (route handlers)
- **Redux** → Command (actions), Observer (store subscribers), Middleware

### 4. Implement From Scratch
After reading the provided implementation, close the file and try to implement the pattern from memory with a **different** example.

### 5. Combine Patterns
Real software uses multiple patterns together. Try combining:
- **Singleton + Factory** → Singleton factory for database connections
- **Observer + Mediator** → Chat application
- **Strategy + Template Method** → Configurable data processing pipelines
- **Decorator + Composite** → Rich text editor

---

## 📚 Recommended Reading

| Resource | Type | Level |
|----------|------|-------|
| [Refactoring Guru](https://refactoring.guru/design-patterns) | Website | All |
| Design Patterns (GoF Book) | Book | Advanced |
| Head First Design Patterns | Book | Beginner |
| [patterns.dev](https://www.patterns.dev/) | Website | Intermediate |
| [Source Making](https://sourcemaking.com/design_patterns) | Website | Intermediate |

---

**Happy coding! 🚀 Remember: Don't force patterns — use them when they naturally fit the problem.**
