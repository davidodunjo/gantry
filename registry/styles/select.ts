// Select's look, shared by the UI SDK and Base UI versions, and reused by Combobox and Native
// Select for their fields. Copied from Untitled UI's Select: a bg-primary field with shadow-xs and
// a 1px border-primary ring that turns into a 2px brand ring on focus or while open, an 8px radius,
// medium text-primary value, fg-quaternary chevron, and a list on the popover surface, as wide as
// the field and 4px below it, whose items are inset 6px with a 6px radius and a check on the right.
// Sizes follow Gantry's rule: Untitled's sm is `default`, then md and lg.
import { popupMotionClassName, popupSurfaceClassName } from "@registry/styles/popover";

export const selectSizeNames = ["default", "md", "lg"] as const;

export type SelectSize = (typeof selectSizeNames)[number];

// The field every select-like control shares.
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

export const selectIconClassNames: Record<SelectSize, string> = {
    default: "ms-auto size-4 stroke-[2.25px] text-icon",
    md: "ms-auto size-4 stroke-[2.25px] text-icon",
    lg: "ms-auto size-5 text-icon",
};

const listHeightClassNames: Record<SelectSize, string> = {
    default: "max-h-[min(14rem,var(--available-height))]",
    md: "max-h-[min(16rem,var(--available-height))]",
    lg: "max-h-[min(20rem,var(--available-height))]",
};

// The popup only frames the list. The list scrolls on its own, so the scroll arrows can float
// over its top and bottom edges without ever taking up a row: arrows in the scroll flow push the
// rows around as they appear and disappear, which makes the list jump while you hover it.
export function selectContentClassName(size: SelectSize) {
    return `relative isolate z-50 flex w-(--anchor-width) flex-col overflow-hidden ${listHeightClassNames[size]} ${popupSurfaceClassName} ${popupMotionClassName}`;
}

// Combobox's popup scrolls as a whole, around its empty state and list, with no visible scrollbar.
export function selectScrollingPopupClassName(size: SelectSize) {
    return `scrollbar-hidden relative isolate z-50 flex w-(--anchor-width) flex-col gap-px overflow-x-hidden overflow-y-auto overscroll-contain p-1 ${listHeightClassNames[size]} ${popupSurfaceClassName} ${popupMotionClassName}`;
}

// No visible scrollbar: the floating arrows scroll the list.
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

// Resting the pointer on an arrow scrolls the list that way; each hides when that end is reached.
// They float over the list's edge on a fade, so the rows underneath never move.
const selectScrollButtonBaseClassName =
    "pointer-events-auto absolute inset-x-0 z-10 flex h-7 cursor-default items-center justify-center text-icon transition-opacity duration-150 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 [&_svg]:size-4 [&_svg]:stroke-[2.25px]";

export const selectScrollUpButtonClassName = `${selectScrollButtonBaseClassName} top-0 rounded-t-lg bg-linear-to-b from-popover from-55% to-transparent`;

export const selectScrollDownButtonClassName = `${selectScrollButtonBaseClassName} bottom-0 rounded-b-lg bg-linear-to-t from-popover from-55% to-transparent`;
