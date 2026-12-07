import { usePlayground } from "@/hooks/usePlayground";

const buttonDemoVariants = [
    "default",
    "outline",
    "secondary",
    "ghost",
    "destructive",
    "link",
] as const;
const buttonDemoSizes = ["xs", "default", "md", "lg", "xl"] as const;
const buttonDemoIcons = ["none", "start", "end", "only"] as const;
const buttonDemoStates = ["idle", "loading", "disabled"] as const;

const indent = "    ";

const iconOnlySizes = {
    xs: "icon-xs",
    default: "icon",
    md: "icon-md",
    lg: "icon-lg",
    xl: "icon-xl",
} as const;

export function resolveButtonDemoSize(
    size: (typeof buttonDemoSizes)[number],
    icon: (typeof buttonDemoIcons)[number],
) {
    return icon === "only" ? iconOnlySizes[size] : size;
}

export function useButtonDemo() {
    const playground = usePlayground({
        variant: { options: buttonDemoVariants, initial: "default" },
        size: { options: buttonDemoSizes, initial: "default" },
        icon: { options: buttonDemoIcons, initial: "none" },
        state: { options: buttonDemoStates, initial: "idle", restage: false },
    });
    const { variant, size, icon, state } = playground.values;
    const isIconOnly = icon === "only";
    const buttonSize = resolveButtonDemoSize(size, icon);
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
    const singleLineOpeningTag = `<Button${props.map((prop) => ` ${prop}`).join("")}>`;
    const openingTag =
        singleLineOpeningTag.length <= 60
            ? [singleLineOpeningTag]
            : ["<Button", ...props.map((prop) => `${indent}${prop}`), ">"];
    const inlineTag = `${openingTag[0]}${children[0]}</Button>`;
    const fitsOnOneLine =
        openingTag.length === 1 && children.length === 1 && inlineTag.length <= 60;
    const jsxLines = fitsOnOneLine
        ? [inlineTag]
        : [...openingTag, ...children.map((child) => `${indent}${child}`), "</Button>"];
    const file = [
        ...(icon === "none" ? [] : ['import { Plus } from "@untitledui/icons";']),
        'import { Button } from "@/components/ui/button";',
        "",
        "export function ButtonDemo() {",
        `${indent}return (`,
        ...jsxLines.map((line) => `${indent}${indent}${line}`),
        `${indent});`,
        "}",
    ].join("\n");

    return { playground, file };
}

export type ButtonDemoValues = ReturnType<typeof useButtonDemo>["playground"]["values"];
