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
