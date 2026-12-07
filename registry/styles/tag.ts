// Tag's look, shared by both bases. Copied from Untitled UI's Tags: an 8px-radius chip with a 1px
// ring on bg-primary, 12/14px medium text, an optional dot, avatar, count and remove button, and
// a selection checkbox in selectable groups. Sizes: default is Untitled's sm.
import { cva } from "class-variance-authority";

export const tagSizeNames = ["default", "md", "lg"] as const;
export type TagSize = (typeof tagSizeNames)[number];

export const tagGroupClassName = "flex flex-wrap items-center gap-1.5";

export const tagVariants = cva(
    "relative inline-flex items-center rounded-md bg-background font-medium text-secondary-foreground ring-1 ring-input outline-ring transition duration-50 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
    {
        variants: {
            size: {
                default: "gap-1 px-2 py-[3px] text-xs leading-4.5",
                md: "gap-1.25 px-2.25 py-0.5 text-sm",
                lg: "gap-1.5 px-2.5 py-1 text-sm",
            },
            selectable: { true: "cursor-pointer select-none", false: "cursor-default" },
        },
        defaultVariants: { size: "default", selectable: false },
    },
);

export const tagCountClassNames: Record<TagSize, string> = {
    default: "px-1 text-xs",
    md: "px-1.25 text-xs",
    lg: "px-1.5 text-sm",
};

export const tagCountClassName =
    "flex items-center justify-center rounded-[3px] bg-tertiary text-center";

export const tagRemoveClassNames: Record<TagSize, string> = {
    default: "-ms-px p-0.5 [&_svg]:size-2.5 [&_svg]:stroke-[3.6px]",
    md: "-ms-0.5 p-0.5 [&_svg]:size-3 [&_svg]:stroke-[2.86px]",
    lg: "-ms-0.75 p-0.75 [&_svg]:size-3.5 [&_svg]:stroke-3",
};

export const tagRemoveClassName =
    "flex cursor-pointer rounded-[3px] text-icon outline-transparent transition duration-100 ease-linear hover:bg-accent hover:text-icon-hover focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed";

export const tagCheckboxClassNames: Record<TagSize, string> = {
    default: "size-3.5",
    md: "size-4",
    lg: "size-4.5",
};

export const tagCheckboxClassName =
    "flex shrink-0 items-center justify-center rounded-sm bg-background text-primary-foreground ring-1 ring-input ring-inset transition duration-100 ease-linear group-data-[selected]/tag:bg-primary group-data-[selected]/tag:ring-primary";

export const tagAvatarClassName =
    "relative inline-flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-full bg-tertiary outline-[0.5px] -outline-offset-[0.5px] outline-black/16";

export const tagDotClassName = "inline-block size-1.5 shrink-0 rounded-full bg-green-500";
