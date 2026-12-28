export type SoundEffect =
  | "tick"
  | "click"
  | "toggleOn"
  | "toggleOff"
  | "pop"
  | "open"
  | "close"
  | "success"
  | "keystroke"
  | "xp"
  | "mine";

class MinecraftSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private lastTickTime = -Infinity;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer) return this.noiseBuffer;
    const bufferSize = Math.floor(ctx.sampleRate * 0.08);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  public observeReady(onChange: (ready: boolean) => void) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const update = () => onChange(ctx.state === "running");
    ctx.addEventListener("statechange", update);
    update();
    return () => ctx.removeEventListener("statechange", update);
  }

  public unlock() {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state === "running") return ctx;

    // Don't queue hover sounds to play all at once on the first click.
    if (window.navigator.userActivation?.isActive === false) return null;
    ctx.resume().catch(() => {});
    return ctx;
  }

  /** Play a gentle pentatonic Minecraft Note Block harp pitch (0..5+) */
  public playNote(step = 0) {
    const ctx = this.unlock();
    if (!ctx) return;
    const now = ctx.currentTime;
    // C major pentatonic scale ascending from C5
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66];
    const freq = scale[Math.abs(step) % scale.length];

    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmGain = ctx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    harmGain.gain.setValueAtTime(0.001, now);
    harmGain.gain.linearRampToValueAtTime(0.018, now + 0.008);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    osc.connect(gain);
    harmonic.connect(harmGain);
    gain.connect(ctx.destination);
    harmGain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + 0.3);
    harmonic.stop(now + 0.16);
  }

  public play(effect: SoundEffect) {
    const ctx = this.unlock();
    if (!ctx) return;

    const now = ctx.currentTime;

    switch (effect) {
      case "tick": {
        // Subtle wooden inventory hover click
        if (now - this.lastTickTime < 0.05) return;
        this.lastTickTime = now;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(760, now);
        osc.frequency.exponentialRampToValueAtTime(420, now + 0.018);
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.025);
        break;
      }

      case "click": {
        // Classic Minecraft stone/wood GUI click detent
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(290, now);
        osc.frequency.exponentialRampToValueAtTime(110, now + 0.028);
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1400, now);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.036);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.04);

        const snap = ctx.createBufferSource();
        snap.buffer = this.getNoiseBuffer(ctx);
        const band = ctx.createBiquadFilter();
        band.type = "bandpass";
        band.frequency.setValueAtTime(1900, now);
        band.Q.value = 2;
        const snapGain = ctx.createGain();
        snapGain.gain.setValueAtTime(0.03, now);
        snapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.014);
        snap.connect(band);
        band.connect(snapGain);
        snapGain.connect(ctx.destination);
        snap.start(now);
        snap.stop(now + 0.016);
        break;
      }

      case "pop": {
        // Iconic item-pickup plop/pop
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(340, now);
        osc.frequency.exponentialRampToValueAtTime(980, now + 0.065);
        gain.gain.setValueAtTime(0.075, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.095);
        break;
      }

      case "xp": {
        // Sparkling XP orb chime with slight random pitch jitter
        const jitter = 0.88 + Math.random() * 0.28;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(880 * jitter, now);
        osc.frequency.exponentialRampToValueAtTime(1320 * jitter, now + 0.09);
        gain.gain.setValueAtTime(0.055, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.17);
        break;
      }

      case "mine": {
        // Crisp soft block crunch + tiny harmonic note
        const src = ctx.createBufferSource();
        src.buffer = this.getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(820 + Math.random() * 300, now);
        filter.Q.value = 1.1;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.07);

        const osc = ctx.createOscillator();
        const g2 = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(95, now + 0.055);
        g2.gain.setValueAtTime(0.07, now);
        g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
        osc.connect(g2);
        g2.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.065);
        break;
      }

      case "toggleOn": {
        // Note block chime ascending (daylight)
        [523.25, 659.25].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.055);
          gain.gain.setValueAtTime(0.065, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.14);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.15);
        });
        break;
      }

      case "toggleOff": {
        // Soft descending nightfall note block
        [440, 329.63].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, now + i * 0.055);
          gain.gain.setValueAtTime(0.06, now + i * 0.055);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.055 + 0.14);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + i * 0.055);
          osc.stop(now + i * 0.055 + 0.15);
        });
        break;
      }

      case "open": {
        // Wooden chest lid pop
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(480, now + 0.09);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.13);
        break;
      }

      case "close": {
        // Chest lid close
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(400, now);
        osc.frequency.exponentialRampToValueAtTime(160, now + 0.085);
        gain.gain.setValueAtTime(0.045, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.11);
        break;
      }

      case "success": {
        // Classic XP Level-Up arpeggio (C5 E5 G5 B5 C6)
        const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
        notes.forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const start = now + i * 0.055;
          osc.type = "triangle";
          osc.frequency.setValueAtTime(freq, start);
          gain.gain.setValueAtTime(0.06, start);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.36);
        });
        break;
      }

      case "keystroke": {
        const jitter = 0.9 + Math.random() * 0.2;
        const src = ctx.createBufferSource();
        src.buffer = this.getNoiseBuffer(ctx);
        const filter = ctx.createBiquadFilter();
        filter.type = "bandpass";
        filter.frequency.setValueAtTime(1500 * jitter, now);
        filter.Q.value = 1.8;
        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.025, now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.02);
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(now);
        src.stop(now + 0.024);
        break;
      }
    }
  }
}

export const soundEngine = new MinecraftSoundEngine();
