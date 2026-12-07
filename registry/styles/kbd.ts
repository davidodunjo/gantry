import { cva } from "class-variance-authority";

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
