export {};

/**
 * ============================================================
 * 🎯 DEPENDENCY INJECTION PATTERN — Service Container
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/05-dependency-injection/dependency-injection.ts
 * ============================================================
 */

// ─── Interfaces (abstractions) ─────

interface Logger {
  log(message: string): void;
}

interface Database {
  query(sql: string): string;
}

interface EmailSender {
  send(to: string, subject: string): string;
}

// ─── Concrete Implementations ─────

class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`  📝 [ConsoleLogger] ${message}`);
  }
}

class FileLogger implements Logger {
  log(message: string): void {
    console.log(`  📁 [FileLogger] → file.log: ${message}`);
  }
}

class PostgresDatabase implements Database {
  query(sql: string): string {
    return `🐘 Postgres result for: ${sql}`;
  }
}

class MockDatabase implements Database {
  query(sql: string): string {
    return `🧪 Mock result for: ${sql}`;
  }
}

class SMTPEmailSender implements EmailSender {
  send(to: string, subject: string): string {
    return `📧 Email sent to ${to}: "${subject}"`;
  }
}

// ─── Service that depends on abstractions ─────

class UserService {
  // Dependencies are INJECTED via constructor
  constructor(
    private logger: Logger,
    private db: Database,
    private emailSender: EmailSender
  ) {}

  createUser(name: string, email: string): void {
    this.logger.log(`Creating user: ${name}`);
    const result = this.db.query(`INSERT INTO users VALUES ('${name}', '${email}')`);
    console.log(`  ${result}`);
    const emailResult = this.emailSender.send(email, "Welcome!");
    console.log(`  ${emailResult}`);
    this.logger.log("User created successfully");
  }
}

// ─── Simple DI Container ─────

class DIContainer {
  private services = new Map<string, unknown>();

  register<T>(name: string, instance: T): void {
    this.services.set(name, instance);
  }

  resolve<T>(name: string): T {
    const service = this.services.get(name);
    if (!service) throw new Error(`Service "${name}" not registered`);
    return service as T;
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 DEPENDENCY INJECTION                 ║");
console.log("╚══════════════════════════════════════════════╝\n");

// --- Production configuration ---
console.log("1️⃣  Production (real services):");
console.log("─────────────────────────────────────────────");
const container = new DIContainer();
container.register("logger", new ConsoleLogger());
container.register("database", new PostgresDatabase());
container.register("email", new SMTPEmailSender());

const prodService = new UserService(
  container.resolve<Logger>("logger"),
  container.resolve<Database>("database"),
  container.resolve<EmailSender>("email")
);
prodService.createUser("Alice", "alice@example.com");

// --- Test configuration (swap to mocks!) ---
console.log("\n2️⃣  Testing (mock services):");
console.log("─────────────────────────────────────────────");
const testContainer = new DIContainer();
testContainer.register("logger", new FileLogger());
testContainer.register("database", new MockDatabase());
testContainer.register("email", new SMTPEmailSender());

const testService = new UserService(
  testContainer.resolve<Logger>("logger"),
  testContainer.resolve<Database>("database"),
  testContainer.resolve<EmailSender>("email")
);
testService.createUser("TestUser", "test@example.com");

console.log("\n💡 Same UserService code works with different implementations!");
console.log("   Swap real DB for mock in tests — zero code changes.\n");
