"use client";

import { useCallback, useEffect, useRef, useState, type MutableRefObject } from "react";
import { estimateSpeechMs, pickVoices, ringCadence, speakable, SPEECH_STYLE, type Speaker } from "./voice";

export interface SpokenLine {
  at: number;
  who: Speaker;
  text: string;
}

interface Options {
  /** sound switched on by the visitor */
  enabled: boolean;
  /** transcript of the demo being played, or null when the current demo has no audio */
  lines: SpokenLine[] | null;
  /** demo clock in ms */
  elapsed: number;
  /** changes on every replay or demo switch */
  runKey: string;
  /** while true the demo clock stands still, so the screen waits for the voice */
  holdRef: MutableRefObject<boolean>;
  /** the clock skips forward to this time (ms), so there is no dead air between spoken lines */
  jumpRef: MutableRefObject<number>;
}

/** Pause left between one spoken line ending and the next starting. */
const GAP_MS = 250;

const RINGS = 2;

export function speechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

/** Plays a UK double ring through Web Audio. Resolves when the ringing has finished. */
function playRing(ctx: AudioContext): Promise<void> {
  const start = ctx.currentTime + 0.05;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(ctx.destination);
  const tones = [400, 450].map((f) => {
    const o = ctx.createOscillator();
    o.frequency.value = f;
    o.connect(gain);
    o.start(start);
    return o;
  });
  const cadence = ringCadence(RINGS);
  for (const [on, off] of cadence) {
    gain.gain.setTargetAtTime(0.08, start + on, 0.01);
    gain.gain.setTargetAtTime(0, start + off, 0.01);
  }
  const end = start + cadence[cadence.length - 1][1] + 0.3;
  tones.forEach((o) => o.stop(end));
  return new Promise((resolve) => setTimeout(resolve, (end - ctx.currentTime) * 1000));
}

/**
 * Speaks the voice demo. Each transcript line is read aloud as the clock reaches it, and the clock is held
 * (via `holdRef`) until the line has been said, so fields and actions appear in step with the voice.
 */
export function useCallAudio({ enabled, lines, elapsed, runKey, holdRef, jumpRef }: Options) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState<Speaker | null>(null);
  const spoken = useRef(new Set<number>());
  const pending = useRef(0);
  const chain = useRef<Promise<void>>(Promise.resolve());
  const generation = useRef(0);
  const audioCtx = useRef<AudioContext | null>(null);

  useEffect(() => {
    setSupported(speechSupported());
    // voices load asynchronously in Chrome; asking once warms the list
    if (speechSupported()) window.speechSynthesis.getVoices();
  }, []);

  const stopAll = useCallback(() => {
    generation.current += 1;
    if (speechSupported()) window.speechSynthesis.cancel();
    spoken.current = new Set();
    pending.current = 0;
    chain.current = Promise.resolve();
    holdRef.current = false;
    jumpRef.current = 0;
    setSpeaking(null);
  }, [holdRef, jumpRef]);

  // every replay, demo switch or sound toggle starts from silence; cleanup stops speech on change or unmount
  useEffect(() => {
    stopAll();
    if (!enabled || !lines) return stopAll;
    const gen = generation.current;
    holdRef.current = true;
    pending.current = 1;
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx.current ??= new Ctx();
      void audioCtx.current.resume();
      chain.current = playRing(audioCtx.current);
    }
    chain.current = chain.current.then(() => {
      if (gen !== generation.current) return;
      pending.current -= 1;
      holdRef.current = pending.current > 0;
    });
    return stopAll;
  }, [enabled, lines, runKey, holdRef, stopAll]);

  // queue each line once the clock reaches it
  useEffect(() => {
    if (!enabled || !lines || !supported) return;
    const gen = generation.current;
    lines.forEach((line, i) => {
      if (line.at > elapsed || spoken.current.has(i)) return;
      spoken.current.add(i);
      pending.current += 1;
      holdRef.current = true;
      chain.current = chain.current.then(
        () =>
          new Promise<void>((resolve) => {
            if (gen !== generation.current) return resolve();
            const synth = window.speechSynthesis;
            const voices = pickVoices(synth.getVoices());
            const u = new SpeechSynthesisUtterance(speakable(line.text));
            const style = SPEECH_STYLE[line.who];
            u.lang = "en-GB";
            u.rate = style.rate;
            u.pitch = style.pitch;
            const voice = line.who === "agent" ? voices.agent : voices.caller ?? voices.agent;
            if (voice) u.voice = voice;
            let done = false;
            const finish = () => {
              if (done) return;
              done = true;
              clearTimeout(safety);
              if (gen === generation.current) {
                const next = lines[i + 1];
                if (next) jumpRef.current = Math.max(jumpRef.current, next.at - GAP_MS);
                pending.current -= 1;
                holdRef.current = pending.current > 0;
                setSpeaking(null);
              }
              resolve();
            };
            const safety = setTimeout(finish, estimateSpeechMs(u.text, u.rate));
            u.onend = finish;
            u.onerror = finish;
            setSpeaking(line.who);
            synth.speak(u);
          }),
      );
    });
  }, [enabled, lines, elapsed, supported, holdRef, jumpRef]);

  return { supported, speaking };
}
