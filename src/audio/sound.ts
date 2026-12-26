export type SoundEffect = 'flag' | 'unflag' | 'reveal' | 'win' | 'lose';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;

  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }

  if (audioCtx.state === 'suspended') {
    void audioCtx.resume();
  }

  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  options: {
    freq: number;
    duration: number;
    type: OscillatorType;
    volume?: number;
    delay?: number;
  }
) {
  const { freq, duration, type, volume = 0.06, delay = 0 } = options;
  const startTime = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

export function playSound(effect: SoundEffect, enabled: boolean): void {
  if (!enabled) return;

  const ctx = getAudioContext();
  if (!ctx) return;

  switch (effect) {
    case 'flag':
      playTone(ctx, { freq: 560, duration: 0.06, type: 'triangle' });
      break;
    case 'unflag':
      playTone(ctx, { freq: 360, duration: 0.06, type: 'triangle' });
      break;
    case 'reveal':
      playTone(ctx, { freq: 720, duration: 0.045, type: 'sine', volume: 0.045 });
      break;
    case 'win':
      playTone(ctx, { freq: 523.25, duration: 0.1, type: 'triangle', delay: 0 });
      playTone(ctx, { freq: 659.25, duration: 0.1, type: 'triangle', delay: 0.09 });
      playTone(ctx, { freq: 783.99, duration: 0.22, type: 'triangle', delay: 0.18 });
      break;
    case 'lose':
      playTone(ctx, { freq: 180, duration: 0.18, type: 'sawtooth', volume: 0.07, delay: 0 });
      playTone(ctx, { freq: 110, duration: 0.28, type: 'sawtooth', volume: 0.07, delay: 0.12 });
      break;
  }
}

export function playBeep(enabled: boolean, event: 'flag' | 'reveal' | 'boom' | 'win'): void {
  if (!enabled) return;
  void event;
}
