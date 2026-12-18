import { computeEffectiveTypingGainScale } from './musicPlayerLogic';
import { computeKeystrokeAcoustics } from './typewriterLogic';

/**
 * Web Audio subtle keyboard sound synthesizer synchronized with TypewriterText.
 * Respects browser autoplay restrictions: unlocks cleanly on genuine user gestures
 * and stops emitting immediately when disabled or typing ends.
 */
class TypingAudioEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private bgmAudible = false;
  private stepCounter = 0;
  private lastTickMs = 0;
  private listenersArmed = false;
  private hasGesture = false;

  private armListeners() {
    if (typeof window === 'undefined' || this.listenersArmed) return;
    this.listenersArmed = true;

    const unlock = () => {
      this.hasGesture = true;
      const ctx = this.ensureContext();
      if (ctx && ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      if (ctx && ctx.state === 'running') {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
        window.removeEventListener('touchend', unlock);
      }
    };

    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    window.addEventListener('touchend', unlock, { passive: true });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    this.armListeners();
    if (!this.hasGesture && !this.ctx) return null;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.buildNoiseBuffer(this.ctx);
    }

    return this.ctx;
  }

  private buildNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.035);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      // Crisp exponential decay micro-impulse
      const decay = Math.exp(-i / (ctx.sampleRate * 0.006));
      data[i] = (Math.random() * 2 - 1) * decay;
    }
    return buffer;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (next) {
      this.armListeners();
      if (this.hasGesture) {
        const ctx = this.ensureContext();
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      }
    }
  }

  public setBgmAudible(audible: boolean) {
    this.bgmAudible = audible;
  }

  public unlockFromGesture() {
    this.hasGesture = true;
    const ctx = this.ensureContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public playKeystroke(grapheme: string) {
    if (!this.enabled) return;

    const nowMs = performance.now();
    if (nowMs - this.lastTickMs < 36) return;

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;

    const params = computeKeystrokeAcoustics(grapheme, this.stepCounter);
    if (!params) return;

    const scale = computeEffectiveTypingGainScale(this.bgmAudible);
    const scaledGain = params.gain * scale;

    this.lastTickMs = nowMs;
    this.stepCounter += 1;

    const t = ctx.currentTime;

    if (this.noiseBuffer) {
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(params.filterHz, t);
      filter.Q.setValueAtTime(2.6, t);

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(scaledGain, t);
      gainNode.gain.exponentialRampToValueAtTime(0.0005, t + params.durationSec);

      src.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(ctx.destination);
      src.start(t);
      src.stop(t + params.durationSec + 0.004);
    }

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(params.pitchHz, t);
    osc.frequency.exponentialRampToValueAtTime(68, t + 0.02);

    const thumpGain = ctx.createGain();
    thumpGain.gain.setValueAtTime(scaledGain * 0.45, t);
    thumpGain.gain.exponentialRampToValueAtTime(0.0004, t + 0.022);

    osc.connect(thumpGain);
    thumpGain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.024);
  }
}

export const typingAudio = new TypingAudioEngine();
