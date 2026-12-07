import { cva } from "class-variance-authority";

export const spinnerSizeNames = ["xs", "default", "md", "lg", "xl"] as const;

export const spinnerVariants = cva("shrink-0 animate-spin text-foreground", {
    variants: {
        size: { xs: "size-4", default: "size-8", md: "size-12", lg: "size-14", xl: "size-16" },
    },
    defaultVariants: { size: "default" },
});
