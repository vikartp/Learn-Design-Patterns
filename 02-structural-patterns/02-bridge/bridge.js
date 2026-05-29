/**
 * 🎯 BRIDGE PATTERN — JavaScript Version
 * 🏃 RUN: node 02-structural-patterns/02-bridge/bridge.js
 */

class EmailChannel {
  sendMessage(title, body) { return `📧 Email — "${title}: ${body}"`; }
}

class SMSChannel {
  sendMessage(title, body) { return `📱 SMS — "${title}: ${body}"`; }
}

class RegularNotification {
  constructor(channel) { this.channel = channel; }
  send(title, msg) { console.log(`  [REGULAR] ${this.channel.sendMessage(title, msg)}`); }
}

class UrgentNotification {
  constructor(channel) { this.channel = channel; }
  send(title, msg) { console.log(`  [URGENT] ${this.channel.sendMessage("🚨 " + title, "⚠️ " + msg)}`); }
}

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 BRIDGE (JavaScript)                  ║");
console.log("╚══════════════════════════════════════════════╝\n");

new RegularNotification(new EmailChannel()).send("Update", "v2.1 deployed");
new UrgentNotification(new SMSChannel()).send("Server Down", "Production offline");
new RegularNotification(new SMSChannel()).send("Reminder", "Meeting at 3pm");
console.log();
