"use client";

interface WorkshopAudioState {
  audioCtx: AudioContext | null;
  musicBusGain: GainNode | null;
  musicIntervalId: ReturnType<typeof setInterval> | null;
  musicIsPlaying: boolean;
  nextNoteTime: number;
  currentStep: number;
  speechTimeoutId: ReturnType<typeof setTimeout> | null;
  duckRestoreTimeoutId: ReturnType<typeof setTimeout> | null;
  cachedVoices: SpeechSynthesisVoice[];
  voicesListenerBound: boolean;
  musicDesired: boolean;
  pausedByBackground: boolean;
  lifecycleListenersBound: boolean;
}

const GLOBAL_AUDIO_KEY = "__santasWorkshopAudioState_v1";

function getState(): WorkshopAudioState {
  const g = globalThis as unknown as Record<string, WorkshopAudioState | undefined>;
  if (!g[GLOBAL_AUDIO_KEY]) {
    g[GLOBAL_AUDIO_KEY] = {
      audioCtx: null,
      musicBusGain: null,
      musicIntervalId: null,
      musicIsPlaying: false,
      nextNoteTime: 0,
      currentStep: 0,
      speechTimeoutId: null,
      duckRestoreTimeoutId: null,
      cachedVoices: [],
      voicesListenerBound: false,
      musicDesired: false,
      pausedByBackground: false,
      lifecycleListenersBound: false,
    };
  }
  return g[GLOBAL_AUDIO_KEY];
}

function warmUpVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  const st = getState();
  try {
    const synth = window.speechSynthesis;
    if (!synth) return st.cachedVoices;

    if (!st.voicesListenerBound && typeof synth.addEventListener === "function") {
      st.voicesListenerBound = true;
      synth.addEventListener("voiceschanged", () => {
        try {
          const list = synth.getVoices();
          if (Array.isArray(list) && list.length > 0) {
            st.cachedVoices = list;
          }
        } catch {
          // Ignore mobile voice enumeration errors
        }
      });
    }

    const voices = synth.getVoices();
    if (Array.isArray(voices) && voices.length > 0) {
      st.cachedVoices = voices;
    }
  } catch {
    // Ignore mobile speechSynthesis errors
  }
  return st.cachedVoices;
}

// Classic cozy Christmas melody (Jingle Bells + We Wish You a Merry Christmas)
// [melodyHz (0 = rest), bassHz (0 = rest), durationInEighths]
const CHRISTMAS_MELODY: Array<[number, number, number]> = [
  [659.25, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 196.0, 2],
  [659.25, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 196.0, 2],
  [659.25, 261.63, 1],
  [783.99, 0, 1],
  [523.25, 196.0, 1.5],
  [587.33, 0, 0.5],
  [659.25, 261.63, 4],

  [698.46, 174.61, 1],
  [698.46, 0, 1],
  [698.46, 174.61, 1.5],
  [698.46, 0, 0.5],
  [698.46, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 261.63, 1],
  [659.25, 0, 0.5],
  [659.25, 0, 0.5],
  [659.25, 196.0, 1],
  [587.33, 0, 1],
  [587.33, 196.0, 1],
  [659.25, 0, 1],
  [587.33, 196.0, 2],
  [783.99, 196.0, 2],

  [659.25, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 196.0, 2],
  [659.25, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 196.0, 2],
  [659.25, 261.63, 1],
  [783.99, 0, 1],
  [523.25, 196.0, 1.5],
  [587.33, 0, 0.5],
  [659.25, 261.63, 4],

  [698.46, 174.61, 1],
  [698.46, 0, 1],
  [698.46, 174.61, 1],
  [698.46, 0, 1],
  [698.46, 261.63, 1],
  [659.25, 0, 1],
  [659.25, 261.63, 1],
  [659.25, 0, 1],
  [783.99, 196.0, 1],
  [783.99, 0, 1],
  [698.46, 196.0, 1],
  [587.33, 0, 1],
  [523.25, 261.63, 4],

  [392.0, 196.0, 1],
  [523.25, 261.63, 1],
  [523.25, 0, 0.5],
  [587.33, 0, 0.5],
  [523.25, 0, 0.5],
  [493.88, 0, 0.5],
  [440.0, 174.61, 1],
  [440.0, 0, 1],
  [440.0, 0, 1],
  [587.33, 196.0, 1],
  [587.33, 0, 0.5],
  [659.25, 0, 0.5],
  [587.33, 0, 0.5],
  [523.25, 0, 0.5],
  [493.88, 196.0, 1],
  [392.0, 0, 1],
  [392.0, 0, 1],
  [659.25, 261.63, 1],
  [659.25, 0, 0.5],
  [698.46, 0, 0.5],
  [659.25, 0, 0.5],
  [587.33, 0, 0.5],
  [523.25, 220.0, 1],
  [440.0, 0, 1],
  [392.0, 196.0, 1],
  [440.0, 0, 1],
  [587.33, 196.0, 1],
  [493.88, 0, 1],
  [523.25, 261.63, 3],
  [0, 0, 1],
];

