// Navbar's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's header
// navigation (the app one): a bg-primary bar with a border-secondary bottom edge, the logo at the
// start, nav buttons with a 6px radius and 14px medium text, a bg-secondary current item and a
// bg-primary_hover hover, icon actions at the end, and an optional second row of sub-navigation.
// Spacing is Tight: a 56px bar (Untitled's is 64px), 32px nav buttons, a 48px second row.
export const navbarClassName = "flex flex-col bg-card text-card-foreground";

export const navbarRowClassName =
    "flex w-full items-center gap-3 border-b px-3 md:px-6 data-[row=primary]:h-14 data-[row=secondary]:h-12";

export const navbarBrandClassName =
    "me-1 flex shrink-0 items-center gap-2 rounded-xs text-base font-medium text-foreground outline-ring focus-visible:outline-2 focus-visible:outline-offset-2";

export const navbarNavClassName = "min-w-0 overflow-x-auto";

export const navbarListClassName = "flex items-center gap-0.5";

export const navbarItemClassName =
    "group/navbar-item relative inline-flex h-8 cursor-pointer items-center justify-center gap-1 rounded-md px-2.5 text-sm font-medium whitespace-nowrap text-secondary-foreground outline-ring transition-colors duration-100 ease-linear select-none hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:bg-secondary aria-[current=page]:hover:bg-tertiary data-disabled:pointer-events-none data-disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg:not([class*='text-'])]:text-icon";

// Icon-only nav buttons are 32px squares.
export const navbarIconItemClassName = "w-8 px-0";

export const navbarActionsClassName = "ms-auto flex shrink-0 items-center gap-2";
