let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextCtor =
      window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) return null;
    audioCtx = new AudioContextCtor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoundFx(kind: 'correct' | 'wrong' | 'pass' | 'victory', enabled: boolean) {
  if (!enabled) return;
  try {
    if (kind === 'correct') {
      playTone(587.33, 0.12, 'triangle', 0.08, 0);
      playTone(880, 0.18, 'triangle', 0.08, 0.07);
    } else if (kind === 'pass') {
      playTone(440, 0.1, 'sine', 0.06, 0);
      playTone(493.88, 0.1, 'sine', 0.05, 0.06);
    } else if (kind === 'wrong') {
      playTone(246.94, 0.14, 'sawtooth', 0.045, 0);
      playTone(196, 0.2, 'sawtooth', 0.04, 0.08);
    } else if (kind === 'victory') {
      playTone(523.25, 0.12, 'triangle', 0.08, 0);
      playTone(659.25, 0.12, 'triangle', 0.08, 0.09);
      playTone(783.99, 0.14, 'triangle', 0.08, 0.18);
      playTone(1046.5, 0.28, 'triangle', 0.09, 0.27);
    }
  } catch {
    // Ignore audio context autoplay blocks
  }
}
