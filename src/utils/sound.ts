// Lightweight dependency-free Web Audio API helper (disabled by default)

class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleSound(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playBeep(880, 0.05, 'sine');
    }
    return this.enabled;
  }

  public playBeep(freq = 660, duration = 0.07, type: OscillatorType = 'sine', volume = 0.05): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  public playClick(): void {
    this.playBeep(1120, 0.03, 'triangle', 0.04);
  }

  public playKeypress(): void {
    this.playBeep(520 + Math.random() * 140, 0.02, 'square', 0.015);
  }

  public playSuccess(): void {
    if (!this.enabled) return;
    this.playBeep(523.25, 0.08, 'sine', 0.05);
    setTimeout(() => this.playBeep(659.25, 0.08, 'sine', 0.05), 75);
    setTimeout(() => this.playBeep(783.99, 0.14, 'sine', 0.06), 150);
  }

  public playScanner(): void {
    if (!this.enabled) return;
    this.playBeep(940, 0.06, 'sine', 0.04);
    setTimeout(() => this.playBeep(1320, 0.09, 'sine', 0.04), 70);
  }

  public playGlitch(): void {
    if (!this.enabled) return;
    this.playBeep(180, 0.07, 'sawtooth', 0.04);
    setTimeout(() => this.playBeep(320, 0.05, 'square', 0.035), 45);
    setTimeout(() => this.playBeep(120, 0.12, 'sawtooth', 0.04), 95);
  }

  public playHeartbeat(): void {
    if (!this.enabled) return;
    this.playBeep(88, 0.07, 'sine', 0.08);
    setTimeout(() => this.playBeep(64, 0.09, 'sine', 0.06), 110);
  }
}

export const soundFX = new SoundEngine();
