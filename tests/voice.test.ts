import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { estimateSpeechMs, pickVoices, ringCadence, speakable, SPEECH_STYLE } from "@/lib/voice";
import { demos, type VoiceDemo } from "@/content/demos";

const v = (name: string, lang: string) => ({ name, lang });

describe("pickVoices", () => {
  it("prefers distinct British voices for assistant and caller", () => {
    const voices = [v("Microsoft David - English (United States)", "en-US"), v("Microsoft Sonia Online", "en-GB"), v("Microsoft Ryan Online", "en-GB"), v("Google français", "fr-FR")];
    const { agent, caller } = pickVoices(voices);
    assert.equal(agent?.name, "Microsoft Sonia Online");
    assert.equal(caller?.name, "Microsoft Ryan Online");
  });

  it("never gives both speakers the same voice when two are available", () => {
    const { agent, caller } = pickVoices([v("Voice A", "en-US"), v("Voice B", "en-US")]);
    assert.ok(agent && caller);
    assert.notEqual(agent, caller);
  });

  it("returns a single voice when only one English voice exists", () => {
    const { agent, caller } = pickVoices([v("Only", "en-GB"), v("Deutsch", "de-DE")]);
    assert.equal(agent?.name, "Only");
    assert.equal(caller, null);
  });

  it("returns nulls when there is no English voice", () => {
    assert.deepEqual(pickVoices([v("Deutsch", "de-DE")]), { agent: null, caller: null });
    assert.deepEqual(pickVoices([]), { agent: null, caller: null });
  });
});

describe("speakable", () => {
  it("removes quotes and spells out UK postcodes", () => {
    assert.equal(speakable("“Done. It's M14 5RD.”"), "Done. It's M 1 4, 5 R D.");
    assert.equal(speakable("SW1A 1AA please"), "S W 1 A, 1 A A please");
  });
});

describe("timing helpers", () => {
  it("estimates a generous upper bound for each line", () => {
    assert.ok(estimateSpeechMs("one two three") >= 3000);
    assert.ok(estimateSpeechMs("one two three", 2) < estimateSpeechMs("one two three", 1));
  });

  it("produces the UK double-ring cadence", () => {
    assert.deepEqual(ringCadence(1), [
      [0, 0.4],
      [0.6, 1],
    ]);
    assert.equal(ringCadence(2).length, 4);
  });

  it("gives the two speakers different pitches", () => {
    assert.notEqual(SPEECH_STYLE.agent.pitch, SPEECH_STYLE.caller.pitch);
  });

  it("has a speakable transcript for the voice demo", () => {
    const voice = demos.find((d) => d.kind === "voice") as VoiceDemo | undefined;
    assert.ok(voice, "voice demo exists");
    assert.ok(voice.transcript.length >= 4);
    assert.ok(voice.transcript.some((l) => l.who === "agent") && voice.transcript.some((l) => l.who === "caller"));
    for (const line of voice.transcript) assert.ok(speakable(line.text).length > 0);
  });
});
