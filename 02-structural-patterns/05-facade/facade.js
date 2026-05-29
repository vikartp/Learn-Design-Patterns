/**
 * 🎯 FACADE — JavaScript Version
 * 🏃 RUN: node 02-structural-patterns/05-facade/facade.js
 */
class TV { turnOn() { return "📺 TV ON"; } turnOff() { return "📺 TV OFF"; } }
class SoundSystem { turnOn() { return "🔊 Sound ON"; } turnOff() { return "🔊 Sound OFF"; } setVolume(v) { return `🔊 Volume: ${v}`; } }
class StreamingPlayer { play(m) { return `🎬 Playing: "${m}"`; } stop() { return "🎬 Stopped"; } }
class SmartLights { dim(l) { return `💡 Lights: ${l}%`; } turnOn() { return "💡 Lights ON"; } }

class HomeTheaterFacade {
  constructor() { this.tv = new TV(); this.sound = new SoundSystem(); this.player = new StreamingPlayer(); this.lights = new SmartLights(); }
  watchMovie(movie) {
    console.log("  🎬 Starting movie night...");
    [this.lights.dim(15), this.tv.turnOn(), this.sound.turnOn(), this.sound.setVolume(50), this.player.play(movie)].forEach(s => console.log(`  ${s}`));
  }
  endMovie() {
    console.log("\n  🛑 Shutting down...");
    [this.player.stop(), this.sound.turnOff(), this.tv.turnOff(), this.lights.turnOn()].forEach(s => console.log(`  ${s}`));
  }
}

console.log("╔══════════════════════════════════════════════╗");
console.log("║     🎯 FACADE (JavaScript)                  ║");
console.log("╚══════════════════════════════════════════════╝\n");
const theater = new HomeTheaterFacade();
theater.watchMovie("Inception");
theater.endMovie();
console.log();
