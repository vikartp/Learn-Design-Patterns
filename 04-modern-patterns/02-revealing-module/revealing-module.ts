export {};

/**
 * ============================================================
 * 🎯 REVEALING MODULE PATTERN
 * ============================================================
 *
 * The Revealing Module Pattern is a cleaner variation of the
 * Module pattern. All logic is written as private, and only
 * the desired parts are "revealed" via the return statement.
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/02-revealing-module/revealing-module.ts
 * ============================================================
 */

// ─── Revealing Module via IIFE ─────

const Validator = (() => {
  // ALL functions are private first
  function isEmail(value: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function isMinLength(value: string, min: number): boolean {
    return value.length >= min;
  }

  function isMaxLength(value: string, max: number): boolean {
    return value.length <= max;
  }

  function isRequired(value: string): boolean {
    return value.trim().length > 0;
  }

  function isStrongPassword(value: string): boolean {
    return (
      isMinLength(value, 8) &&
      /[A-Z]/.test(value) &&
      /[a-z]/.test(value) &&
      /[0-9]/.test(value) &&
      /[^A-Za-z0-9]/.test(value)
    );
  }

  function validateField(
    name: string,
    value: string,
    rules: Array<(v: string) => boolean>
  ): { valid: boolean; field: string } {
    const valid = rules.every((rule) => rule(value));
    return { valid, field: name };
  }

  // REVEAL only the public API
  return {
    isEmail,
    isRequired,
    isStrongPassword,
    validateField,
    // isMinLength and isMaxLength are kept private!
  };
})();

// ─── Revealing Module via Class (TypeScript) ─────

class APIClient {
  private baseUrl: string;
  private headers: Record<string, string>;

  constructor(baseUrl: string, apiKey: string) {
    this.baseUrl = baseUrl;
    this.headers = {
      "Content-Type": "application/json",
      "X-API-Key": apiKey,
    };
  }

  // Private helpers — not part of the public interface
  private buildUrl(endpoint: string): string {
    return `${this.baseUrl}${endpoint}`;
  }

  private formatResponse(data: unknown): string {
    return JSON.stringify(data, null, 2);
  }

  // PUBLIC API — only these are "revealed"
  get(endpoint: string): string {
    const url = this.buildUrl(endpoint);
    return `📥 GET ${url} → ${this.formatResponse({ status: 200, data: [] })}`;
  }

  post(endpoint: string, body: Record<string, unknown>): string {
    const url = this.buildUrl(endpoint);
    return `📤 POST ${url} → ${this.formatResponse({ status: 201, created: body })}`;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 REVEALING MODULE PATTERN             ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("1️⃣  Validator Module (IIFE):");
console.log("─────────────────────────────────────────────");
console.log(`  isEmail("alice@test.com"): ${Validator.isEmail("alice@test.com")}`);
console.log(`  isEmail("not-email"): ${Validator.isEmail("not-email")}`);
console.log(`  isRequired(""): ${Validator.isRequired("")}`);
console.log(`  isStrongPassword("Abc123!@"): ${Validator.isStrongPassword("Abc123!@")}`);
console.log(`  isStrongPassword("weak"): ${Validator.isStrongPassword("weak")}`);

const result = Validator.validateField("email", "alice@test.com", [
  Validator.isRequired,
  Validator.isEmail,
]);
console.log(`  validateField: ${JSON.stringify(result)}`);
// Validator.isMinLength — NOT accessible! It's private.

console.log("\n2️⃣  API Client Module (Class):");
console.log("─────────────────────────────────────────────");
const api = new APIClient("https://api.example.com", "sk-12345");
console.log(`  ${api.get("/users")}`);
console.log(`  ${api.post("/users", { name: "Alice" })}\n`);

console.log("💡 All logic is private. Only chosen functions are 'revealed'.");
console.log("   This gives you a clean, predictable public API.\n");
