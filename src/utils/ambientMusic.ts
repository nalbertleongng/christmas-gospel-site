/**
 * Gentle, original Web Audio API Christmas music-box & warm ambient pad.
 * - Muted by default; starts only on explicit user interaction.
 * - Zero external audio files required, 100% copyright-free original melody.
 */
class ChristmasAmbientPlayer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: number | null = null;
  private step = 0;
  private playing = false;

  // Original peaceful 3/4 winter lullaby in C major / A minor (frequencies in Hz)
  private readonly melody: (number | null)[] = [
    523.25, 659.25, 783.99, 659.25, 587.33, 523.25,
    440.00, 523.25, 659.25, 587.33, null,   493.88,
    523.25, 659.25, 783.99, 880.00, 783.99, 659.25,
    587.33, 523.25, 493.88, 523.25, null,   null,
  ];

  private readonly bass: (number | null)[] = [
    130.81, null, null, 196.00, null, null,
    110.00, null, null, 146.83, null, null,
    174.61, null, null, 130.81, null, null,
    146.83, null, 196.00, 130.81, null, null,
  ];

  public isPlaying(): boolean {
    return this.playing;
  }

  public toggle(): boolean {
    if (this.playing) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  public start(): void {
    if (this.playing) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    this.masterGain?.gain.cancelScheduledValues(now);
    this.masterGain?.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain?.gain.exponentialRampToValueAtTime(0.18, now + 1.2);

    this.playing = true;
    this.scheduleNote();
    this.timer = window.setInterval(() => this.scheduleNote(), 760);
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  private scheduleNote(): void {
    if (!this.ctx || !this.masterGain || !this.playing) return;
    const now = this.ctx.currentTime;
    const idx = this.step % this.melody.length;
    const note = this.melody[idx];
    const bassNote = this.bass[idx];

    if (note) {
      // Soft celesta / music-box bell tone
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const env = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(note, now);
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(note * 2, now);

      const overGain = this.ctx.createGain();
      overGain.gain.setValueAtTime(0.12, now);

      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(0.32, now + 0.04);
      env.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);

      osc.connect(env);
      overtone.connect(overGain);
      overGain.connect(env);
      env.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 2.2);
      overtone.stop(now + 2.2);
    }

    if (bassNote) {
      // Warm low pad
      const pad = this.ctx.createOscillator();
      const padEnv = this.ctx.createGain();
      pad.type = 'sine';
      pad.frequency.setValueAtTime(bassNote, now);

      padEnv.gain.setValueAtTime(0.0001, now);
      padEnv.gain.linearRampToValueAtTime(0.24, now + 0.35);
      padEnv.gain.exponentialRampToValueAtTime(0.0008, now + 2.5);

      pad.connect(padEnv);
      padEnv.connect(this.masterGain);
      pad.start(now);
      pad.stop(now + 2.6);
    }

    this.step += 1;
  }
}

export const ambientMusic = new ChristmasAmbientPlayer();
