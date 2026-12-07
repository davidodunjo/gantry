import { cva } from "class-variance-authority";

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
