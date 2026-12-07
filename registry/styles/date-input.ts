// Date Input's look, shared by the UI SDK and Base UI versions and used inside Date Picker and Date
// Range Picker. Copied from Untitled UI's InputDate: Input's field (bg-primary, shadow-xs, a 1px
// border-primary ring that turns into a 2px brand ring while a segment has focus, red while
// invalid), Input's sizes, and segments with 2px side padding and a 4px radius in tabular figures
// that fill solid brand with white medium text while focused, uppercase text-placeholder while
// empty, and fg-quaternary separators.
import {
    fieldInvalidRingClassName,
    fieldSurfaceClassName,
    type InputSize,
} from "@registry/styles/input";

export const dateInputSizeNames = ["default", "md", "lg"] as const;

export type DateInputSize = InputSize;

const dateInputSizeClassNames: Record<DateInputSize, string> = {
    default: "px-3 py-2 text-sm has-[>svg]:ps-2.5 [&>svg]:size-4 [&>svg]:stroke-[2.25px]",
    md: "px-3 py-2 text-base has-[>svg]:ps-3 [&>svg]:size-5",
    lg: "px-3.5 py-2.5 text-base has-[>svg]:ps-3.5 [&>svg]:size-5",
};

export function dateInputClassName(size: DateInputSize) {
    return `flex w-full min-w-0 items-center gap-2 ${fieldSurfaceClassName} ${fieldInvalidRingClassName} focus-within:ring-2 focus-within:ring-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg]:text-icon ${dateInputSizeClassNames[size]}`;
}

export const dateInputSegmentsClassName = "flex min-w-0 flex-1 items-center";

export const dateInputSegmentClassName =
    "field-sizing-content rounded-sm bg-transparent px-0.5 text-center text-foreground tabular-nums caret-transparent outline-hidden placeholder:text-icon-hover placeholder:uppercase focus:bg-primary focus:font-medium focus:text-primary-foreground focus:placeholder:text-primary-foreground data-empty:text-icon-hover data-empty:uppercase disabled:cursor-not-allowed data-[type=literal]:text-icon";

export type DateInputProps = {
    value?: string | null;
    defaultValue?: string | null;
    onValueChange?: (value: string | null) => void;
    min?: string;
    max?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    locale?: string;
    size?: DateInputSize;
    // A leading calendar icon, as Untitled's examples show.
    icon?: boolean;
    id?: string;
    className?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-invalid"?: boolean;
};
