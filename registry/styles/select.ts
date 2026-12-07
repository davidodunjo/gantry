import { popupMotionClassName, popupSurfaceClassName } from "@registry/styles/popover";

export const selectSizeNames = ["default", "md", "lg"] as const;

export type SelectSize = (typeof selectSizeNames)[number];

export const fieldClassName =
    "relative flex w-full items-center rounded-lg bg-background text-foreground shadow-xs ring-1 ring-input outline-hidden transition-shadow duration-100 ease-linear ring-inset data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const fieldFocusClassName =
    "focus:ring-2 focus:ring-primary data-open:ring-2 data-open:ring-primary data-popup-open:ring-2 data-popup-open:ring-primary";

export const fieldSizeClassNames: Record<SelectSize, string> = {
    default: "gap-2 py-2 ps-3 pe-2.5 text-sm",
    md: "gap-2 px-3 py-2 text-base",
    lg: "gap-2 px-3.5 py-2.5 text-base",
};

export const selectTriggerClassName = `${fieldClassName} ${fieldFocusClassName} cursor-pointer justify-between text-start font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:font-normal data-placeholder:text-icon-hover [&_svg]:pointer-events-none [&_svg]:shrink-0`;

export const selectValueClassName = "flex min-w-0 flex-1 items-center gap-2 truncate";

const smallIconClassName = "ms-auto size-4 stroke-[2.25px] text-icon";

export const selectIconClassNames: Record<SelectSize, string> = {
    default: smallIconClassName,
    md: smallIconClassName,
    lg: "ms-auto size-5 text-icon",
};

const listHeightClassNames: Record<SelectSize, string> = {
    default: "max-h-[min(14rem,var(--available-height))]",
    md: "max-h-[min(16rem,var(--available-height))]",
    lg: "max-h-[min(20rem,var(--available-height))]",
};

function popupClassName(size: SelectSize, layoutClassName: string) {
    return `${layoutClassName} ${listHeightClassNames[size]} ${popupSurfaceClassName} ${popupMotionClassName}`;
}

export function selectContentClassName(size: SelectSize) {
    return popupClassName(
        size,
        "relative isolate z-50 flex w-(--anchor-width) flex-col overflow-hidden",
    );
}

export function selectScrollingPopupClassName(size: SelectSize) {
    return popupClassName(
        size,
        "scrollbar-hidden relative isolate z-50 flex w-(--anchor-width) flex-col gap-px overflow-x-hidden overflow-y-auto overscroll-contain p-1",
    );
}

export const selectListClassName =
    "scrollbar-hidden relative flex min-h-0 flex-1 flex-col gap-px overflow-x-hidden overflow-y-auto overscroll-contain p-1";

const itemSizeClassNames: Record<SelectSize, string> = {
    default:
        "h-8 gap-2 px-1.5 text-sm [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
    md: "h-9 gap-2 px-2 text-base [&_svg:not([class*='size-'])]:size-5",
    lg: "h-10 gap-2 px-2 text-base [&_svg:not([class*='size-'])]:size-5",
};

export function selectItemClassName(size: SelectSize) {
    return `relative flex shrink-0 cursor-pointer items-center rounded-md font-medium text-secondary-foreground outline-hidden select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-selected:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-icon ${itemSizeClassNames[size]}`;
}

export const selectItemTextClassName = "flex min-w-0 flex-1 items-center gap-2 truncate";

export const selectItemIndicatorClassName =
    "ms-auto flex shrink-0 items-center [&_svg:not([class*='text-'])]:text-foreground";

export const selectLabelClassName =
    "px-1.5 pt-1.5 pb-1 text-xs leading-4.5 font-medium text-muted-foreground";

export const selectGroupClassName = "flex flex-col gap-px";

export const selectSeparatorClassName = "pointer-events-none mx-2 my-1 h-px shrink-0 bg-border";

const selectScrollButtonBaseClassName =
    "pointer-events-auto absolute inset-x-0 z-10 flex h-7 cursor-default items-center justify-center text-icon transition-opacity duration-150 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 [&_svg]:size-4 [&_svg]:stroke-[2.25px]";

export const selectScrollUpButtonClassName = `${selectScrollButtonBaseClassName} top-0 rounded-t-lg bg-linear-to-b from-popover from-55% to-transparent`;

export const selectScrollDownButtonClassName = `${selectScrollButtonBaseClassName} bottom-0 rounded-b-lg bg-linear-to-t from-popover from-55% to-transparent`;
