/**
 * 🎯 ABSTRACT FACTORY PATTERN — JavaScript Version
 * 🏃 RUN: node 01-creational-patterns/03-abstract-factory/abstract-factory.js
 */

// Dark theme products
class DarkButton {
  render() { return "🔲 [Dark Button] — bg:#1a1a2e"; }
  onClick(handler) { return `  ⚡ Dark button → ${handler}`; }
}

class DarkCheckbox {
  render() { return "🔲 [Dark Checkbox] — bg:#16213e"; }
  toggle() { return "  ✅ Dark checkbox toggled"; }
}

// Light theme products
class LightButton {
  render() { return "⬜ [Light Button] — bg:#ffffff"; }
  onClick(handler) { return `  ⚡ Light button → ${handler}`; }
}

class LightCheckbox {
  render() { return "⬜ [Light Checkbox] — bg:#f8f9fa"; }
  toggle() { return "  ✅ Light checkbox toggled"; }
}

// Factories
class DarkThemeFactory {
  createButton() { return new DarkButton(); }
  createCheckbox() { return new DarkCheckbox(); }
}

class LightThemeFactory {
  createButton() { return new LightButton(); }
  createCheckbox() { return new LightCheckbox(); }
}

// Client code
function renderForm(factory) {
  const button = factory.createButton();
  const checkbox = factory.createCheckbox();
  console.log(`    ${checkbox.render()}`);
  console.log(`    ${button.render()}`);
  console.log(`    ${checkbox.toggle()}`);
  console.log(`    ${button.onClick("submit()")}`);
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  🎯 ABSTRACT FACTORY (JavaScript)           ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("  🌙 Dark Theme:");
renderForm(new DarkThemeFactory());
console.log("\n  ☀️  Light Theme:");
renderForm(new LightThemeFactory());
console.log();
