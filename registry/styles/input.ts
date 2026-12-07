// Input's look, shared by the UI SDK and Base UI versions, and reused by Textarea and Input Group.
// Copied from Untitled UI's Input: a bg-primary field with shadow-xs and a 1px border-primary ring
// that becomes a 2px brand ring while focused, an 8px radius, text-primary text with a
// text-placeholder placeholder, and a red ring (subtle at rest, solid when focused) while invalid.
// Sizes follow Gantry's rule: Untitled's sm is `default` (36px), then md (40px) and lg (44px).

export const inputSizeNames = ["default", "md", "lg"] as const;

export type InputSize = (typeof inputSizeNames)[number];

// Ring, fill and shadow of any bare text field.
export const fieldSurfaceClassName =
    "rounded-lg bg-background text-foreground shadow-xs ring-1 ring-input outline-hidden transition-shadow duration-100 ease-linear ring-inset placeholder:text-icon-hover";

export const fieldFocusRingClassName = "focus:ring-2 focus:ring-primary";

// Both bases mark an invalid control with aria-invalid; UI SDK and Base UI Fields also set data-invalid.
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
