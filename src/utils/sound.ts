class SoundEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;

  setEnabled(value: boolean): void {
    this.enabled = value;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  private getContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.14,
    delay = 0
  ): void {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick(): void {
    this.playTone(540, 0.06, 'triangle', 0.08);
  }

  playEnqueue(): void {
    this.playTone(440, 0.07, 'sine', 0.07);
    this.playTone(587, 0.09, 'sine', 0.07, 0.06);
  }

  playTicketSold(): void {
    this.playTone(523.25, 0.1, 'triangle', 0.14, 0);
    this.playTone(659.25, 0.1, 'triangle', 0.14, 0.08);
    this.playTone(783.99, 0.18, 'triangle', 0.16, 0.16);
  }

  playWrongAnswer(): void {
    this.playTone(220, 0.14, 'sawtooth', 0.11, 0);
    this.playTone(175, 0.18, 'sawtooth', 0.11, 0.1);
  }

  playAngryLeave(): void {
    this.playTone(300, 0.14, 'square', 0.1, 0);
    this.playTone(210, 0.16, 'square', 0.1, 0.12);
    this.playTone(130, 0.25, 'sawtooth', 0.12, 0.24);
  }

  playVictory(): void {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.18, 'triangle', 0.14, idx * 0.11);
    });
  }

  playGameOver(): void {
    const notes = [392, 349.23, 311.13, 261.63];
    notes.forEach((n, idx) => {
      this.playTone(n, 0.24, 'sawtooth', 0.1, idx * 0.15);
    });
  }
}

export const soundEngine = new SoundEngine();
