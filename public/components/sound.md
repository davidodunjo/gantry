---
title: Sound
description: Named sound events synthesized with Web Audio. The only way product code makes sound, with one setting to mute it.
base: base
component: true
---

# Sound

Named sound events, synthesized with Web Audio so no audio files ship. Each event's tones, pitch and gain live in the project's `src/design/sound.ts`; product code only names the event.

## Quick reference

```tsx
import { isSoundEnabled, playSound, setSoundEnabled } from "@/components/ui/sound";

playSound("send");
```

- Events: `send`, `receive`, `tick`, `toggle`, `open`, `close`, `success`, `error`.
- `setSoundEnabled(false)` mutes every event and is remembered in `localStorage` under `gantry:sound`.
- Browsers block audio until the first user gesture, so call `playSound` from an event handler, never on load.

## Installation

```bash
bunx shadcn@latest add @gantry/sound
```

## Required tokens

`src/design/sound.ts` exports `sounds` (a record of `{ gain, tones }`) and `soundVolume`. A tone is `{ frequency, endFrequency?, at, length, wave? }`, with times in seconds.

## Rules

- Play sound only for the person's own actions, one sound per meaning.
- Never use `<audio>`, `new Audio()` or `new AudioContext()` in product code. Add an event to `src/design/sound.ts`.
- Always offer a way to turn sound off.

## Source

`components/ui/sound.ts`

```tsx
import { sounds, soundVolume, type SoundDefinition, type SoundName } from "@/design/sound";

const storageKey = "gantry:sound";

let context: AudioContext | null = null;

function readEnabled() {
    try {
        return localStorage.getItem(storageKey) !== "off";
    } catch {
        return true;
    }
}

function isSoundEnabled() {
    return readEnabled();
}

function setSoundEnabled(enabled: boolean) {
    try {
        localStorage.setItem(storageKey, enabled ? "on" : "off");
    } catch {
        return;
    }
}

function getContext() {
    if (typeof window === "undefined" || !("AudioContext" in window)) return null;
    context ??= new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
}

function schedule(audio: AudioContext, sound: SoundDefinition) {
    const start = audio.currentTime + 0.005;
    const output = audio.createGain();
    output.gain.value = sound.gain * soundVolume;
    output.connect(audio.destination);

    for (const tone of sound.tones) {
        const oscillator = audio.createOscillator();
        const envelope = audio.createGain();
        const toneStart = start + tone.at;
        const toneEnd = toneStart + tone.length;

        oscillator.type = tone.wave ?? "sine";
        oscillator.frequency.setValueAtTime(tone.frequency, toneStart);
        if (tone.endFrequency) {
            oscillator.frequency.exponentialRampToValueAtTime(tone.endFrequency, toneEnd);
        }

        envelope.gain.setValueAtTime(0, toneStart);
        envelope.gain.linearRampToValueAtTime(1, toneStart + Math.min(0.008, tone.length / 4));
        envelope.gain.exponentialRampToValueAtTime(0.0001, toneEnd);

        oscillator.connect(envelope).connect(output);
        oscillator.start(toneStart);
        oscillator.stop(toneEnd + 0.02);
    }
}

function playSound(name: SoundName) {
    if (!readEnabled()) return;
    const audio = getContext();
    if (!audio) return;
    schedule(audio, sounds[name]);
}

export { isSoundEnabled, playSound, setSoundEnabled };
```

## Links

- Web Audio API: https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API
