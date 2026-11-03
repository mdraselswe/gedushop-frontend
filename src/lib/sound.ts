"use client";

import { useSyncExternalStore } from "react";

// Game sound. Device speech voices cannot be relied on (most computers and many
// phones have no Bangla voice), so spoken words are recorded files in
// /audio and effects are synthesized, which costs no download. Browsers only
// allow sound that starts inside a tap, so every call here must come from one.

const KEY = "gedu-sound-muted";
const listeners = new Set<() => void>();
let context: AudioContext | undefined;
let voice: HTMLAudioElement | undefined;

function readMuted() {
  try {
    return localStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function useSoundMuted() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    readMuted,
    () => false,
  );
}

export function setSoundMuted(muted: boolean) {
  try {
    localStorage.setItem(KEY, muted ? "1" : "0");
  } catch {
    // Private mode: sound simply stays on.
  }
  if (muted) voice?.pause();
  listeners.forEach((listener) => listener());
}

function audioContext() {
  if (!context) {
    // iPhone's silent switch mutes Web Audio unless the page asks to play as media.
    const session = (navigator as Navigator & { audioSession?: { type: string } }).audioSession;
    if (session) session.type = "playback";
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return undefined;
    context = new Ctor();
  }
  // A context starts suspended, and phones suspend it again after a call or a tab switch.
  if (context.state !== "running") void context.resume();
  return context;
}

function tone(ctx: AudioContext, type: OscillatorType, from: number, to: number, start: number, length: number, volume = 0.2) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  const at = ctx.currentTime + start;
  osc.type = type;
  osc.frequency.setValueAtTime(from, at);
  osc.frequency.exponentialRampToValueAtTime(to, at + length);
  gain.gain.setValueAtTime(volume, at);
  gain.gain.exponentialRampToValueAtTime(0.001, at + length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(at);
  osc.stop(at + length);
  return osc;
}

const EFFECTS = {
  tap: (ctx: AudioContext) => tone(ctx, "sine", 520, 700, 0, 0.09),
  pop: (ctx: AudioContext) => tone(ctx, "triangle", 900, 180, 0, 0.14, 0.3),
  paint: (ctx: AudioContext) => tone(ctx, "sine", 340, 620, 0, 0.16),
  right: (ctx: AudioContext) => {
    tone(ctx, "sine", 660, 660, 0, 0.13);
    tone(ctx, "sine", 880, 880, 0.11, 0.2);
  },
  wrong: (ctx: AudioContext) => tone(ctx, "triangle", 240, 150, 0, 0.24),
  chime: (ctx: AudioContext) => {
    const note = [1047, 1175, 1319, 1568, 1760][Math.floor(Math.random() * 5)];
    tone(ctx, "sine", note, note, 0, 0.6, 0.12);
  },
  boing: (ctx: AudioContext) => tone(ctx, "triangle", 180, 720, 0, 0.22, 0.25),
  win: (ctx: AudioContext) => {
    [523, 659, 784, 1047].forEach((note, i) => tone(ctx, "sine", note, note, i * 0.12, 0.26));
  },
};

export function playEffect(name: keyof typeof EFFECTS) {
  if (readMuted()) return;
  const ctx = audioContext();
  if (ctx) EFFECTS[name](ctx);
}

/**
 * Plays a soft tune again and again until the returned stop is called. Notes are
 * [frequency, beats]; a frequency of 0 is a rest.
 */
export function playTune(notes: [number, number][], beat = 0.5) {
  const ctx = audioContext();
  if (!ctx || readMuted()) return () => {};
  let timer: ReturnType<typeof setTimeout> | undefined;
  let playing: OscillatorNode[] = [];
  const round = () => {
    let at = 0;
    playing = [];
    for (const [note, beats] of notes) {
      if (note) playing.push(tone(ctx, "sine", note, note, at, beats * beat * 0.95, 0.07));
      at += beats * beat;
    }
    timer = setTimeout(round, at * 1000);
  };
  round();
  return () => {
    clearTimeout(timer);
    playing.forEach((osc) => osc.stop());
  };
}

export type VoiceFolder = "bn" | "en";

/** Speaks a clip from /audio, cutting off any clip still playing. */
export function speak(clip: string, folder: VoiceFolder = "bn") {
  if (readMuted()) return;
  // One reused element: iOS keeps an element playable once a tap has started it.
  voice ??= new Audio();
  voice.src = `/audio/${folder}/${clip}.mp3`;
  // A rejected play (flaky network, blocked by the browser) must never break the game.
  void voice.play().catch(() => {});
}
