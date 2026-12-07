// Menubar's look, shared by the UI SDK and Base UI versions. Untitled UI has no menubar, so the bar is
// its button group's frame (bg-primary, a 1px border-primary ring, shadow-xs, an 8px radius) holding
// 32px triggers with the menu's Tight padding and radius, which fill with bg-primary_hover on hover
// and while their menu is open. The menus are Dropdown Menu's, opening 4px below the bar and lined up
// with its edge.

export const menubarClassName =
    "flex h-10 w-fit items-center gap-0.5 rounded-lg bg-foreground/6 p-1";

export const menubarTriggerClassName =
    "flex h-8 cursor-pointer items-center rounded-md px-2.5 text-sm font-medium text-secondary-foreground outline-ring transition-colors duration-100 ease-linear outline-none select-none hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:outline-offset-2 data-popup-open:bg-thumb data-popup-open:text-accent-foreground data-popup-open:shadow-xs-skeuomorphic data-open:bg-thumb data-open:text-accent-foreground data-open:shadow-xs-skeuomorphic aria-expanded:bg-thumb aria-expanded:shadow-xs-skeuomorphic data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const menubarContentSideOffset = 8;

export const menubarContentAlignOffset = -4;