const EIGHTH_NOTE_SEC = 0.245;

function isPageHidden(): boolean {
  return typeof document !== "undefined" && Boolean(document.hidden);
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const st = getState();
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!st.audioCtx) {
    st.audioCtx = new AudioCtx();
    st.musicBusGain = st.audioCtx.createGain();
    st.musicBusGain.gain.setValueAtTime(1.0, st.audioCtx.currentTime);
    st.musicBusGain.connect(st.audioCtx.destination);
  } else if (!st.musicBusGain) {
    st.musicBusGain = st.audioCtx.createGain();
    st.musicBusGain.gain.setValueAtTime(1.0, st.audioCtx.currentTime);
    st.musicBusGain.connect(st.audioCtx.destination);
  }

  if (st.audioCtx.state === "suspended" && !isPageHidden()) {
    void st.audioCtx.resume().catch(() => {});
  }
  return st.audioCtx;
}

function pauseAudioForBackground(): void {
  const st = getState();
  if (st.musicIsPlaying || st.musicDesired) {
    st.pausedByBackground = true;
  }
  st.musicIsPlaying = false;

  if (st.musicIntervalId !== null) {
    clearInterval(st.musicIntervalId);
    st.musicIntervalId = null;
  }
  if (st.duckRestoreTimeoutId !== null) {
    clearTimeout(st.duckRestoreTimeoutId);
    st.duckRestoreTimeoutId = null;
  }

  if (st.audioCtx) {
    if (st.musicBusGain) {
      const now = st.audioCtx.currentTime;
      st.musicBusGain.gain.cancelScheduledValues(now);
      st.musicBusGain.gain.setValueAtTime(0.0001, now);
    }
    if (st.audioCtx.state === "running") {
      void st.audioCtx.suspend().catch(() => {});
    }
  }

  stopSantaVoice();
}

function resumeAudioFromBackground(): void {
  if (isPageHidden()) return;
  const st = getState();
  if (!st.pausedByBackground || !st.musicDesired) return;
  st.pausedByBackground = false;
  startChristmasMusic();
}

function bindBackgroundLifecycle(): void {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const st = getState();
  if (st.lifecycleListenersBound) return;
  st.lifecycleListenersBound = true;

  const handleVisibility = () => {
    if (document.hidden) {
      pauseAudioForBackground();
    } else {
      resumeAudioFromBackground();
    }
  };

  document.addEventListener("visibilitychange", handleVisibility);
  document.addEventListener("freeze", pauseAudioForBackground);
  window.addEventListener("pagehide", pauseAudioForBackground);
  window.addEventListener("pageshow", () => {
    if (!document.hidden) {
      resumeAudioFromBackground();
    }
  });

  // On mobile/touch browsers, also suspend immediately on blur (minimize/screen lock)
  if (window.matchMedia?.("(pointer: coarse)")?.matches) {
    window.addEventListener("blur", pauseAudioForBackground);
    window.addEventListener("focus", () => {
      if (!document.hidden) {
        resumeAudioFromBackground();
      }
    });
  }
}

export function unlockAudio(): boolean {
  bindBackgroundLifecycle();
  warmUpVoices();
  if (isPageHidden()) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === "suspended") {
    void ctx.resume().catch(() => {});
  }
  return ctx.state === "running";
}

