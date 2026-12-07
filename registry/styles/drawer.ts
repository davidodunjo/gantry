// Drawer's look, shared by the UI SDK and Base UI versions. Untitled UI has no draggable drawer, so
// it wears Sheet's look (Untitled's slideout menus): the same 70% overlay, bg-primary with a 1px
// border-secondary_alt ring and shadow-xl, 400px wide from the sides, and Untitled's 16px modal radius
// on the corners that face the page. A bottom or top drawer stops 96px short of the far edge and
// carries a 40px by 4px handle. Spacing is Gantry's Tight density, as in Dialog. The sliding
// itself belongs to each base: Base UI sets `data-swipe-direction`, UI SDK sets `data-side`.

export const drawerOverlayClassName = "bg-overlay/70";

export const drawerSurfaceClassName =
    "group/drawer flex flex-col bg-background text-foreground shadow-xl ring-1 ring-border outline-hidden data-[side=bottom]:max-h-[calc(100dvh-6rem)] data-[side=bottom]:rounded-t-2xl data-[side=left]:h-full data-[side=left]:w-[calc(100%-24px)] data-[side=left]:max-w-100 data-[side=left]:rounded-r-2xl data-[side=right]:h-full data-[side=right]:w-[calc(100%-24px)] data-[side=right]:max-w-100 data-[side=right]:rounded-l-2xl data-[side=top]:max-h-[calc(100dvh-6rem)] data-[side=top]:rounded-b-2xl data-[swipe-direction=down]:max-h-[calc(100dvh-6rem)] data-[swipe-direction=down]:rounded-t-2xl data-[swipe-direction=left]:w-[calc(100%-24px)] data-[swipe-direction=left]:max-w-100 data-[swipe-direction=left]:rounded-r-2xl data-[swipe-direction=right]:w-[calc(100%-24px)] data-[swipe-direction=right]:max-w-100 data-[swipe-direction=right]:rounded-l-2xl data-[swipe-direction=up]:max-h-[calc(100dvh-6rem)] data-[swipe-direction=up]:rounded-b-2xl";

export const drawerHandleClassName =
    "mx-auto my-3 h-1 w-10 shrink-0 cursor-grab rounded-full bg-input active:cursor-grabbing";

// Tight density: 16px padding, 12px between sections, text left-aligned.
export const drawerBodyClassName =
    "flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain";

export const drawerHeaderClassName = "flex shrink-0 flex-col gap-0.5 px-4 pt-4";

// Buttons at their natural width on the right, stacked on phones with the main action on top.
export const drawerFooterClassName =
    "mt-auto flex shrink-0 flex-col-reverse gap-2 px-4 pb-4 sm:flex-row sm:justify-end";

export const drawerTitleClassName = "text-base font-medium text-foreground";

export const drawerDescriptionClassName = "text-sm text-balance text-muted-foreground";
