export type SoundTone = {
    frequency: number;
    endFrequency?: number;
    at: number;
    length: number;
    wave?: OscillatorType;
};

export type SoundDefinition = {
    gain: number;
    tones: SoundTone[];
};

export const soundVolume = 0.35;

export const sounds = {
    send: {
        gain: 0.035,
        tones: [
            { frequency: 520, endFrequency: 780, at: 0, length: 0.07, wave: "sine" },
            { frequency: 980, at: 0.05, length: 0.06, wave: "sine" },
        ],
    },
    receive: {
        gain: 0.028,
        tones: [
            { frequency: 740, at: 0, length: 0.08, wave: "sine" },
            { frequency: 560, at: 0.06, length: 0.1, wave: "sine" },
        ],
    },
    tick: {
        gain: 0.021,
        tones: [{ frequency: 1800, at: 0, length: 0.015, wave: "triangle" }],
    },
    toggle: {
        gain: 0.0245,
        tones: [{ frequency: 640, endFrequency: 900, at: 0, length: 0.05, wave: "sine" }],
    },
    open: {
        gain: 0.021,
        tones: [{ frequency: 420, endFrequency: 620, at: 0, length: 0.08, wave: "sine" }],
    },
    close: {
        gain: 0.021,
        tones: [{ frequency: 620, endFrequency: 420, at: 0, length: 0.08, wave: "sine" }],
    },
    success: {
        gain: 0.0315,
        tones: [
            { frequency: 660, at: 0, length: 0.09, wave: "sine" },
            { frequency: 880, at: 0.08, length: 0.09, wave: "sine" },
            { frequency: 1320, at: 0.16, length: 0.14, wave: "sine" },
        ],
    },
    error: {
        gain: 0.035,
        tones: [
            { frequency: 260, at: 0, length: 0.1, wave: "triangle" },
            { frequency: 200, at: 0.09, length: 0.14, wave: "triangle" },
        ],
    },
} as const satisfies Record<string, SoundDefinition>;

export type SoundName = keyof typeof sounds;
