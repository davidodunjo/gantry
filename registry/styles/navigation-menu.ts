// Navigation Menu's look, shared by the UI SDK and Base UI versions. The triggers and links are
// Navbar's nav buttons (Untitled's header navigation: 6px radius, 14px medium text, a bg-secondary
// current item, bg-primary_hover hover) with a 16px chevron that flips while open. Panels are the
// shared popup surface (popover.ts) holding two-line rows: a 14px medium title over a 12px muted
// hint, as Menu's rows do. Panels slide 48px sideways when the pointer moves to another trigger.
import { navbarItemClassName } from "@registry/styles/navbar";
import { popupSurfaceClassName } from "@registry/styles/popover";

export const navigationMenuClassName =
    "group/navigation-menu relative flex max-w-max flex-1 items-center justify-center";

export const navigationMenuListClassName = "flex flex-1 list-none items-center gap-0.5";

export const navigationMenuItemClassName = "relative";

export const navigationMenuTriggerClassName = `${navbarItemClassName} group/trigger gap-1 data-popup-open:bg-accent data-popup-open:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground`;

export const navigationMenuTriggerIconClassName =
    "size-4 shrink-0 stroke-[2.5px] text-icon transition-transform duration-150 ease-out group-data-open/trigger:-scale-y-100 group-data-popup-open/trigger:-scale-y-100";

export const navigationMenuContentClassName =
    "w-72 p-1 transition-[opacity,translate] duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0";

// UI SDK says which way content moves with `data-motion`; Base UI with `data-activation-direction`.
export const navigationMenuUiSdkMotionClassName =
    "data-[motion=from-end]:data-starting-style:translate-x-12 data-[motion=to-end]:data-ending-style:translate-x-12 data-[motion=from-start]:data-starting-style:-translate-x-12 data-[motion=to-start]:data-ending-style:-translate-x-12";

export const navigationMenuBaseMotionClassName =
    "data-[activation-direction=right]:data-starting-style:translate-x-12 data-[activation-direction=right]:data-ending-style:-translate-x-12 data-[activation-direction=left]:data-starting-style:-translate-x-12 data-[activation-direction=left]:data-ending-style:translate-x-12";

export const navigationMenuViewportClassName = `z-50 overflow-hidden ${popupSurfaceClassName}`;

// UI SDK's viewport follows the open panel's size; panels sit inside it at the top start.
export const navigationMenuUiSdkViewportClassName = `${navigationMenuViewportClassName} h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) transition-[width,height,left,top,opacity] duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 *:data-[slot=navigation-menu-content]:absolute *:data-[slot=navigation-menu-content]:start-0 *:data-[slot=navigation-menu-content]:top-0 *:data-[slot=navigation-menu-content]:max-h-(--available-height) *:data-[slot=navigation-menu-content]:overflow-y-auto`;

export const navigationMenuBasePositionerClassName =
    "isolate z-50 h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-200 ease-out data-instant:transition-none";

export const navigationMenuBasePopupClassName = `relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin) transition-[opacity,width,height,scale,translate] duration-200 ease-out data-ending-style:opacity-0 data-starting-style:opacity-0 ${popupSurfaceClassName}`;

export const navigationMenuBaseViewportClassName = "relative size-full overflow-hidden";

// A panel link: a 32px-minimum row inset 6px, a bg-accent hover and a bg-secondary current page.
export const navigationMenuLinkClassName =
    "flex min-h-8 w-full cursor-pointer flex-col justify-center rounded-md px-1.5 py-1 text-start text-sm leading-4 font-medium text-secondary-foreground outline-ring transition-colors duration-100 ease-linear select-none hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:bg-secondary data-[current]:bg-secondary data-[active]:bg-secondary data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0 [&_svg:not([class*='text-'])]:text-icon";

// A top-level link in the bar looks like a Navbar item, not a panel row.
export const navigationMenuBarLinkClassName = navbarItemClassName;

export const navigationMenuLinkHintClassName =
    "text-xs leading-4 font-normal text-muted-foreground";
