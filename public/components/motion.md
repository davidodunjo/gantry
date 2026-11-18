---
title: Motion
description: Named motion presets. The only way product code animates, so timing stays the same everywhere and reduced motion is respected.
base: base
component: true
---

# Motion

Named motion presets. Product code never imports `motion/react` or writes a `transition`; it picks a preset, and the preset's values live in the project's `src/design/motion.ts`. Change a value there and every screen follows. Reduced motion keeps opacity and drops movement, scale and blur.

## Quick reference

```tsx
import {
    Motion,
    MotionPresence,
    MotionLayoutGroup,
    useMotionPreset,
    useMotionTransition,
} from "@/components/ui/motion";

<Motion preset="enter">Arrives softly</Motion>;
```

- Presets: `enter` (rise 6px and fade), `pop` (scale from 96% with a light spring), `fade`, `reveal` (staggers its `reveal-item` children), `reveal-item`, `stream` (sharpens from a 4px blur, for streamed text), `press` (dips on tap).
- `as` picks the element: `div` (default), `span`, `p`, `ul`, `ol`, `li`, `section`, `article`, `header`, `footer`, `main`, `aside`, `nav`.
- Wrap anything that leaves in `MotionPresence` so its `exit` plays.
- For custom values on a `motion` element inside a component, use `useMotionTransition("panel")` with a name from `transitions`.
- CSS state changes use the token utilities instead: `duration-feedback ease-feedback` for hover and focus, `ease-enter`, `ease-leave`, `scale-press`.

## Installation

```bash
bunx shadcn@latest add @gantry/motion
```

It installs `src/design/motion.ts` with the soft modern values if the project has none.

## Usage

```tsx
<MotionPresence mode="wait">
    <Motion key={message.id} preset="stream" as="p">
        {message.text}
    </Motion>
</MotionPresence>

<Motion preset="reveal" as="ul">
    {items.map((item) => (
        <Motion key={item.id} preset="reveal-item" as="li">
            {item.name}
        </Motion>
    ))}
</Motion>
```

## Required tokens

`src/design/motion.ts` exports `duration`, `ease`, `transitions`, `stagger`, `motionPresets` and `childPresets`. Its `duration` and `ease` must match `--motion-duration-*` and `--motion-ease-*` in `src/design/tokens.css`; `bun run check` fails when they drift.

## Rules

- Never import `motion/react` or `framer-motion` in product code, and never write `transition={{ ... }}` inline. Add a preset to `src/design/motion.ts` instead.
- Never write `duration-150` or `ease-out`. Use `duration-feedback`, `quick`, `base`, `moderate`, `slow`, `slower` or `slowest`, and `ease-feedback`, `standard`, `move`, `enter`, `leave`, `glide`, `sheet`, `settle` or `exit`.

## Source

`components/ui/motion.tsx`

```tsx
import {
    AnimatePresence,
    LayoutGroup,
    motion,
    useReducedMotion,
    type HTMLMotionProps,
    type Transition,
    type Variant,
    type Variants,
} from "motion/react";
import {
    childPresets,
    motionPresets,
    transitions,
    type MotionPresetName,
    type TransitionName,
} from "@/design/motion";

type MotionElement =
    | "div"
    | "span"
    | "p"
    | "ul"
    | "ol"
    | "li"
    | "section"
    | "article"
    | "header"
    | "footer"
    | "main"
    | "aside"
    | "nav";

const reducedKeys = new Set(["opacity", "transition"]);

function reduceVariant(variant: Variant): Variant {
    if (typeof variant === "function") return variant;
    return Object.fromEntries(
        Object.entries(variant)
            .filter(([key]) => reducedKeys.has(key))
            .map(([key, value]) => [key, key === "transition" ? transitions.feedback : value]),
    );
}

function reduceVariants(variants: Variants): Variants {
    return Object.fromEntries(
        Object.entries(variants).map(([name, variant]) => [name, reduceVariant(variant)]),
    );
}

function useMotionTransition(name: TransitionName): Transition {
    const shouldReduceMotion = useReducedMotion();
    return shouldReduceMotion ? transitions.instant : transitions[name];
}

function useMotionPreset(name: MotionPresetName) {
    const shouldReduceMotion = useReducedMotion();
    const variants: Variants = motionPresets[name];
    const isChild = (childPresets as readonly string[]).includes(name);

    return {
        variants: shouldReduceMotion ? reduceVariants(variants) : variants,
        ...(isChild ? {} : { initial: "hidden", animate: "visible", exit: "exit" }),
        ...("tap" in variants && !shouldReduceMotion ? { whileTap: "tap" } : {}),
    };
}

type MotionProps = Omit<HTMLMotionProps<"div">, "variants" | "initial" | "animate" | "exit"> & {
    preset: MotionPresetName;
    as?: MotionElement;
};

function Motion({ preset, as = "div", ...props }: MotionProps) {
    const presetProps = useMotionPreset(preset);
    const Component = motion[as] as typeof motion.div;

    return <Component data-slot="motion" data-preset={preset} {...presetProps} {...props} />;
}

export {
    AnimatePresence as MotionPresence,
    LayoutGroup as MotionLayoutGroup,
    Motion,
    useMotionPreset,
    useMotionTransition,
};
```

## Links

- Motion for React: https://motion.dev/docs/react
