export {};

/**
 * ============================================================
 * 🎯 REPOSITORY PATTERN — Data Access Abstraction
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 04-modern-patterns/06-repository/repository.ts
 * ============================================================
 */

// Entity
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// Generic Repository Interface
interface Repository<T> {
  findById(id: string): T | undefined;
  findAll(): T[];
  create(entity: T): T;
  update(id: string, entity: Partial<T>): T | undefined;
  delete(id: string): boolean;
}

// In-Memory implementation (for development/testing)
class InMemoryUserRepository implements Repository<User> {
  private store = new Map<string, User>();

  findById(id: string): User | undefined {
    return this.store.get(id);
  }

  findAll(): User[] {
    return Array.from(this.store.values());
  }

  create(user: User): User {
    this.store.set(user.id, user);
    return user;
  }

  update(id: string, data: Partial<User>): User | undefined {
    const existing = this.store.get(id);
    if (!existing) return undefined;
    const updated = { ...existing, ...data };
    this.store.set(id, updated);
    return updated;
  }

  delete(id: string): boolean {
    return this.store.delete(id);
  }

  // Domain-specific query
  findByEmail(email: string): User | undefined {
    return this.findAll().find((u) => u.email === email);
  }
}

// Service layer uses the repository abstraction
class UserRegistrationService {
  constructor(private userRepo: Repository<User>) {}

  register(name: string, email: string): User {
    const user: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      createdAt: new Date(),
    };
    return this.userRepo.create(user);
  }

  getUserProfile(id: string): string {
    const user = this.userRepo.findById(id);
    if (!user) return "User not found";
    return `👤 ${user.name} (${user.email})`;
  }

  listAllUsers(): string {
    const users = this.userRepo.findAll();
    return users.map((u) => `  👤 ${u.id}: ${u.name} <${u.email}>`).join("\n");
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 REPOSITORY PATTERN                   ║");
console.log("╚══════════════════════════════════════════════╝\n");

const repo = new InMemoryUserRepository();
const service = new UserRegistrationService(repo);

console.log("📝 Registering users:");
console.log("─────────────────────────────────────────────");
const alice = service.register("Alice", "alice@example.com");
console.log(`  ✅ Created: ${alice.id}`);
const bob = service.register("Bob", "bob@example.com");
console.log(`  ✅ Created: ${bob.id}`);
service.register("Charlie", "charlie@example.com");

console.log("\n📋 All users:");
console.log(service.listAllUsers());

console.log("\n🔍 Find by ID:");
console.log(`  ${service.getUserProfile(alice.id)}`);

console.log("\n✏️  Update Alice:");
repo.update(alice.id, { name: "Alice Johnson" });
console.log(`  ${service.getUserProfile(alice.id)}`);

console.log("\n🗑️  Delete Bob:");
console.log(`  Deleted: ${repo.delete(bob.id)}`);
console.log(`\n📋 Remaining users:`);
console.log(service.listAllUsers());

console.log("\n💡 Business logic never touches storage directly.");
console.log("   Swap InMemoryRepo for PostgresRepo — zero service changes.\n");