function duckChristmasMusic(durationMs: number, duckLevel = 0.14): void {
  const st = getState();
  const ctx = st.audioCtx;
  const bus = st.musicBusGain;
  if (!ctx || !bus || !st.musicIsPlaying) return;

  if (st.duckRestoreTimeoutId !== null) {
    clearTimeout(st.duckRestoreTimeoutId);
    st.duckRestoreTimeoutId = null;
  }

  const now = ctx.currentTime;
  bus.gain.cancelScheduledValues(now);
  bus.gain.setValueAtTime(bus.gain.value, now);
  bus.gain.linearRampToValueAtTime(duckLevel, now + 0.08);

  st.duckRestoreTimeoutId = setTimeout(() => {
    const active = getState();
    if (!active.audioCtx || !active.musicBusGain || !active.musicIsPlaying) {
      return;
    }
    const t = active.audioCtx.currentTime;
    active.musicBusGain.gain.cancelScheduledValues(t);
    active.musicBusGain.gain.setValueAtTime(active.musicBusGain.gain.value, t);
    active.musicBusGain.gain.linearRampToValueAtTime(1.0, t + 0.45);
    active.duckRestoreTimeoutId = null;
  }, durationMs);
}

function scheduleMusicStep(
  ctx: AudioContext,
  bus: GainNode,
  melodyHz: number,
  bassHz: number,
  durSec: number,
  when: number,
): void {
  if (melodyHz > 0) {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(melodyHz, when);

    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(melodyHz * 2, when);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, when);

    gain.gain.setValueAtTime(0.0001, when);
    gain.gain.linearRampToValueAtTime(0.028, when + 0.015);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      when + Math.min(durSec * 1.12, 0.7),
    );

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(bus);

    osc.start(when);
    harmonic.start(when);
    osc.stop(when + durSec + 0.25);
    harmonic.stop(when + durSec + 0.25);
  }

  if (bassHz > 0) {
    const bassOsc = ctx.createOscillator();
    const bassGain = ctx.createGain();
    bassOsc.type = "triangle";
    bassOsc.frequency.setValueAtTime(bassHz, when);

    bassGain.gain.setValueAtTime(0.0001, when);
    bassGain.gain.linearRampToValueAtTime(0.02, when + 0.03);
    bassGain.gain.exponentialRampToValueAtTime(
      0.0001,
      when + Math.max(durSec * 1.35, 0.58),
    );

    bassOsc.connect(bassGain);
    bassGain.connect(bus);

    bassOsc.start(when);
    bassOsc.stop(when + Math.max(durSec * 1.35, 0.62));
  }
}

export function startChristmasMusic(): void {
  if (typeof window === "undefined") return;
  bindBackgroundLifecycle();
  const st = getState();
  st.musicDesired = true;

  if (isPageHidden()) {
    st.pausedByBackground = true;
    return;
  }

  const ctx = getAudioContext();
  if (!ctx || !st.musicBusGain) return;

  if (st.musicIsPlaying && st.musicIntervalId !== null) {
    if (ctx.state === "suspended") {
      void ctx.resume().catch(() => {});
    }
    return;
  }

  // Ensure any stale timer is cleared before creating the single music loop
  if (st.musicIntervalId !== null) {
    clearInterval(st.musicIntervalId);
    st.musicIntervalId = null;
  }

  st.pausedByBackground = false;
  st.musicIsPlaying = true;
  st.nextNoteTime = ctx.currentTime + 0.06;

  if (st.duckRestoreTimeoutId === null) {
    st.musicBusGain.gain.cancelScheduledValues(ctx.currentTime);
    st.musicBusGain.gain.setValueAtTime(st.musicBusGain.gain.value, ctx.currentTime);
    st.musicBusGain.gain.linearRampToValueAtTime(1.0, ctx.currentTime + 0.2);
  }

  st.musicIntervalId = setInterval(() => {
    if (isPageHidden()) {
      pauseAudioForBackground();
      return;
    }
    const active = getState();
    const activeCtx = active.audioCtx;
    const bus = active.musicBusGain;
    if (!activeCtx || !bus || !active.musicIsPlaying) return;
    if (activeCtx.state !== "running") return;

    if (active.nextNoteTime < activeCtx.currentTime - 0.05) {
      active.nextNoteTime = activeCtx.currentTime + 0.04;
    }

    let scheduledCount = 0;
    while (
      active.nextNoteTime < activeCtx.currentTime + 0.22 &&
      scheduledCount < 2
    ) {
      const [melodyHz, bassHz, eighths] =
        CHRISTMAS_MELODY[active.currentStep % CHRISTMAS_MELODY.length];
      const durSec = eighths * EIGHTH_NOTE_SEC;
      scheduleMusicStep(
        activeCtx,
        bus,
        melodyHz,
        bassHz,
        durSec,
        active.nextNoteTime,
      );
      active.nextNoteTime += durSec;
      active.currentStep = (active.currentStep + 1) % CHRISTMAS_MELODY.length;
      scheduledCount += 1;
    }
  }, 90);
}

