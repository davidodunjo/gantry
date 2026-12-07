import { fieldSurfaceClassName, type InputSize } from "@registry/styles/input";
import type { TagSize } from "@registry/styles/tag";

export const tagInputSizeNames = ["default", "md", "lg"] as const;

export type TagInputSize = InputSize;

export const tagInputTagSizes: Record<TagInputSize, TagSize> = {
    default: "default",
    md: "md",
    lg: "md",
};

const fieldSizeClassNames: Record<TagInputSize, string> = {
    default: "gap-1.5 px-3 py-2 text-sm data-filled:py-1.5 data-filled:ps-2",
    md: "gap-2 px-3 py-2 text-base data-filled:ps-2",
    lg: "gap-2 px-3.5 py-2.5 text-base data-filled:ps-2.5",
};

export function tagInputClassName(size: TagInputSize) {
    return `flex w-full min-w-0 cursor-text flex-wrap items-center ${fieldSurfaceClassName} focus-within:ring-2 focus-within:ring-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:ring-destructive/40 data-invalid:focus-within:ring-destructive ${fieldSizeClassNames[size]}`;
}

export const tagInputControlClassName =
    "min-w-[20%] flex-[1_0_0] appearance-none bg-transparent text-ellipsis text-foreground outline-hidden placeholder:text-icon-hover disabled:cursor-not-allowed";

export const tagInputTagClassName =
    "has-[button:focus-visible]:ring-2 has-[button:focus-visible]:ring-ring";

export type TagInputProps = {
    value?: string[];
    defaultValue?: string[];
    onValueChange?: (value: string[]) => void;
    placeholder?: string;
    size?: TagInputSize;
    maxTags?: number;
    allowDuplicates?: boolean;
    validate?: (tag: string) => boolean;
    disabled?: boolean;
    name?: string;
    id?: string;
    className?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-invalid"?: boolean;
};
