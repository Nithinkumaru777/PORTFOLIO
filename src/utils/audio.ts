// Next-Gen High-Tech Synthesizer & Audio Engine with Master Channel, Analyser & Procedural Cyber Drone
import { shaderConfig } from './shaderConfig';

class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private bands = { low: 0, mid: 0, high: 0 }; // reused every frame — no per-frame GC
  private isMuted: boolean = false;

  // Ambient Drone Nodes
  private droneGain: GainNode | null = null;
  private droneFilter: BiquadFilterNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private isDroneRunning: boolean = false;

  // Black Hole dynamic synth nodes
  private blackHoleOsc: OscillatorNode | null = null;
  private blackHoleGain: GainNode | null = null;
  private blackHoleFilter: BiquadFilterNode | null = null;

  // Arp cooldown tracker
  private lastArpTime: number = 0;
  private arpIndex: number = 0;
  private readonly PENTATONIC = [220, 261.63, 293.66, 329.63, 392.0, 440, 523.25, 587.33]; // A minor pentatonic

  constructor() {
    // Lazy initialized on first user gesture
  }

  public initContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();

      // Master signal chain: MasterGain -> Compressor -> Analyser -> Destination
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.85, this.ctx.currentTime);

      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-18, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(12, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.15, this.ctx.currentTime);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.8;
      this.freqData = new Uint8Array(this.analyser.frequencyBinCount);

      this.masterGain.connect(this.compressor);
      this.compressor.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    return this.ctx;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.85,
        this.ctx.currentTime,
        0.05
      );
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  /**
   * Reads the real-time frequency spectrum without GC allocations.
   * Splits into normalized { low, mid, high } bands (0.0 to 1.0).
   */
  public getAudioBands(): { low: number; mid: number; high: number } {
    if (!this.analyser || !this.freqData || this.isMuted) {
      this.bands.low = this.bands.mid = this.bands.high = 0;
      return this.bands;
    }

    this.analyser.getByteFrequencyData(this.freqData);

    // low: bins 1..8 (~30Hz .. 350Hz)
    let sumLow = 0;
    for (let i = 1; i <= 8; i++) sumLow += this.freqData[i];
    const low = Math.min(sumLow / (8 * 255), 1);

    // mid: bins 9..32 (~350Hz .. 2500Hz)
    let sumMid = 0;
    for (let i = 9; i <= 32; i++) sumMid += this.freqData[i];
    const mid = Math.min(sumMid / (24 * 255), 1);

    // high: bins 33..80 (~2500Hz .. 7000Hz)
    let sumHigh = 0;
    for (let i = 33; i <= 80; i++) sumHigh += this.freqData[i];
    const high = Math.min(sumHigh / (48 * 255), 1);

    this.bands.low = low;
    this.bands.mid = mid;
    this.bands.high = high;
    return this.bands;
  }

  // --- Ambient Cyberpunk Generative Drone ---
  public startAmbientDrone(): void {
    if (this.isDroneRunning || this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime;
      this.droneGain = ctx.createGain();
      this.droneGain.gain.setValueAtTime(0.001, now);
      this.droneGain.gain.exponentialRampToValueAtTime(0.065, now + 2.5);

      this.droneFilter = ctx.createBiquadFilter();
      this.droneFilter.type = 'lowpass';
      this.droneFilter.frequency.setValueAtTime(260, now);
      this.droneFilter.Q.setValueAtTime(3.5, now);

      this.droneGain.connect(this.droneFilter);
      this.droneFilter.connect(this.masterGain);

      // Deep resonant sub-chord: D1 (36.71Hz), A1 (55Hz), F2 (87.31Hz)
      const freqs = [36.71, 55.0, 87.31];
      this.droneOscs = [];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'sine' : 'sawtooth';
        osc.frequency.setValueAtTime(freq, now);
        // Subtle detune for lush analog warmth
        osc.detune.setValueAtTime((idx - 1) * 6, now);
        osc.connect(this.droneGain!);
        osc.start(now);
        this.droneOscs.push(osc);
      });

      this.isDroneRunning = true;
      shaderConfig.ambientDroneEnabled = true;
    } catch {
      // silent
    }
  }

  public stopAmbientDrone(): void {
    if (!this.isDroneRunning) return;
    if (this.ctx && this.droneGain) {
      try {
        const now = this.ctx.currentTime;
        this.droneGain.gain.setTargetAtTime(0.0001, now, 0.4);
        setTimeout(() => {
          this.droneOscs.forEach((osc) => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {
              // ignore
            }
          });
          this.droneOscs = [];
          this.isDroneRunning = false;
          shaderConfig.ambientDroneEnabled = false;
        }, 800);
      } catch {
        this.isDroneRunning = false;
      }
    } else {
      this.isDroneRunning = false;
    }
  }

  public toggleDrone(): boolean {
    if (this.isDroneRunning) {
      this.stopAmbientDrone();
      return false;
    } else {
      this.startAmbientDrone();
      return true;
    }
  }

  public isDroneActive(): boolean {
    return this.isDroneRunning;
  }

  // --- Scroll-Velocity Driven Generative Pentatonic Arp ---
  public triggerScrollArp(velocity: number): void {
    if (this.isMuted || Math.abs(velocity) < 180) return;
    const ctx = this.initContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    if (now - this.lastArpTime < 0.12) return;
    this.lastArpTime = now;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      const noteFreq = this.PENTATONIC[this.arpIndex % this.PENTATONIC.length];
      this.arpIndex++;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(noteFreq, now);

      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.35);
    } catch {
      // silent
    }
  }

  // --- Black Hole Accretion Drone Sweep ---
  public setBlackHoleCharge(charge: number): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    if (charge > 0.05) {
      if (!this.blackHoleOsc) {
        this.blackHoleOsc = ctx.createOscillator();
        this.blackHoleGain = ctx.createGain();
        this.blackHoleFilter = ctx.createBiquadFilter();

        this.blackHoleOsc.type = 'sawtooth';
        this.blackHoleOsc.frequency.setValueAtTime(45, now);

        this.blackHoleFilter.type = 'lowpass';
        this.blackHoleFilter.frequency.setValueAtTime(120, now);
        this.blackHoleFilter.Q.setValueAtTime(6.0, now);

        this.blackHoleGain.gain.setValueAtTime(0.001, now);

        this.blackHoleOsc.connect(this.blackHoleFilter);
        this.blackHoleFilter.connect(this.blackHoleGain);
        this.blackHoleGain.connect(this.masterGain);

        this.blackHoleOsc.start(now);
      }

      const targetFreq = 45 + charge * 240;
      const targetFilter = 120 + charge * 2200;
      const targetGain = 0.02 + charge * 0.08;

      this.blackHoleOsc.frequency.setTargetAtTime(targetFreq, now, 0.08);
      this.blackHoleFilter!.frequency.setTargetAtTime(targetFilter, now, 0.08);
      this.blackHoleGain!.gain.setTargetAtTime(targetGain, now, 0.08);
    } else if (this.blackHoleOsc) {
      this.blackHoleGain?.gain.setTargetAtTime(0.0001, now, 0.05);
      setTimeout(() => {
        try {
          this.blackHoleOsc?.stop();
          this.blackHoleOsc?.disconnect();
          this.blackHoleOsc = null;
        } catch {
          this.blackHoleOsc = null;
        }
      }, 100);
    }
  }

  // --- Supernova Explosion Audio: 808 Sub Drop + White Noise Whoosh ---
  public playSupernova(): void {
    if (this.isMuted) return;
    const ctx = this.initContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime;

      // 1. 808 Sub-bass drop
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.85);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 1.2);

      // 2. High-frequency sparkle chime
      [880, 1320, 1760, 2640].forEach((freq, idx) => {
        const ping = ctx.createOscillator();
        const pingGain = ctx.createGain();
        ping.type = 'triangle';
        ping.frequency.setValueAtTime(freq, now + idx * 0.03);
        pingGain.gain.setValueAtTime(0.035, now + idx * 0.03);
        pingGain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.03 + 0.45);
        ping.connect(pingGain);
        pingGain.connect(this.masterGain!);
        ping.start(now + idx * 0.03);
        ping.stop(now + idx * 0.03 + 0.45);
      });
    } catch {
      // silent
    }
  }

  // --- Tactile Micro-Interactions ---
  public playHover(): void {
    if (this.isMuted) return;
    try {
      const ctx = this.initContext();
      if (!ctx || !this.masterGain) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(850, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1350, ctx.currentTime + 0.035);

      gain.gain.setValueAtTime(0.015, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(ctx.currentTime + 0.035);
    } catch {
      // silent
    }
  }

  public playClick(): void {
    if (this.isMuted) return;
    try {
      const ctx = this.initContext();
      if (!ctx || !this.masterGain) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(560, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(170, ctx.currentTime + 0.06);

      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(ctx.currentTime + 0.06);
    } catch {
      // silent
    }
  }

  public playLaunch(): void {
    if (this.isMuted) return;
    try {
      const ctx = this.initContext();
      if (!ctx || !this.masterGain) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(980, ctx.currentTime + 0.16);

      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      osc.stop(ctx.currentTime + 0.18);
    } catch {
      // silent
    }
  }

  public playBoot(): void {
    if (this.isMuted) return;
    try {
      const ctx = this.initContext();
      if (!ctx || !this.masterGain) return;
      const now = ctx.currentTime;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(280, now);
      filter.frequency.exponentialRampToValueAtTime(3800, now + 1.2);
      filter.connect(this.masterGain);

      const bootGain = ctx.createGain();
      bootGain.gain.setValueAtTime(0.001, now);
      bootGain.gain.exponentialRampToValueAtTime(0.12, now + 0.35);
      bootGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      bootGain.connect(filter);

      const freqs = [110, 164.81, 246.94, 329.63];
      freqs.forEach((freq, idx) => {
        [-7, 7].forEach((cents) => {
          if (!this.ctx) return;
          const osc = this.ctx.createOscillator();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + idx * 0.04);
          osc.detune.setValueAtTime(cents, now);
          osc.connect(bootGain);
          osc.start(now + idx * 0.04);
          osc.stop(now + 2.5);
        });
      });
    } catch {
      // silent
    }
  }
}

export const soundFx = new AudioManager();
