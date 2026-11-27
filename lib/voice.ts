/**
 * Pure helpers for the spoken voice demo. Kept free of React and browser globals so they can be unit tested.
 */

export type Speaker = "agent" | "caller";

export interface VoiceLike {
  name: string;
  lang: string;
  localService?: boolean;
}

/** Voice names that tend to sound natural, best first. Matched case-insensitively as substrings. */
const AGENT_PREFERRED = ["sonia", "libby", "google uk english female", "serena", "kate", "hazel", "female"];
const CALLER_PREFERRED = ["ryan", "thomas", "google uk english male", "daniel", "george", "arthur", "male"];

const isEnglish = (v: VoiceLike) => /^en([-_]|$)/i.test(v.lang);
const isBritish = (v: VoiceLike) => /^en[-_]gb$/i.test(v.lang);

function rank(voices: VoiceLike[], preferred: string[]): VoiceLike[] {
  const score = (v: VoiceLike) => {
    const name = v.name.toLowerCase();
    const hit = preferred.findIndex((p) => name.includes(p));
    return (hit === -1 ? 100 : hit) - (isBritish(v) ? 50 : 0);
  };
  return [...voices].sort((a, b) => score(a) - score(b));
}

/**
 * Picks two distinct English voices, British where available: one for the assistant, one for the caller.
 * Returns nulls when the browser has no English voice (the browser default is then used).
 */
export function pickVoices<V extends VoiceLike>(voices: readonly V[]): { agent: V | null; caller: V | null } {
  const english = voices.filter(isEnglish);
  if (!english.length) return { agent: null, caller: null };
  const agent = rank(english, AGENT_PREFERRED)[0] as V;
  const caller = (rank(english, CALLER_PREFERRED).find((v) => v !== agent) ?? null) as V | null;
  return { agent, caller };
}

/** Speaking style per speaker. The caller gets a different pitch so two lines are distinguishable even with one voice. */
export const SPEECH_STYLE: Record<Speaker, { rate: number; pitch: number }> = {
  agent: { rate: 1.02, pitch: 1.05 },
  caller: { rate: 1.06, pitch: 0.8 },
};

/** Text as it should be spoken: no typographic quotes, postcodes read letter by letter. */
export function speakable(text: string): string {
  return text
    .replace(/[“”"]/g, "")
    .replace(/\b([A-Z]{1,2}\d{1,2}[A-Z]?)\s(\d[A-Z]{2})\b/g, (_, a: string, b: string) => `${a.split("").join(" ")}, ${b.split("").join(" ")}`)
    .trim();
}

/** Upper bound for how long a line takes to say, used as a safety net if the speech engine never reports the end. */
export function estimateSpeechMs(text: string, rate = 1): number {
  const words = text.split(/\s+/).filter(Boolean).length;
  // ~2.5 words a second, plus up to 5s for network voices to start speaking
  return Math.round((words * 500) / rate) + 5000;
}

/** UK ring cadence: 0.4s on, 0.2s off, 0.4s on, 2s off. Returns [start, stop] pairs in seconds for `rings` rings. */
export function ringCadence(rings: number): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < rings; i++) {
    const t = i * 3;
    out.push([t, t + 0.4], [t + 0.6, t + 1.0]);
  }
  return out;
}
