// Procedurally generated paper-rustle + stamp-thunk sounds via Web Audio API.
// No audio files needed — everything is synthesized on the fly.

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function makeNoiseBuffer(audio: AudioContext, seconds: number): AudioBuffer {
  const sampleRate = audio.sampleRate;
  const buffer = audio.createBuffer(1, Math.floor(sampleRate * seconds), sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/**
 * Paper rustle: a series of short, band-passed noise bursts with
 * irregular envelopes so it flutters like a sheet of paper.
 */
export function playPaperRustle(volume = 0.5): void {
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  const bursts = 7 + Math.floor(Math.random() * 4);
  for (let i = 0; i < bursts; i++) {
    const start = now + i * (0.045 + Math.random() * 0.05);
    const dur = 0.05 + Math.random() * 0.09;

    const src = audio.createBufferSource();
    src.buffer = makeNoiseBuffer(audio, dur + 0.02);

    const bandpass = audio.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1400 + Math.random() * 3200;
    bandpass.Q.value = 0.9 + Math.random() * 1.4;

    const highpass = audio.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.value = 700;

    const gain = audio.createGain();
    const peak = (volume / bursts) * (0.7 + Math.random() * 0.9);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + dur * 0.3);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

    src.connect(highpass);
    highpass.connect(bandpass);
    bandpass.connect(gain);
    gain.connect(audio.destination);
    src.start(start);
    src.stop(start + dur + 0.05);
  }
}

/**
 * Rubber-stamp thunk: a low percussive thump plus a slap of paper.
 */
export function playStampThunk(volume = 0.6): void {
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;

  // Low thump
  const osc = audio.createOscillator();
  const oscGain = audio.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(160, now);
  osc.frequency.exponentialRampToValueAtTime(48, now + 0.14);
  oscGain.gain.setValueAtTime(volume * 0.9, now);
  oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
  osc.connect(oscGain);
  oscGain.connect(audio.destination);
  osc.start(now);
  osc.stop(now + 0.25);

  // Slap of paper hitting the desk
  const src = audio.createBufferSource();
  const dur = 0.12;
  src.buffer = makeNoiseBuffer(audio, dur);
  const bandpass = audio.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 900;
  bandpass.Q.value = 0.8;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume * 0.7, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  src.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(audio.destination);
  src.start(now);
  src.stop(now + dur + 0.02);
}

/**
 * Tiny click for flips / pins.
 */
export function playFlipTick(volume = 0.25): void {
  const audio = getCtx();
  if (!audio) return;
  const now = audio.currentTime;
  const src = audio.createBufferSource();
  const dur = 0.06;
  src.buffer = makeNoiseBuffer(audio, dur);
  const bandpass = audio.createBiquadFilter();
  bandpass.type = 'bandpass';
  bandpass.frequency.value = 2600 + Math.random() * 1200;
  bandpass.Q.value = 2.5;
  const gain = audio.createGain();
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  src.connect(bandpass);
  bandpass.connect(gain);
  gain.connect(audio.destination);
  src.start(now);
  src.stop(now + dur + 0.01);
}
