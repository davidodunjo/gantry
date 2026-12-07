// Combobox's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's ComboBox:
// Select's field with a leading fg-quaternary search icon, a 2px brand ring while focus is inside,
// medium text-primary input with a text-placeholder placeholder, and Select's list as wide as the
// field. Chips borrow Untitled's small tag: a 6px radius, a 1px border-primary ring, 12px medium
// text-secondary.
import { fieldClassName, type SelectSize } from "@registry/styles/select";

export const comboboxFieldClassName = `${fieldClassName} cursor-text focus-within:ring-2 focus-within:ring-primary has-disabled:cursor-not-allowed has-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='text-'])]:text-icon`;

export const comboboxFieldSizeClassNames: Record<SelectSize, string> = {
    default:
        "gap-2 py-2 ps-3 pe-2.5 text-sm [&>svg:not([class*='size-'])]:size-4 [&>svg:not([class*='size-'])]:stroke-[2.25px]",
    md: "gap-2 px-3 py-2 text-base [&>svg:not([class*='size-'])]:size-5",
    lg: "gap-2 px-3.5 py-2.5 text-base [&>svg:not([class*='size-'])]:size-5",
};

export const comboboxInputClassName =
    "min-w-0 flex-1 appearance-none bg-transparent font-medium text-foreground outline-none placeholder:font-normal placeholder:text-icon-hover disabled:cursor-not-allowed";

// The trigger and clear buttons inside the field: quiet icons that darken on hover.
export const comboboxFieldButtonClassName =
    "-my-1 flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-md text-icon outline-ring transition-colors duration-100 ease-linear hover:text-icon-hover focus-visible:outline-2 disabled:cursor-not-allowed [&_svg]:size-4 [&_svg]:stroke-[2.25px]";

export const comboboxEmptyClassName = "px-1.5 py-1.5 text-sm text-muted-foreground empty:hidden";

export const comboboxListClassName =
    "scrollbar-hidden flex flex-col overflow-y-auto overscroll-contain";

export const comboboxChipsClassName = "flex-wrap gap-1.5";

export const comboboxChipClassName =
    "flex h-6 items-center gap-0.5 rounded-md bg-foreground/6 ps-2 pe-1 text-xs leading-4.5 font-medium text-secondary-foreground has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50";

export const comboboxChipRemoveClassName =
    "flex size-4 cursor-pointer items-center justify-center rounded-sm text-icon outline-ring transition-colors duration-100 ease-linear hover:text-icon-hover focus-visible:outline-2 [&_svg]:size-3 [&_svg]:stroke-[2.5px]";

export const comboboxChipsInputClassName = "min-w-16";
