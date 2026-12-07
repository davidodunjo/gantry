import { popupMotionClassName, popupSurfaceClassName } from "@registry/styles/popover";

export const menuSubmenuSideOffset = -6;

export const menuContentClassName = `z-50 flex max-h-(--available-height) w-56 flex-col gap-px min-w-(--anchor-width) overflow-x-hidden overflow-y-auto p-1 select-none ${popupSurfaceClassName} ${popupMotionClassName}`;

export const menuGroupClassName = "flex flex-col gap-px";

export const contextMenuContentClassName = "w-54";

export const contextMenuTriggerClassName = "select-none";

export const menuSubContentClassName = "w-50 min-w-0";

const menuItemBaseClassName =
    "relative flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-md px-1.5 text-sm font-medium text-secondary-foreground outline-ring transition-colors duration-100 ease-linear outline-none select-none focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-highlighted:bg-accent data-highlighted:text-accent-foreground data-inset:ps-7.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px] [&_svg:not([class*='text-'])]:text-icon";

export const menuItemClassName = `${menuItemBaseClassName} data-[variant=destructive]:text-destructive data-[variant=destructive]:[&_svg]:text-destructive`;

export const menuSubTriggerClassName = `${menuItemBaseClassName} data-open:bg-accent data-open:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground`;

export const menuSubTriggerIconClassName = "ms-auto rtl:rotate-180";

export const menuCheckItemClassName = menuItemBaseClassName;

export const menuItemIndicatorClassName =
    "pointer-events-none flex size-4 shrink-0 items-center justify-center [&_svg:not([class*='text-'])]:text-foreground";

export const menuLabelClassName =
    "px-1.5 pt-1.5 pb-1 text-xs leading-4.5 font-medium text-muted-foreground data-inset:ps-7.5";

export const menuSeparatorClassName = "mx-2 my-1 h-px shrink-0 bg-border";

export const menuShortcutClassName =
    "ms-auto shrink-0 ps-1 pe-1 text-xs leading-4.5 font-medium text-icon-hover";
