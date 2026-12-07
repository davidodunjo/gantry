// Number Input's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's
// InputNumber: Input's field and sizes with an outline in place of the ring (1px border-primary,
// 2px brand while focus is inside, red while invalid), so the step buttons can fill on hover without
// covering the edge. `vertical` stacks two 28px chevron buttons on the end edge with border-primary
// dividers; `horizontal` puts ghost minus and plus buttons either side of a centred value.
import type { InputSize } from "@registry/styles/input";

export const numberInputSizeNames = ["default", "md", "lg"] as const;

export type NumberInputSize = InputSize;

export const numberInputOrientationNames = ["vertical", "horizontal"] as const;

export type NumberInputOrientation = (typeof numberInputOrientationNames)[number];

export const numberInputClassName =
    "relative flex w-full items-stretch overflow-hidden rounded-lg bg-background text-foreground shadow-xs outline-1 -outline-offset-1 outline-input transition-[outline-color] duration-100 ease-linear focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-primary has-aria-invalid:outline-destructive/40 has-aria-invalid:focus-within:outline-destructive data-invalid:outline-destructive/40 data-disabled:cursor-not-allowed data-disabled:opacity-50";

const controlSizeClassNames: Record<NumberInputSize, string> = {
    default: "px-3 py-2 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-3.5 py-2.5 text-base",
};

export function numberInputControlClassName(
    size: NumberInputSize,
    orientation: NumberInputOrientation,
) {
    return `m-0 w-full min-w-0 bg-transparent text-foreground tabular-nums outline-hidden placeholder:text-icon-hover disabled:cursor-not-allowed ${orientation === "horizontal" ? "text-center" : ""} ${controlSizeClassNames[size]}`;
}

export function numberInputSteppersClassName(size: NumberInputSize) {
    return `flex shrink-0 flex-col border-s border-input ${size === "lg" ? "w-7.5" : "w-7"}`;
}

export function numberInputStepperClassName(size: NumberInputSize) {
    return `flex flex-1 cursor-pointer items-center justify-center text-icon outline-hidden transition duration-100 ease-linear not-first:border-t not-first:border-input hover:bg-accent hover:text-icon-hover focus-visible:bg-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent ${size === "lg" ? "[&_svg]:size-3.5 [&_svg]:stroke-[2.57px]" : "[&_svg]:size-3 [&_svg]:stroke-3"}`;
}

// The horizontal buttons are squares as tall as the field with 20px icons, as Untitled's are.
const sideButtonSizeClassNames: Record<NumberInputSize, string> = {
    default: "w-9",
    md: "w-10",
    lg: "w-11",
};

export function numberInputSideButtonClassName(size: NumberInputSize) {
    return `flex shrink-0 cursor-pointer items-center justify-center text-muted-foreground outline-hidden transition duration-100 ease-linear hover:bg-accent focus-visible:bg-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-transparent [&_svg]:size-5 [&_svg]:text-icon hover:[&_svg]:text-icon-hover ${sideButtonSizeClassNames[size]}`;
}

export type NumberInputProps = {
    value?: number | null;
    defaultValue?: number | null;
    onValueChange?: (value: number | null) => void;
    min?: number;
    max?: number;
    step?: number;
    // Intl.NumberFormat options, such as { style: "currency", currency: "USD" }.
    format?: Intl.NumberFormatOptions;
    locale?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    placeholder?: string;
    size?: NumberInputSize;
    orientation?: NumberInputOrientation;
    id?: string;
    className?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-invalid"?: boolean;
};
