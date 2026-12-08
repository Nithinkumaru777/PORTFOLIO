/**
 * Procedural WebAudio chiptune synthesizer for BYTE: ONE SHOT.
 * Muted until the player presses a key; M toggles mute at any time.
 */
export class ChiptuneSound {
  private ctx: AudioContext | null = null;
  private muted = true;
  private unlocked = false;

  isMuted(): boolean {
    return this.muted;
  }

  /** Unlock audio on first user gesture and unmute automatically unless user explicitly muted. */
  unlockOnGesture(): boolean {
    if (this.unlocked) return !this.muted;
    this.unlocked = true;
    this.muted = false;
    this.ensureCtx();
    return !this.muted;
  }

  toggleMute(): boolean {
    this.unlocked = true;
    this.muted = !this.muted;
    if (!this.muted) this.ensureCtx();
    return this.muted;
  }

  setMuted(m: boolean): void {
    this.unlocked = true;
    this.muted = m;
    if (!m) this.ensureCtx();
  }

  private ensureCtx(): AudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AC) return null;
        this.ctx = new AC();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(freq: number, dur: number, type: OscillatorType = 'square', vol = 0.08, slideTo?: number, delay = 0): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), now + dur);
      }
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.01);
    } catch {
      // Ignore WebAudio errors in headless/restricted environments
    }
  }

  private noise(dur: number, vol = 0.07): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(vol, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      src.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {
      // Ignore WebAudio errors
    }
  }

  playStart(): void {
    this.tone(330, 0.08, 'square', 0.07, undefined, 0);
    this.tone(440, 0.08, 'square', 0.07, undefined, 0.07);
    this.tone(660, 0.14, 'square', 0.08, undefined, 0.14);
  }

  playJump(): void {
    this.tone(240, 0.12, 'square', 0.06, 560);
  }

  playHit(): void {
    this.tone(220, 0.06, 'sawtooth', 0.08, 90);
    this.noise(0.06, 0.06);
  }

  playSwing(): void {
    this.tone(420, 0.05, 'triangle', 0.05, 180);
  }

  playZap(): void {
    this.tone(880, 0.09, 'sawtooth', 0.09, 260, 0);
    this.tone(1120, 0.11, 'square', 0.08, 340, 0.05);
    this.noise(0.12, 0.08);
  }

  playCookie(): void {
    this.tone(587, 0.06, 'square', 0.06, undefined, 0);
    this.tone(880, 0.1, 'square', 0.07, undefined, 0.05);
  }

  playHurt(): void {
    this.tone(160, 0.14, 'sawtooth', 0.09, 65);
    this.noise(0.1, 0.08);
  }

  playPause(): void {
    this.tone(520, 0.05, 'square', 0.05, undefined, 0);
    this.tone(390, 0.07, 'square', 0.05, undefined, 0.05);
  }

  playStageClear(): void {
    [392, 523, 659, 784].forEach((f, i) => this.tone(f, 0.1, 'square', 0.07, undefined, i * 0.08));
  }

  playVictory(): void {
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) =>
      this.tone(f, i === 5 ? 0.28 : 0.09, 'square', 0.08, undefined, i * 0.09)
    );
  }

  playGameOver(): void {
    [392, 349, 311, 261].forEach((f, i) => this.tone(f, 0.14, 'sawtooth', 0.07, undefined, i * 0.12));
  }
}
