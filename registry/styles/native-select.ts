import type { SelectSize } from "@registry/styles/select";

export const nativeSelectWrapperClassName =
    "group/native-select relative grid w-full items-center has-[select:disabled]:opacity-50";

const selectSizeClassNames: Record<SelectSize, string> = {
    default: "py-2 ps-3 pe-9 text-sm",
    md: "py-2 ps-3 pe-9 text-base",
    lg: "py-2.5 ps-3.5 pe-10 text-base",
};

export function nativeSelectClassName(size: SelectSize) {
    return `w-full cursor-pointer appearance-none rounded-lg bg-background font-medium text-foreground shadow-xs ring-1 ring-input outline-hidden transition-shadow duration-100 ease-linear ring-inset focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed ${selectSizeClassNames[size]}`;
}

const iconSizeClassNames: Record<SelectSize, string> = {
    default: "end-2.5 size-4 stroke-[2.25px]",
    md: "end-3 size-4 stroke-[2.25px]",
    lg: "end-3 size-5",
};

export function nativeSelectIconClassName(size: SelectSize) {
    return `pointer-events-none absolute text-icon select-none ${iconSizeClassNames[size]}`;
}

export const nativeSelectOptionClassName = "bg-[Canvas] text-[CanvasText]";
