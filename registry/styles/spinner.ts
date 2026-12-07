import { cva } from "class-variance-authority";

// Spinner's look, copied from Untitled UI's "line-spinner" loading indicator: a 32-unit ring with a
// four-unit round-capped arc covering 60% of it, turning in the text colour. Untitled's sizes are
// sm 32px, md 48, lg 56 and xl 64; Gantry adds xs (16px) so it fits inside a button or a line of text.
export const spinnerSizeNames = ["xs", "default", "md", "lg", "xl"] as const;

export const spinnerVariants = cva("shrink-0 animate-spin text-foreground", {
    variants: {
        size: { xs: "size-4", default: "size-8", md: "size-12", lg: "size-14", xl: "size-16" },
    },
    defaultVariants: { size: "default" },
});
