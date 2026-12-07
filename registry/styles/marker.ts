import { cva } from "class-variance-authority";

// Marker's look: a hairline with a short label in the middle, for "Today", "Unread messages" or
// "Agent stopped". `default` has a quiet label; `new` fills it with the brand colour so the eye
// lands on where unread begins. Hairlines are `border` (Untitled's border-secondary).
export const markerVariantNames = ["default", "new"] as const;

export const markerClassName =
    "flex w-full items-center gap-3 text-xs leading-4.5 font-medium before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border";

export const markerLabelVariants = cva("rounded-full px-2 py-0.5", {
    variants: {
        variant: {
            default: "text-muted-foreground",
            new: "bg-primary text-primary-foreground",
        },
    },
    defaultVariants: { variant: "default" },
});
