// Checkbox's look, shared by the UI SDK and Base UI versions, and the base of Radio Group's.
// Copied from Untitled UI's Checkbox: a 16px box (20px at md) on bg-primary with a 1px
// border-primary ring and a 4px radius (6px at md), solid brand fill with a white check when
// checked or mixed, bg-tertiary when disabled and empty, 50% opacity disabled, and a 2px focus
// outline offset by 2px. Brand is monochrome here, so the box fills with `primary`.

export const checkboxSizeNames = ["default", "md"] as const;

export type CheckboxSize = (typeof checkboxSizeNames)[number];

// Shared by Radio Group's item: fill, ring, focus and disabled states.
export const choiceControlClassName =
    "relative flex shrink-0 cursor-pointer items-center justify-center bg-background ring-1 ring-input outline-ring ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 aria-invalid:ring-destructive data-checked:bg-primary data-checked:ring-primary aria-invalid:data-checked:bg-destructive aria-invalid:data-checked:ring-destructive data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:not-data-checked:bg-tertiary";

const sizeClassNames: Record<CheckboxSize, string> = {
    default: "size-4 rounded",
    md: "size-5 rounded-md",
};

export function checkboxClassName(size: CheckboxSize) {
    return `group/checkbox ${choiceControlClassName} data-indeterminate:bg-primary data-indeterminate:ring-primary ${sizeClassNames[size]}`;
}

const iconSizeClassNames: Record<CheckboxSize, string> = {
    default: "[&_svg]:size-3",
    md: "[&_svg]:size-3.5",
};

// Untitled's glyphs are 2px strokes on a 14px grid; at this scale a 24px grid needs 3.4px.
export function checkboxIndicatorClassName(size: CheckboxSize) {
    return `pointer-events-none flex items-center justify-center text-primary-foreground [&_svg]:stroke-[3.4px] ${iconSizeClassNames[size]}`;
}

export const checkboxCheckIconClassName = "group-data-indeterminate/checkbox:hidden";

export const checkboxMinusIconClassName = "hidden group-data-indeterminate/checkbox:block";
