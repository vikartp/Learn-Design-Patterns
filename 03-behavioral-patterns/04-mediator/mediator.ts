export {};

/**
 * ============================================================
 * 🎯 MEDIATOR PATTERN — Chat Room
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 03-behavioral-patterns/04-mediator/mediator.ts
 * ============================================================
 */

interface ChatMediator {
  sendMessage(message: string, sender: ChatUser): void;
  addUser(user: ChatUser): void;
}

class ChatUser {
  constructor(public name: string, private mediator: ChatMediator) {
    mediator.addUser(this);
  }

  send(message: string): void {
    console.log(`  📤 ${this.name} sends: "${message}"`);
    this.mediator.sendMessage(message, this);
  }

  receive(message: string, from: string): void {
    console.log(`  📥 ${this.name} received from ${from}: "${message}"`);
  }
}

class ChatRoom implements ChatMediator {
  private users: ChatUser[] = [];

  addUser(user: ChatUser): void {
    this.users.push(user);
    console.log(`  ➕ ${user.name} joined the chat`);
  }

  sendMessage(message: string, sender: ChatUser): void {
    // Broadcast to everyone except the sender
    for (const user of this.users) {
      if (user !== sender) {
        user.receive(message, sender.name);
      }
    }
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 MEDIATOR PATTERN — Chat Room          ║");
console.log("╚══════════════════════════════════════════════╝\n");

const chatRoom = new ChatRoom();
const alice = new ChatUser("Alice", chatRoom);
const bob = new ChatUser("Bob", chatRoom);
const charlie = new ChatUser("Charlie", chatRoom);

console.log();
alice.send("Hey everyone! 👋");
console.log();
bob.send("Hi Alice! How are you?");
console.log();

console.log("💡 Users don't reference each other directly.");
console.log("   The ChatRoom mediator handles all communication.\n");
