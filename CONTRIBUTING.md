# 🤝 Contributing to Learn Design Patterns

Thank you for your interest in contributing! This project aims to be the **best design patterns resource** for JavaScript/TypeScript developers, and every contribution helps us get closer to that goal.

---

## 📋 How to Contribute

### 1. Adding a New Pattern

Each pattern follows a consistent structure. Create a new folder inside the appropriate category:

```
XX-category/
└── NN-pattern-name/
    ├── README.md              # Explanation (see template below)
    ├── pattern-name.ts        # Clean TypeScript implementation
    ├── pattern-name.js        # Plain JavaScript version
    └── real-world-example.ts  # Practical, production-like example
```

### 2. Pattern README Template

Every pattern `README.md` should include:

```markdown
# 🎯 Pattern Name

> One-line description of the pattern's intent.

## 📐 Structure (UML)
<!-- Mermaid class diagram -->

## 💡 Concept
Explain the core idea in simple terms.

## ✅ When to Use
- Bullet points of ideal use cases

## ❌ When NOT to Use
- Bullet points of anti-use-cases

## 🔗 Related Patterns
- Links to related pattern folders

## 📚 Further Reading
- External links, books, articles
```

### 3. Improving Existing Patterns

- Fix typos or improve explanations
- Add alternative implementations
- Add more real-world examples
- Improve code comments

---

## 🛠️ Development Setup

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/Learn-Design-Patterns.git
cd Learn-Design-Patterns

# Install dependencies
npm install

# Run a TypeScript pattern
npx ts-node 01-creational-patterns/01-singleton/singleton.ts

# Run a JavaScript pattern
node 01-creational-patterns/01-singleton/singleton.js

# Type-check all files
npm run typecheck
```

---

## 📏 Code Style Guidelines

1. **Keep it simple** — These are learning examples. Favor clarity over cleverness.
2. **Comment generously** — Explain the "why", not just the "what".
3. **Use meaningful names** — `PaymentProcessor`, not `PP` or `Handler1`.
4. **Console output** — Every file should produce clear, labeled console output when run.
5. **TypeScript strict mode** — All `.ts` files must compile with `strict: true`.

---

## 🔄 Pull Request Process

1. Fork the repository
2. Create a feature branch (`git checkout -b add-observer-pattern`)
3. Make your changes
4. Ensure TypeScript compiles (`npm run typecheck`)
5. Test that your examples run correctly
6. Submit a Pull Request with a clear description

---

## 💬 Questions?

Open an issue if you're unsure about anything. We're happy to help!

---

**Thank you for making this resource better for millions of developers!** 🌟
