export {};

/**
 * ============================================================
 * 🎯 ABSTRACT FACTORY PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Create families of related objects (UI themes)
 *         without specifying concrete classes.
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/03-abstract-factory/abstract-factory.ts
 * ============================================================
 */

// ─────────────────────────────────────────────
// 📦 Abstract Products
// ─────────────────────────────────────────────

interface Button {
  render(): string;
  onClick(handler: string): string;
}

interface Checkbox {
  render(): string;
  toggle(): string;
}

interface TextInput {
  render(): string;
  focus(): string;
}

// ─────────────────────────────────────────────
// 📦 Dark Theme Products
// ─────────────────────────────────────────────

class DarkButton implements Button {
  render(): string {
    return "🔲 [Dark Button] — bg:#1a1a2e, text:#ffffff";
  }
  onClick(handler: string): string {
    return `  ⚡ Dark button clicked → ${handler}`;
  }
}

class DarkCheckbox implements Checkbox {
  render(): string {
    return "🔲 [Dark Checkbox] — bg:#16213e, border:#0f3460";
  }
  toggle(): string {
    return "  ✅ Dark checkbox toggled";
  }
}

class DarkTextInput implements TextInput {
  render(): string {
    return "🔲 [Dark Input] — bg:#0f3460, text:#e94560";
  }
  focus(): string {
    return "  🔦 Dark input focused — glow:#e94560";
  }
}

// ─────────────────────────────────────────────
// 📦 Light Theme Products
// ─────────────────────────────────────────────

class LightButton implements Button {
  render(): string {
    return "⬜ [Light Button] — bg:#ffffff, text:#333333";
  }
  onClick(handler: string): string {
    return `  ⚡ Light button clicked → ${handler}`;
  }
}

class LightCheckbox implements Checkbox {
  render(): string {
    return "⬜ [Light Checkbox] — bg:#f8f9fa, border:#dee2e6";
  }
  toggle(): string {
    return "  ✅ Light checkbox toggled";
  }
}

class LightTextInput implements TextInput {
  render(): string {
    return "⬜ [Light Input] — bg:#f8f9fa, text:#333333";
  }
  focus(): string {
    return "  🔦 Light input focused — glow:#007bff";
  }
}

// ─────────────────────────────────────────────
// 📦 Abstract Factory
// ─────────────────────────────────────────────

interface UIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
  createTextInput(): TextInput;
}

class DarkThemeFactory implements UIFactory {
  createButton(): Button {
    return new DarkButton();
  }
  createCheckbox(): Checkbox {
    return new DarkCheckbox();
  }
  createTextInput(): TextInput {
    return new DarkTextInput();
  }
}

class LightThemeFactory implements UIFactory {
  createButton(): Button {
    return new LightButton();
  }
  createCheckbox(): Checkbox {
    return new LightCheckbox();
  }
  createTextInput(): TextInput {
    return new LightTextInput();
  }
}

// ─────────────────────────────────────────────
// 📦 Client Code — Works with ANY factory
// ─────────────────────────────────────────────

function renderForm(factory: UIFactory): void {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  const input = factory.createTextInput();

  console.log("  📋 Rendering form:");
  console.log(`    ${input.render()}`);
  console.log(`    ${checkbox.render()}`);
  console.log(`    ${button.render()}`);
  console.log();
  console.log("  🖱️  Interactions:");
  console.log(`    ${input.focus()}`);
  console.log(`    ${checkbox.toggle()}`);
  console.log(`    ${button.onClick("submitForm()")}`);
}

// ─────────────────────────────────────────────
// ▶️ DEMO
// ─────────────────────────────────────────────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 ABSTRACT FACTORY PATTERN             ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("🌙 DARK THEME:");
console.log("─────────────────────────────────────────────");
renderForm(new DarkThemeFactory());

console.log("\n☀️  LIGHT THEME:");
console.log("─────────────────────────────────────────────");
renderForm(new LightThemeFactory());

console.log("\n💡 KEY POINTS:");
console.log("  • Factory guarantees all products match the same theme");
console.log("  • Client code is decoupled from concrete product classes");
console.log("  • Adding a new theme = new factory + new product set\n");
