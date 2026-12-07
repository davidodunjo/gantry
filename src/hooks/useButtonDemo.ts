import { useState } from "react";
import { buildDemoFile, formatOpeningTag } from "@/lib/demoFile";

export const buttonDemoVariants = [
    "default",
    "outline",
    "secondary",
    "ghost",
    "destructive",
    "link",
] as const;
export const buttonDemoSizes = ["xs", "default", "md", "lg", "xl"] as const;
export const buttonDemoIcons = ["none", "start", "end", "only"] as const;
export const buttonDemoStates = ["idle", "loading", "disabled"] as const;

const iconOnlySizes = {
    xs: "icon-xs",
    default: "icon",
    md: "icon-md",
    lg: "icon-lg",
    xl: "icon-xl",
} as const;

// The Button page's playground state, and the full demo file it shows in the code view.
export function useButtonDemo() {
    const [variant, setVariant] = useState<(typeof buttonDemoVariants)[number]>("default");
    const [size, setSize] = useState<(typeof buttonDemoSizes)[number]>("default");
    const [icon, setIcon] = useState<(typeof buttonDemoIcons)[number]>("none");
    const [state, setState] = useState<(typeof buttonDemoStates)[number]>("idle");
    const isIconOnly = icon === "only";
    const buttonSize = isIconOnly ? iconOnlySizes[size] : size;
    const props = [
        variant !== "default" && `variant="${variant}"`,
        buttonSize !== "default" && `size="${buttonSize}"`,
        state !== "idle" && state,
        isIconOnly && 'aria-label="Add"',
    ].filter((prop) => typeof prop === "string");
    const children = isIconOnly
        ? ["<Plus />"]
        : [
              icon === "start" && '<Plus data-icon="inline-start" />',
              "Continue",
              icon === "end" && '<Plus data-icon="inline-end" />',
          ].filter((child) => typeof child === "string");
    const openingTag = formatOpeningTag("Button", props);
    const inlineTag = `${openingTag[0]}${children[0]}</Button>`;
    const fitsOnOneLine =
        openingTag.length === 1 && children.length === 1 && inlineTag.length <= 60;
    const imports = [
        ...(icon === "none" ? [] : ['import { Plus } from "@untitledui/icons";']),
        'import { Button } from "@/components/ui/button";',
    ];
    const file = buildDemoFile({
        imports,
        functionName: "ButtonDemo",
        jsxLines: fitsOnOneLine
            ? [inlineTag]
            : [...openingTag, ...children.map((child) => `    ${child}`), "</Button>"],
    });

    return {
        variant,
        setVariant,
        size,
        setSize,
        icon,
        setIcon,
        state,
        setState,
        buttonSize,
        isIconOnly,
        file,
    };
}

export type ButtonDemo = ReturnType<typeof useButtonDemo>;
