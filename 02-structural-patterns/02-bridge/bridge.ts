export {};

/**
 * ============================================================
 * 🎯 BRIDGE PATTERN — TypeScript Implementation
 * ============================================================
 *
 * Intent: Separate an abstraction (Notification urgency) from its
 *         implementation (delivery channel) so both can vary.
 *
 * Without Bridge: UrgentEmail, UrgentSMS, RegularEmail, RegularSMS... class explosion!
 * With Bridge:    Urgency × Channel — compose at runtime.
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/02-bridge/bridge.ts
 * ============================================================
 */

// ─── Implementation hierarchy (Channel) ─────

interface MessageChannel {
  sendMessage(title: string, body: string): string;
}

class EmailChannel implements MessageChannel {
  sendMessage(title: string, body: string): string {
    return `📧 Email — Subject: "${title}" | Body: "${body}"`;
  }
}

class SMSChannel implements MessageChannel {
  sendMessage(title: string, body: string): string {
    return `📱 SMS — "${title}: ${body}"`;
  }
}

class SlackChannel implements MessageChannel {
  sendMessage(title: string, body: string): string {
    return `💬 Slack — #alerts: *${title}* — ${body}`;
  }
}

// ─── Abstraction hierarchy (Notification urgency) ─────

abstract class Notification {
  protected channel: MessageChannel;

  constructor(channel: MessageChannel) {
    this.channel = channel;
  }

  abstract send(title: string, message: string): void;
}

class RegularNotification extends Notification {
  send(title: string, message: string): void {
    console.log(`  [REGULAR] ${this.channel.sendMessage(title, message)}`);
  }
}

class UrgentNotification extends Notification {
  send(title: string, message: string): void {
    const urgentTitle = `🚨 URGENT: ${title}`;
    const urgentBody = `⚠️ ${message} — IMMEDIATE ACTION REQUIRED`;
    console.log(`  [URGENT] ${this.channel.sendMessage(urgentTitle, urgentBody)}`);
  }
}

class ScheduledNotification extends Notification {
  constructor(channel: MessageChannel, private scheduledTime: string) {
    super(channel);
  }

  send(title: string, message: string): void {
    console.log(`  [SCHEDULED @ ${this.scheduledTime}] ${this.channel.sendMessage(title, message)}`);
  }
}

// ─── Demo ─────

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 BRIDGE PATTERN                       ║");
console.log("╚══════════════════════════════════════════════╝\n");

console.log("  Without Bridge: 3 urgencies × 3 channels = 9 classes 😱");
console.log("  With Bridge:    3 urgencies + 3 channels = 6 classes 🎉\n");

const channels = [new EmailChannel(), new SMSChannel(), new SlackChannel()];

console.log("📬 Regular notifications:");
console.log("─────────────────────────────────────────────");
for (const ch of channels) {
  new RegularNotification(ch).send("Server Update", "v2.1 deployed");
}

console.log("\n🚨 Urgent notifications:");
console.log("─────────────────────────────────────────────");
for (const ch of channels) {
  new UrgentNotification(ch).send("Server Down", "Production is offline");
}

console.log("\n⏰ Scheduled notifications:");
console.log("─────────────────────────────────────────────");
new ScheduledNotification(new EmailChannel(), "09:00 AM").send("Daily Report", "Metrics attached");
new ScheduledNotification(new SlackChannel(), "05:00 PM").send("Standup Reminder", "Join the call");
console.log();
