import { cva } from "class-variance-authority";

// Progress Circle's look, copied from Untitled UI's circular progress bar: a round-capped ring on
// a bg-quaternary track (neutral-200, dark neutral-700) with the percentage, and an optional label,
// centred. Untitled's sizes are xxs 64px, xs 160, sm 200, md 240 and lg 280 with display-size
// numbers; Gantry names them xs, default, md, lg and xl. The ring turns clockwise from the top, or
// is a half circle that opens downwards.
export const progressCircleSizeNames = ["xs", "default", "md", "lg", "xl"] as const;
export const progressCircleShapeNames = ["circle", "half"] as const;

export type ProgressCircleSize = (typeof progressCircleSizeNames)[number];

export const progressCircleSizes = {
    xs: { strokeWidth: 6, radius: 29 },
    default: { strokeWidth: 16, radius: 72 },
    md: { strokeWidth: 20, radius: 90 },
    lg: { strokeWidth: 24, radius: 108 },
    xl: { strokeWidth: 28, radius: 126 },
} as const;

export const progressCircleTrackClassName = "stroke-border dark:stroke-input";

export const progressCircleBarClassName =
    "stroke-primary transition-[stroke-dashoffset] duration-75 ease-linear";

export const progressCircleValueVariants = cva("font-medium text-foreground tabular-nums", {
    variants: {
        size: {
            xs: "text-sm",
            default: "text-2xl",
            md: "text-3xl",
            lg: "text-4xl",
            xl: "text-5xl",
        },
    },
    defaultVariants: { size: "default" },
});

export const progressCircleLabelVariants = cva("font-medium text-muted-foreground", {
    variants: {
        size: { xs: "text-xs", default: "text-xs", md: "text-xs", lg: "text-sm", xl: "text-sm" },
    },
    defaultVariants: { size: "default" },
});
