// Close Button's look, shared by both bases. Copied from Untitled UI's Close Button: a quiet icon
// button (fg-quaternary, hover fill and darker icon) at 28/36/40/44px, with a `dark` theme for use
// on dark surfaces (white/70 icon, white/20 hover). It wears Button's ghost variant for the rest.
import { cva } from "class-variance-authority";

export const closeButtonSizeNames = ["xs", "default", "md", "lg"] as const;
export const closeButtonThemeNames = ["light", "dark"] as const;

export const closeButtonVariants = cva("", {
    variants: {
        size: {
            xs: "size-7 [&_svg]:size-4",
            default: "size-9 [&_svg]:size-5",
            md: "size-10 [&_svg]:size-5",
            lg: "size-11 [&_svg]:size-6",
        },
        theme: {
            light: "",
            dark: "not-data-disabled:hover:bg-white/20 [&_svg]:text-white/70 not-data-disabled:hover:[&_svg]:text-white",
        },
    },
    defaultVariants: { size: "default", theme: "light" },
});
