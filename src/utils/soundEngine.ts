export type SoundEffectType = 'tap' | 'confirm' | 'achieve' | 'successTone' | 'milestone';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private lastPlayedTime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public play(type: SoundEffectType, enabled: boolean): void {
    if (!enabled) return;

    const nowMs = performance.now();
    // Prevent overlapping sounds from rapid repeated clicks
    if (nowMs - this.lastPlayedTime < 80) return;
    this.lastPlayedTime = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;

    if (type === 'tap') {
      this.playTone(ctx, t, 520, 340, 0.045, 0.045, 'triangle');
      return;
    }

    if (type === 'confirm') {
      this.playTone(ctx, t, 523.25, 523.25, 0.07, 0.05, 'sine');
      this.playTone(ctx, t + 0.06, 659.25, 659.25, 0.09, 0.05, 'sine');
      return;
    }

    if (type === 'achieve') {
      this.playTone(ctx, t, 523.25, 523.25, 0.065, 0.045, 'sine');
      this.playTone(ctx, t + 0.055, 659.25, 659.25, 0.065, 0.045, 'sine');
      this.playTone(ctx, t + 0.11, 783.99, 783.99, 0.11, 0.05, 'sine');
      return;
    }

    if (type === 'successTone') {
      this.playTone(ctx, t, 440, 440, 0.08, 0.045, 'sine');
      this.playTone(ctx, t + 0.05, 554.37, 554.37, 0.09, 0.045, 'sine');
      this.playTone(ctx, t + 0.1, 659.25, 659.25, 0.14, 0.05, 'sine');
      return;
    }

    if (type === 'milestone') {
      this.playTone(ctx, t, 523.25, 523.25, 0.07, 0.045, 'sine');
      this.playTone(ctx, t + 0.06, 659.25, 659.25, 0.07, 0.045, 'sine');
      this.playTone(ctx, t + 0.12, 783.99, 783.99, 0.08, 0.05, 'sine');
      this.playTone(ctx, t + 0.18, 1046.5, 1046.5, 0.15, 0.05, 'sine');
    }
  }

  private playTone(
    ctx: AudioContext,
    startTime: number,
    freqStart: number,
    freqEnd: number,
    duration: number,
    peakGain: number,
    wave: OscillatorType
  ): void {
    try {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = wave;
      osc.frequency.setValueAtTime(freqStart, startTime);
      if (freqEnd !== freqStart) {
        osc.frequency.exponentialRampToValueAtTime(freqEnd, startTime + duration);
      }

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1800, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.01);
    } catch {
      // Ignore Web Audio errors on restricted devices
    }
  }
}

export const soundEngine = new SoundEngine();
