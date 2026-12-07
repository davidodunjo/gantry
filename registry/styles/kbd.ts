import { cva } from "class-variance-authority";

// Kbd's look: a small key cap in the style of Untitled UI's shortcut chips (12px medium type, 4px
// radius, a 1px border-secondary ring, muted text). `inverse` is for dark surfaces such as a
// tooltip, where it is a faint white fill with white text. A tooltip holds a label and Kbd keys in one row.
export const kbdVariantNames = ["default", "inverse"] as const;

export const kbdVariants = cva(
    "inline-flex h-5 min-w-5 items-center justify-center rounded px-1 font-sans text-xs leading-4.5 font-medium select-none [&_svg]:size-3",
    {
        variants: {
            variant: {
                default: "bg-background text-muted-foreground ring-1 ring-border ring-inset",
                inverse: "bg-tooltip-foreground/15 text-tooltip-foreground",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const kbdGroupClassName = "inline-flex items-center gap-0.5";
