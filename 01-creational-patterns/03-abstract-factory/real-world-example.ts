export {};

/**
 * ============================================================
 * 🎯 ABSTRACT FACTORY — Real-World: Cross-Platform UI Kit
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 01-creational-patterns/03-abstract-factory/real-world-example.ts
 * ============================================================
 */

interface UIButton { render(): string; click(): string; }
interface UIModal { open(): string; close(): string; }
interface UIToast { show(msg: string): string; }

// Web UI
class WebButton implements UIButton {
  render() { return "🌐 <button class='btn-primary'>Click Me</button>"; }
  click() { return "  🖱️  Web button click event dispatched"; }
}
class WebModal implements UIModal {
  open() { return "🌐 <div class='modal show'>Modal opened</div>"; }
  close() { return "  ❌ Web modal closed via DOM"; }
}
class WebToast implements UIToast {
  show(msg: string) { return `🌐 <div class='toast'>${msg}</div>`; }
}

// Mobile UI
class MobileButton implements UIButton {
  render() { return "📱 UIButton(title: 'Click Me', style: .filled)"; }
  click() { return "  👆 Mobile button tap handler triggered"; }
}
class MobileModal implements UIModal {
  open() { return "📱 UIAlertController(style: .alert) presented"; }
  close() { return "  ❌ Mobile modal dismissed"; }
}
class MobileToast implements UIToast {
  show(msg: string) { return `📱 Toast.makeText("${msg}").show()`; }
}

// Factory interface
interface UIKitFactory {
  createButton(): UIButton;
  createModal(): UIModal;
  createToast(): UIToast;
}

class WebUIFactory implements UIKitFactory {
  createButton() { return new WebButton(); }
  createModal() { return new WebModal(); }
  createToast() { return new WebToast(); }
}

class MobileUIFactory implements UIKitFactory {
  createButton() { return new MobileButton(); }
  createModal() { return new MobileModal(); }
  createToast() { return new MobileToast(); }
}

// App works with any UI kit
function buildApp(factory: UIKitFactory): void {
  const button = factory.createButton();
  const modal = factory.createModal();
  const toast = factory.createToast();

  console.log(`  ${button.render()}`);
  console.log(`  ${button.click()}`);
  console.log(`  ${modal.open()}`);
  console.log(`  ${toast.show("Operation successful!")}`);
  console.log(`  ${modal.close()}`);
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  🎯 ABSTRACT FACTORY — Cross-Platform UI     ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("🌐 WEB APPLICATION:");
console.log("─────────────────────────────────────────────");
buildApp(new WebUIFactory());

console.log("\n📱 MOBILE APPLICATION:");
console.log("─────────────────────────────────────────────");
buildApp(new MobileUIFactory());
console.log();
