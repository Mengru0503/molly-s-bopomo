import { ZHUYIN_MAP } from '../data/zhuyinData';

let audioCtx: AudioContext | null = null;
let currentVoiceAudio: HTMLAudioElement | null = null;
const audioCache: Record<number, HTMLAudioElement> = {};

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function unlockAudio(): void {
  const ctx = getAudioContext();
  if (ctx) {
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    const buffer = ctx.createBuffer(1, 1, 22050);
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);
    source.start(0);
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  });
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  volume = 0.14,
  delay = 0
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSoftTap(): void {
  playTone(520, 0.09, 'triangle', 0.1);
}

export function playCorrectChime(): void {
  playTone(523.25, 0.25, 'sine', 0.13, 0);
  playTone(659.25, 0.25, 'sine', 0.13, 0.08);
  playTone(783.99, 0.3, 'sine', 0.13, 0.16);
  playTone(1046.5, 0.45, 'triangle', 0.12, 0.24);
}

export function playGentleRetry(): void {
  playTone(330, 0.18, 'sine', 0.11, 0);
  playTone(293.66, 0.22, 'sine', 0.1, 0.12);
}

export function playWaterDrop(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(880, now + 0.14);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.15, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.2);
}

export function playSparkleFanfare(): void {
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5, 1318.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.35, 'triangle', 0.11, idx * 0.07);
  });
}

function getTaiwanVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang === 'zh-TW' && /Mei-Jia|美佳|Ting|Google|Yating/i.test(v.name)) ||
    voices.find((v) => v.lang === 'zh-TW') ||
    voices.find((v) => v.lang.startsWith('zh')) ||
    null
  );
}

export function stopAllVoice(): void {
  if (currentVoiceAudio) {
    currentVoiceAudio.pause();
    currentVoiceAudio.currentTime = 0;
    currentVoiceAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakText(text: string, rate = 0.88): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-TW';
    utter.rate = rate;
    utter.pitch = 1.06;
    const voice = getTaiwanVoice();
    if (voice) utter.voice = voice;
    window.speechSynthesis.speak(utter);
  } catch {
    // Ignore unsupported environments
  }
}

/**
 * Play official Taiwan MOE standard human recording for a single Zhuyin symbol.
 * Automatically falls back to zh-TW TTS if audio file is unavailable.
 */
export function speakZhuyin(symbol: string, includeWord = false): void {
  const item = ZHUYIN_MAP[symbol];
  if (!item) return;

  stopAllVoice();

  const moeIdx = item.moeIndex;
  const playWordAfter = () => {
    if (includeWord && item.word) {
      speakText(item.word, 0.86);
    }
  };

  try {
    let audio = audioCache[moeIdx];
    if (!audio) {
      audio = new Audio(`./audio/zhuyin/F${moeIdx}.WAV`);
      audio.preload = 'auto';
      audioCache[moeIdx] = audio;
    }
    audio.currentTime = 0;
    audio.volume = 1.0;
    currentVoiceAudio = audio;

    audio.onended = () => {
      if (currentVoiceAudio === audio) {
        currentVoiceAudio = null;
        playWordAfter();
      }
    };

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Fallback to zh-TW TTS if audio file failed or blocked
        speakText(includeWord && item.word ? `${item.ttsPhonetic}，${item.word}` : item.ttsPhonetic, 0.85);
      });
    }
  } catch {
    speakText(includeWord && item.word ? `${item.ttsPhonetic}，${item.word}` : item.ttsPhonetic, 0.85);
  }
}