export function stopSantaVoice(): void {
  const st = getState();
  if (st.speechTimeoutId !== null) {
    clearTimeout(st.speechTimeoutId);
    st.speechTimeoutId = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore mobile Safari/Android WebView speechSynthesis cancel errors
    }
  }
}

export function stopChristmasMusic(): void {
  const st = getState();
  st.musicDesired = false;
  st.pausedByBackground = false;
  st.musicIsPlaying = false;
  if (st.musicIntervalId !== null) {
    clearInterval(st.musicIntervalId);
    st.musicIntervalId = null;
  }
  if (st.duckRestoreTimeoutId !== null) {
    clearTimeout(st.duckRestoreTimeoutId);
    st.duckRestoreTimeoutId = null;
  }
  if (st.audioCtx && st.musicBusGain) {
    const now = st.audioCtx.currentTime;
    st.musicBusGain.gain.cancelScheduledValues(now);
    st.musicBusGain.gain.setValueAtTime(st.musicBusGain.gain.value, now);
    st.musicBusGain.gain.linearRampToValueAtTime(0.0001, now + 0.06);
  }
  stopSantaVoice();
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  gainPeak = 0.08,
  delaySeconds = 0,
  endFrequency?: number,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const start = ctx.currentTime + delaySeconds;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);
  if (endFrequency) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, start + duration);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(gainPeak, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playElfPop(turnIndex = 0, enabled = true): void {
  if (!enabled) return;
  const pitches = [523.25, 587.33, 659.25, 587.33, 698.46, 783.99];
  const base = pitches[turnIndex % pitches.length];
  playTone(base * 0.85, 0.11, "triangle", 0.055, 0, base * 1.15);
}

export function playButtonTick(enabled = true): void {
  if (!enabled) return;
  playTone(740, 0.06, "triangle", 0.04, 0, 880);
}

export function playSleighBells(enabled = true, delayOffset = 0): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const shimmerDur = 0.12;
  const noiseBuffer = ctx.createBuffer(
    1,
    Math.floor(ctx.sampleRate * shimmerDur),
    ctx.sampleRate,
  );
  const channel = noiseBuffer.getChannelData(0);
  for (let i = 0; i < channel.length; i += 1) {
    channel[i] = (Math.random() * 2 - 1) * Math.exp(-i / (channel.length * 0.3));
  }

  const bellHarmonics = [2800, 4200, 5600];
  const shakePattern = [0, 0.085, 0.17, 0.29, 0.375];

  shakePattern.forEach((shakeDelay, shakeIdx) => {
    const start = ctx.currentTime + delayOffset + shakeDelay;

    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuffer;
    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(5200 + shakeIdx * 240, start);
    hp.Q.setValueAtTime(2.2, start);
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.042, start);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, start + shimmerDur);

    noiseSrc.connect(hp);
    hp.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noiseSrc.start(start);

    bellHarmonics.forEach((freq, hIdx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      const detuneFactor = shakeIdx % 2 === 0 ? 1 : 1.035;
      osc.frequency.setValueAtTime(freq * detuneFactor, start);

      const peak = hIdx === 0 ? 0.022 : hIdx === 1 ? 0.016 : 0.01;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.16);
    });
  });
}

interface VoiceSelection {
  voice: SpeechSynthesisVoice | null;
  isConfirmedMale: boolean;
}

