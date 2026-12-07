// Sidebar's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's app
// navigation (sidebar-simple): a bg-primary column with a border-secondary edge, nav rows with a
// 6px radius, 14px medium text-secondary and a 20px fg-quaternary icon, a bg-secondary current
// row, a bg-primary_hover hover, collapsible groups that nest children under a 40px inset,
// sub-headings in 12px text-quaternary, and a footer for account and support. Spacing is Tight:
// 32px rows, 8px column padding, 256px wide (Untitled's is 280px), 56px when collapsed to icons.
export const sidebarCollapsibleNames = ["none", "icon"] as const;

export const sidebarSideNames = ["left", "right"] as const;

export type SidebarCollapsible = (typeof sidebarCollapsibleNames)[number];
export type SidebarSide = (typeof sidebarSideNames)[number];

export const sidebarWrapperClassName = "group/sidebar-wrapper flex min-h-0 w-full";

export const sidebarClassName =
    "group/sidebar flex h-full shrink-0 flex-col overflow-hidden bg-card text-card-foreground transition-[width] duration-200 ease-out data-[side=left]:border-e data-[side=right]:border-s data-[state=collapsed]:data-[collapsible=icon]:w-14 w-64";

export const sidebarInsetClassName = "relative flex min-w-0 flex-1 flex-col";

export const sidebarHeaderClassName = "flex flex-col gap-3 p-3 pb-1";

export const sidebarContentClassName =
    "flex min-h-0 flex-1 flex-col gap-3 overflow-x-hidden overflow-y-auto px-2 py-2";

export const sidebarFooterClassName = "mt-auto flex flex-col gap-1 p-2";

export const sidebarSeparatorClassName = "mx-2 my-1 h-px shrink-0 bg-border";

export const sidebarGroupClassName = "flex flex-col gap-px";

// Untitled's sub-heading: 12px medium text-quaternary above the rows.
export const sidebarGroupLabelClassName =
    "flex h-6 items-center px-2 text-xs leading-4.5 font-medium text-icon-hover transition-opacity duration-200 group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:h-0 group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:opacity-0";

export const sidebarGroupContentClassName = "flex flex-col";

export const sidebarMenuClassName = "flex min-w-0 flex-col gap-px";

export const sidebarMenuItemClassName = "group/menu-item relative";

export const sidebarMenuButtonClassName =
    "group/menu-button relative flex h-8 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-start text-sm font-medium text-secondary-foreground outline-ring transition-colors duration-100 ease-linear select-none hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:bg-secondary aria-[current=page]:hover:bg-tertiary data-active:bg-secondary data-active:hover:bg-tertiary aria-expanded:bg-accent data-disabled:pointer-events-none data-disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:not([data-slot])]:flex-1 [&>span:not([data-slot])]:truncate [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5 [&_svg:not([class*='text-'])]:text-icon data-active:[&_svg:not([class*='text-'])]:text-icon-hover aria-[current=page]:[&_svg:not([class*='text-'])]:text-icon-hover group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:justify-center group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:[&>span:not([data-slot=sidebar-menu-badge])]:hidden group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:[&>[data-slot=sidebar-menu-chevron]]:hidden";

export const sidebarMenuBadgeClassName =
    "pointer-events-none ms-auto shrink-0 text-xs leading-4.5 font-medium text-icon-hover select-none group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:hidden";

export const sidebarMenuChevronClassName =
    "ms-auto size-4 shrink-0 stroke-[2.5px] text-icon transition-transform duration-150 group-aria-expanded/menu-button:-scale-y-100";

// Children sit under a 40px inset (Untitled's collapsible-child), so the parent's icon stays the anchor.
export const sidebarMenuSubClassName =
    "flex min-w-0 flex-col gap-px py-px ps-8 group-data-[state=collapsed]/sidebar:group-data-[collapsible=icon]/sidebar:hidden";

export const sidebarMenuSubItemClassName = "relative";

export const sidebarMenuSubButtonClassName =
    "flex h-8 w-full cursor-pointer items-center gap-2 overflow-hidden rounded-md px-2 text-sm font-medium text-secondary-foreground outline-ring transition-colors duration-100 ease-linear hover:bg-accent hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 aria-[current=page]:bg-secondary aria-[current=page]:hover:bg-tertiary data-active:bg-secondary [&>span:last-child]:truncate";
