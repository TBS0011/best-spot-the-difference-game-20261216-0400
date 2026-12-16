// Tiny WebAudio chimes (no assets, no autoplay) and a defensive save file.

let audioContext = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(frequency, start, duration, type = 'sine', gain = 0.08) {
  const oscillator = audioContext.createOscillator();
  const envelope = audioContext.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(gain, start);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope).connect(audioContext.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.02);
}

export function playSound(kind, combo = 1) {
  if (muted) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    const now = audioContext.currentTime;
    if (kind === 'find') {
      const lift = Math.min(combo, 8) * 35;
      tone(660 + lift, now, 0.22);
      tone(990 + lift, now + 0.07, 0.28);
      tone(1320 + lift, now + 0.14, 0.34, 'triangle', 0.05);
    } else if (kind === 'miss') {
      tone(170, now, 0.16, 'triangle', 0.055);
      tone(132, now + 0.06, 0.18, 'triangle', 0.045);
    } else if (kind === 'hint') {
      tone(880, now, 0.18, 'sine', 0.05);
      tone(1174, now + 0.1, 0.24, 'sine', 0.045);
    } else if (kind === 'win') {
      [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, now + i * 0.11, 0.5, 'triangle', 0.07));
    } else {
      tone(440, now, 0.08, 'sine', 0.035);
    }
  } catch {
    // Sound is decoration; a blocked audio context must never stop the hunt.
  }
}

const SAVE_KEY = 'moonlit-menagerie-v2';

export function loadProgress() {
  const fresh = { unlocked: 1, rooms: {}, muted: false, mode: 'timed' };
  try {
    const parsed = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!parsed || typeof parsed !== 'object') return fresh;
    return {
      unlocked: Math.min(4, Math.max(1, Number(parsed.unlocked) || 1)),
      rooms: parsed.rooms && typeof parsed.rooms === 'object' ? parsed.rooms : {},
      muted: Boolean(parsed.muted),
      mode: parsed.mode === 'cozy' ? 'cozy' : 'timed',
    };
  } catch {
    return fresh;
  }
}

export function saveProgress(progress) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(progress)); } catch { /* private mode */ }
}
