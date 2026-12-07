export const inputSizeNames = ["default", "md", "lg"] as const;

export type InputSize = (typeof inputSizeNames)[number];

export const fieldSurfaceClassName =
    "rounded-lg bg-background text-foreground shadow-xs ring-1 ring-input outline-hidden transition-shadow duration-100 ease-linear ring-inset placeholder:text-icon-hover";

export const fieldFocusRingClassName = "focus:ring-2 focus:ring-primary";

export const fieldInvalidRingClassName =
    "aria-invalid:ring-destructive/40 aria-invalid:focus:ring-destructive data-invalid:ring-destructive/40 data-invalid:focus:ring-destructive";

export const fieldDisabledClassName = "disabled:cursor-not-allowed disabled:opacity-50";

const inputSizeClassNames: Record<InputSize, string> = {
    default: "px-3 py-2 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-3.5 py-2.5 text-base",
};

export function inputClassName(size: InputSize) {
    return `block w-full min-w-0 ${fieldSurfaceClassName} ${fieldFocusRingClassName} ${fieldInvalidRingClassName} ${fieldDisabledClassName} file:me-3 file:inline-flex file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground ${inputSizeClassNames[size]}`;
}

export const textareaSizeNames = ["default", "md"] as const;

export type TextareaSize = (typeof textareaSizeNames)[number];

const textareaSizeClassNames: Record<TextareaSize, string> = {
    default: "p-3 text-sm",
    md: "px-3.5 py-3 text-base",
};

export function textareaClassName(size: TextareaSize) {
    return `block min-h-16 w-full scroll-py-3 field-sizing-content ${fieldSurfaceClassName} ${fieldFocusRingClassName} ${fieldInvalidRingClassName} ${fieldDisabledClassName} ${textareaSizeClassNames[size]}`;
}
