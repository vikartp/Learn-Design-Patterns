export {};

/**
 * ============================================================
 * 🎯 FACADE PATTERN — Home Theater System
 * ============================================================
 *
 * 🏃 RUN: npx ts-node 02-structural-patterns/05-facade/facade.ts
 * ============================================================
 */

// Complex subsystem classes
class TV {
  turnOn(): string { return "📺 TV turned ON"; }
  turnOff(): string { return "📺 TV turned OFF"; }
  setInput(input: string): string { return `📺 Input set to ${input}`; }
}

class SoundSystem {
  turnOn(): string { return "🔊 Sound system ON"; }
  turnOff(): string { return "🔊 Sound system OFF"; }
  setVolume(vol: number): string { return `🔊 Volume set to ${vol}`; }
  setSurroundSound(): string { return "🔊 Surround sound enabled"; }
}

class StreamingPlayer {
  turnOn(): string { return "🎬 Streaming player ON"; }
  turnOff(): string { return "🎬 Streaming player OFF"; }
  play(movie: string): string { return `🎬 Now playing: "${movie}"`; }
  pause(): string { return "🎬 Paused"; }
  stop(): string { return "🎬 Stopped"; }
}

class SmartLights {
  dim(level: number): string { return `💡 Lights dimmed to ${level}%`; }
  turnOn(): string { return "💡 Lights ON (100%)"; }
}

// FACADE — One simple interface for the entire system
class HomeTheaterFacade {
  constructor(
    private tv: TV,
    private sound: SoundSystem,
    private player: StreamingPlayer,
    private lights: SmartLights
  ) {}

  watchMovie(movie: string): void {
    console.log("  🎬 Starting movie night...\n");
    console.log(`  ${this.lights.dim(15)}`);
    console.log(`  ${this.tv.turnOn()}`);
    console.log(`  ${this.tv.setInput("HDMI1")}`);
    console.log(`  ${this.sound.turnOn()}`);
    console.log(`  ${this.sound.setSurroundSound()}`);
    console.log(`  ${this.sound.setVolume(50)}`);
    console.log(`  ${this.player.turnOn()}`);
    console.log(`  ${this.player.play(movie)}`);
    console.log("\n  🍿 Enjoy the movie!");
  }

  endMovie(): void {
    console.log("\n  🛑 Shutting down...\n");
    console.log(`  ${this.player.stop()}`);
    console.log(`  ${this.player.turnOff()}`);
    console.log(`  ${this.sound.turnOff()}`);
    console.log(`  ${this.tv.turnOff()}`);
    console.log(`  ${this.lights.turnOn()}`);
    console.log("\n  ✅ Everything is off. Good night!");
  }
}

// ▶️ DEMO
console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FACADE PATTERN                       ║");
console.log("╚══════════════════════════════════════════════╝\n");

// Without facade: you'd call 8+ methods manually
// With facade: ONE call does everything!
const theater = new HomeTheaterFacade(
  new TV(), new SoundSystem(), new StreamingPlayer(), new SmartLights()
);

theater.watchMovie("The Matrix");
theater.endMovie();
console.log();
