import { cva } from "class-variance-authority";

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