function selectSoftMaleVoice(
  voices: SpeechSynthesisVoice[],
): VoiceSelection {
  if (voices.length === 0) {
    return { voice: null, isConfirmedMale: false };
  }

  const englishVoices = voices.filter((v) =>
    v.lang.toLowerCase().startsWith("en"),
  );
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  // Exclude desktop and mobile (iOS / Android) default female voices
  const femalePattern =
    /\b(female|zira|hazel|susan|aria|jenny|samantha|victoria|karen|libby|sonia|natasha|michelle|emma|ava|olivia|clara|eva|catherine|heather|linda|monica|moira|tessa|fiona|veena|serena|martha|stephanie|kate|nicky|flo|shelley|kathy)\b|google us english|en[-_]us[-_]x[-_](sfg|tpf|iog)|en[-_]gb[-_]x[-_](gba|gbc|rja)/i;

  const malePreferredPatterns = [
    /\bandrew\b.*\bnatural\b|\bnatural\b.*\bandrew\b/i,
    /\bbrian\b.*\bnatural\b|\bnatural\b.*\bbrian\b/i,
    /\bguy\b.*\bnatural\b|\bnatural\b.*\bguy\b/i,
    /\bryan\b.*\bnatural\b|\bnatural\b.*\bryan\b/i,
    /google uk english male/i,
    /uk english male/i,
    /en[-_]us[-_]x[-_](tpd|iol|iom)/i,
    /en[-_]gb[-_]x[-_](rjs|gbd)/i,
    /en[-_]au[-_]x[-_](aub|aud)/i,
    /\bgeorge\b/i,
    /\bdaniel\b/i,
    /\bandrew\b/i,
    /\bbrian\b/i,
    /\bguy\b/i,
    /\bryan\b/i,
    /\bsteffan\b/i,
    /\bchristopher\b/i,
    /\beric\b/i,
    /\baaron\b/i,
    /\barthur\b/i,
    /\boliver\b/i,
    /\bgordon\b/i,
    /\breed\b/i,
    /\beddy\b/i,
    /\brocko\b/i,
    /\bfred\b/i,
    /\brishi\b/i,
    /\bgrandpa\b/i,
    /\blee\b/i,
    /\balex\b/i,
    /\bmark\b/i,
    /\bdavid\b/i,
    /\bmale\b/i,
  ];

  for (const pattern of malePreferredPatterns) {
    const match = pool.find(
      (v) => !femalePattern.test(v.name) && pattern.test(v.name),
    );
    if (match) {
      return { voice: match, isConfirmedMale: true };
    }
  }

  const nonFemaleFallback = pool.find((v) => !femalePattern.test(v.name)) ?? null;
  if (nonFemaleFallback) {
    return { voice: nonFemaleFallback, isConfirmedMale: false };
  }
  return { voice: pool[0] ?? null, isConfirmedMale: false };
}

export function playSantaVoice(enabled = true): void {
  if (!enabled) return;
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  try {
    const synth = window.speechSynthesis;
    if (!synth || typeof SpeechSynthesisUtterance === "undefined") return;

    const voices = warmUpVoices();
    const { voice: chosenVoice, isConfirmedMale } = selectSoftMaleVoice(voices);

    duckChristmasMusic(2100, 0.12);
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance("Merry Christmas!");
    // Keep exact soft male tone on desktop/confirmed male voices; warm pitch gently if mobile only has neutral/default voice
    utterance.pitch = isConfirmedMale ? 0.96 : 0.78;
    utterance.rate = isConfirmedMale ? 0.92 : 0.9;
    utterance.volume = 0.72;
    utterance.lang = chosenVoice?.lang || "en-US";

    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    let settled = false;
    const guardTimer = setTimeout(() => {
      if (!settled) {
        settled = true;
        try {
          synth.cancel();
        } catch {
          // Ignore cleanup errors
        }
      }
    }, 4500);

    const markSettled = () => {
      if (!settled) {
        settled = true;
        clearTimeout(guardTimer);
      }
    };
    utterance.onend = markSettled;
    utterance.onerror = markSettled;

    synth.speak(utterance);
  } catch {
    // Gracefully skip speech synthesis on unsupported mobile browsers
  }
}

export function playDeliveryFanfare(enabled = true, immediate = false): void {
  if (!enabled) return;

  const st = getState();
  stopSantaVoice();
  duckChristmasMusic(2300, 0.12);
  playSleighBells(true, 0);

  if (immediate) {
    // Run synchronously inside the user tap so iOS Safari / mobile Chrome never blocks TTS
    playSantaVoice(true);
    return;
  }

  st.speechTimeoutId = setTimeout(() => {
    playSantaVoice(true);
    st.speechTimeoutId = null;
  }, 440);
}

export function playUnwrapChime(enabled = true): void {
  if (!enabled) return;
  duckChristmasMusic(1100, 0.22);
  const notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
  notes.forEach((freq, idx) => {
    playTone(freq, 0.45, "sine", 0.065, idx * 0.055);
  });
}

