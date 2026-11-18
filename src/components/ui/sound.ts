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
