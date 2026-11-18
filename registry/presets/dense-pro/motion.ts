import type { Transition, Variants } from "motion/react";

export const duration = {
    instant: 0,
    feedback: 0.08,
    quick: 0.12,
    base: 0.16,
    moderate: 0.2,
    slow: 0.24,
    slower: 0.28,
    slowest: 0.4,
} as const;

export const ease = {
    feedback: "linear",
    standard: [0, 0, 0.2, 1],
    move: [0.4, 0, 0.2, 1],
    enter: [0.22, 1, 0.36, 1],
    glide: [0.25, 1, 0.5, 1],
    sheet: [0.32, 0.72, 0, 1],
    settle: [0.45, 1.005, 0, 1.005],
    exit: [0.7, 0, 0.84, 0],
    leave: [0.4, 0, 1, 1],
} as const satisfies Record<string, Transition["ease"]>;

export const transitions = {
    instant: { duration: duration.instant },
    feedback: { duration: duration.feedback, ease: ease.feedback },
    swap: { duration: 0.12 },
    reveal: { duration: duration.quick, ease: "easeOut" },
    enter: { duration: duration.slower, ease: ease.enter },
    exit: { duration: duration.base, ease: ease.standard },
    pop: { type: "spring", bounce: 0, duration: duration.moderate },
    panel: { type: "spring", bounce: 0, duration: duration.slower },
    icon: { type: "spring", bounce: 0, duration: duration.slow },
    select: { type: "spring", bounce: 0, duration: duration.slow },
    indicator: { type: "spring", bounce: 0, duration: duration.slower },
    glide: { type: "spring", bounce: 0, duration: 0.4 },
    fill: { type: "spring", bounce: 0, duration: duration.slowest },
    snap: { type: "spring", bounce: 0.2, duration: duration.slower },
    stream: { duration: duration.slow, ease: ease.enter },
} as const satisfies Record<string, Transition>;

export const stagger = { reveal: 0.07, stream: 0.03 } as const;

export const motionPresets = {
    enter: {
        hidden: { opacity: 0, y: 6 },
        visible: { opacity: 1, y: 0, transition: transitions.enter },
        exit: { opacity: 0, y: 4, transition: transitions.exit },
    },
    pop: {
        hidden: { opacity: 0, scale: 0.96 },
        visible: { opacity: 1, scale: 1, transition: transitions.pop },
        exit: { opacity: 0, scale: 0.98, transition: transitions.exit },
    },
    fade: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: transitions.swap },
        exit: { opacity: 0, transition: transitions.swap },
    },
    reveal: {
        hidden: {},
        visible: { transition: { staggerChildren: stagger.reveal } },
        exit: {},
    },
    "reveal-item": {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: transitions.enter },
        exit: { opacity: 0, transition: transitions.exit },
    },
    stream: {
        hidden: { opacity: 0, filter: "blur(4px)" },
        visible: { opacity: 1, filter: "blur(0px)", transition: transitions.stream },
        exit: { opacity: 0, transition: transitions.swap },
    },
    press: {
        hidden: {},
        visible: {},
        exit: {},
        tap: { scale: 0.985, transition: transitions.feedback },
    },
} as const satisfies Record<string, Variants>;

export const childPresets = ["reveal-item"] as const;

export type TransitionName = keyof typeof transitions;
export type MotionPresetName = keyof typeof motionPresets;