function scheduleDoorUnlockSequence(ctx: AudioContext): void {
  const now = ctx.currentTime;
  duckChristmasMusic(1450, 0.1);

  const playLockClick = (
    offset: number,
    centerHz: number,
    thudHz: number,
    volume: number,
  ) => {
    const t = now + offset;
    const clickDur = 0.045;
    const buf = ctx.createBuffer(
      1,
      Math.floor(ctx.sampleRate * clickDur),
      ctx.sampleRate,
    );
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (data.length * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(centerHz, t);
    filter.Q.setValueAtTime(2.8, t);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(volume, t);
    nGain.gain.exponentialRampToValueAtTime(0.0001, t + clickDur);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(ctx.destination);
    noise.start(t);

    const ping = ctx.createOscillator();
    const pGain = ctx.createGain();
    ping.type = "triangle";
    ping.frequency.setValueAtTime(centerHz * 0.9, t);
    ping.frequency.exponentialRampToValueAtTime(centerHz * 0.55, t + 0.055);
    pGain.gain.setValueAtTime(volume * 0.45, t);
    pGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    ping.connect(pGain);
    pGain.connect(ctx.destination);
    ping.start(t);
    ping.stop(t + 0.065);

    const thud = ctx.createOscillator();
    const tGain = ctx.createGain();
    thud.type = "sine";
    thud.frequency.setValueAtTime(thudHz, t);
    thud.frequency.exponentialRampToValueAtTime(48, t + 0.085);
    tGain.gain.setValueAtTime(volume * 0.85, t);
    tGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    thud.connect(tGain);
    tGain.connect(ctx.destination);
    thud.start(t);
    thud.stop(t + 0.095);
  };

  playLockClick(0.0, 2900, 145, 0.14);
  playLockClick(0.11, 2100, 118, 0.19);
  playLockClick(0.22, 3300, 130, 0.12);

  const swingStart = now + 0.25;
  const swingDur = 0.85;
  const swingBuf = ctx.createBuffer(
    1,
    Math.floor(ctx.sampleRate * swingDur),
    ctx.sampleRate,
  );
  const swingData = swingBuf.getChannelData(0);
  for (let i = 0; i < swingData.length; i += 1) {
    const env = Math.sin((i / swingData.length) * Math.PI);
    swingData[i] = (Math.random() * 2 - 1) * env;
  }

  const swingSrc = ctx.createBufferSource();
  swingSrc.buffer = swingBuf;
  const swingFilter = ctx.createBiquadFilter();
  swingFilter.type = "bandpass";
  swingFilter.frequency.setValueAtTime(190, swingStart);
  swingFilter.frequency.exponentialRampToValueAtTime(760, swingStart + 0.35);
  swingFilter.frequency.exponentialRampToValueAtTime(240, swingStart + swingDur);
  swingFilter.Q.setValueAtTime(1.2, swingStart);

  const swingGain = ctx.createGain();
  swingGain.gain.setValueAtTime(0.0001, swingStart);
  swingGain.gain.linearRampToValueAtTime(0.065, swingStart + 0.2);
  swingGain.gain.exponentialRampToValueAtTime(0.0001, swingStart + swingDur);

  swingSrc.connect(swingFilter);
  swingFilter.connect(swingGain);
  swingGain.connect(ctx.destination);
  swingSrc.start(swingStart);

  const creak = ctx.createOscillator();
  const creakFilter = ctx.createBiquadFilter();
  const creakGain = ctx.createGain();
  creak.type = "sawtooth";
  creak.frequency.setValueAtTime(220, swingStart + 0.05);
  creak.frequency.linearRampToValueAtTime(265, swingStart + 0.28);
  creak.frequency.linearRampToValueAtTime(195, swingStart + 0.55);

  creakFilter.type = "bandpass";
  creakFilter.frequency.setValueAtTime(420, swingStart + 0.05);
  creakFilter.Q.setValueAtTime(4.5, swingStart + 0.05);

  creakGain.gain.setValueAtTime(0.0001, swingStart + 0.05);
  creakGain.gain.linearRampToValueAtTime(0.018, swingStart + 0.16);
  creakGain.gain.exponentialRampToValueAtTime(0.0001, swingStart + 0.58);

  creak.connect(creakFilter);
  creakFilter.connect(creakGain);
  creakGain.connect(ctx.destination);
  creak.start(swingStart + 0.05);
  creak.stop(swingStart + 0.62);

  const chimeNotes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
  chimeNotes.forEach((freq, idx) => {
    playTone(freq, 0.52, "sine", 0.048, 0.36 + idx * 0.065);
  });
  playSleighBells(true, 0.38);
}

export function playDoorEntranceChime(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "suspended") {
    void ctx
      .resume()
      .then(() => {
        scheduleDoorUnlockSequence(ctx);
      })
      .catch(() => {});
    return;
  }

  scheduleDoorUnlockSequence(ctx);
}
