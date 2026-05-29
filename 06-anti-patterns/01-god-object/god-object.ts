export {};

/**
 * ============================================================
 * ⚠️  GOD OBJECT ANTI-PATTERN — And How to Fix It
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 06-anti-patterns/01-god-object/god-object.ts
 * ============================================================
 */

// ─── ❌ THE ANTI-PATTERN: God Object ─────
// This class does EVERYTHING: user management, auth, email,
// logging, and database. It has too many reasons to change.

class GodObject {
  private users: Array<{ id: string; name: string; email: string }> = [];

  // User management
  createUser(name: string, email: string): void {
    const id = `usr_${this.users.length + 1}`;
    this.users.push({ id, name, email });
    this.logAction(`Created user ${name}`);
    this.sendEmail(email, "Welcome!", `Hello ${name}!`);
    this.saveToDatabase("users", { id, name, email });
    this.trackAnalytics("user_created", { userId: id });
  }

  // Authentication (shouldn't be here!)
  authenticate(email: string, _password: string): boolean {
    this.logAction(`Auth attempt for ${email}`);
    return this.users.some((u) => u.email === email);
  }

  // Email (shouldn't be here!)
  sendEmail(to: string, subject: string, body: string): void {
    console.log(`  📧 Sending to ${to}: "${subject}" — ${body}`);
  }

  // Logging (shouldn't be here!)
  logAction(action: string): void {
    console.log(`  📝 [LOG] ${action}`);
  }

  // Database (shouldn't be here!)
  saveToDatabase(table: string, data: Record<string, unknown>): void {
    console.log(`  💾 Saving to ${table}: ${JSON.stringify(data)}`);
  }

  // Analytics (shouldn't be here!)
  trackAnalytics(event: string, data: Record<string, unknown>): void {
    console.log(`  📊 Tracking: ${event} — ${JSON.stringify(data)}`);
  }
}

// ─── ✅ THE FIX: Single Responsibility Principle ─────
// Split into focused classes, each with ONE job.

class UserRepository {
  private users: Array<{ id: string; name: string; email: string }> = [];

  save(user: { id: string; name: string; email: string }): void {
    this.users.push(user);
    console.log(`  💾 [UserRepo] Saved: ${user.name}`);
  }

  findByEmail(email: string) {
    return this.users.find((u) => u.email === email);
  }
}

class EmailService2 {
  send(to: string, subject: string, body: string): void {
    console.log(`  📧 [EmailService] To: ${to} — "${subject}"`);
  }
}

class LoggerService {
  log(action: string): void {
    console.log(`  📝 [Logger] ${action}`);
  }
}

class AnalyticsTracker {
  track(event: string, data: Record<string, unknown>): void {
    console.log(`  📊 [Analytics] ${event}`);
  }
}

// Orchestrator — coordinates but doesn't DO everything
class UserService {
  constructor(
    private repo: UserRepository,
    private email: EmailService2,
    private logger: LoggerService,
    private analytics: AnalyticsTracker
  ) {}

  createUser(name: string, email: string): void {
    const id = `usr_${Date.now()}`;
    this.repo.save({ id, name, email });
    this.logger.log(`Created user ${name}`);
    this.email.send(email, "Welcome!", `Hello ${name}!`);
    this.analytics.track("user_created", { userId: id });
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║  ⚠️  GOD OBJECT — Anti-Pattern & Fix         ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("❌ GOD OBJECT (one class does everything):");
console.log("─────────────────────────────────────────────");
const god = new GodObject();
god.createUser("Alice", "alice@example.com");

console.log("\n✅ FIXED (each class has ONE responsibility):");
console.log("─────────────────────────────────────────────");
const service = new UserService(
  new UserRepository(),
  new EmailService2(),
  new LoggerService(),
  new AnalyticsTracker()
);
service.createUser("Bob", "bob@example.com");

console.log("\n💡 Split the God Object into focused, testable classes.");
console.log("   Each class has ONE reason to change.\n");
