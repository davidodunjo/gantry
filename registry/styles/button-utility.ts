import { cva } from "class-variance-authority";

// Button Utility's look, shared by both bases. Copied from Untitled UI's Button Utility: a small
// icon-only button with a 6px radius and 6px of padding around a 16px (xs, 28px square) or 20px
// (default, 32px square) icon. `secondary` is a bordered chip (Button's outline), `tertiary` is
// bare (Button's ghost); both darken the icon on hover. Each base wears its own Button.
export const buttonUtilitySizeNames = ["xs", "default"] as const;
export const buttonUtilityColorNames = ["secondary", "tertiary"] as const;

export const buttonUtilityVariants = cva("rounded-md", {
    variants: {
        size: {
            xs: "size-7 [&_svg:not([class*='size-'])]:size-4",
            default: "size-8 [&_svg:not([class*='size-'])]:size-5",
        },
    },
    defaultVariants: { size: "default" },
});

export const buttonUtilityButtonVariant = {
    secondary: "outline",
    tertiary: "ghost",
} as const;
