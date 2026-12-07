// Sheet's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's slideout menus:
// a 70% overlay with no blur that fades in over 300ms and out over 500ms, a 400px panel on bg-primary
// with a 1px border-secondary_alt ring and shadow-xl that slides in from its edge over 300ms and out
// over 500ms, leaving at least 24px of page (40px from md) on the other side, with Untitled's top-bordered
// footer and 36px close button 12px from the corner. Spacing is Gantry's Tight density, as in Dialog:
// 16px padding, 12px between sections, a 16px title, and footer buttons at their natural width on the
// right, stacked on phones with the main action on top. Untitled only slides from the right; the
// other sides mirror it.

export const sheetOverlayClassName =
    "fixed inset-0 isolate z-50 bg-overlay/70 transition-opacity duration-300 ease-linear data-ending-style:opacity-0 data-ending-style:duration-500 data-starting-style:opacity-0";

export const sheetContentClassName =
    "fixed z-50 m-0 flex flex-col gap-3 overflow-y-auto border-0 bg-background p-0 text-foreground shadow-xl ring-1 ring-border outline-hidden transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] data-ending-style:duration-500 data-[side=bottom]:inset-x-0 data-[side=bottom]:bottom-0 data-[side=bottom]:max-h-[calc(100dvh-24px)] data-[side=bottom]:data-ending-style:translate-y-full data-[side=bottom]:data-starting-style:translate-y-full data-[side=left]:inset-y-0 data-[side=left]:left-0 data-[side=left]:h-dvh data-[side=left]:w-[calc(100%-24px)] data-[side=left]:max-w-100 data-[side=left]:data-ending-style:-translate-x-full data-[side=left]:data-starting-style:-translate-x-full data-[side=right]:inset-y-0 data-[side=right]:right-0 data-[side=right]:left-auto data-[side=right]:h-dvh data-[side=right]:w-[calc(100%-24px)] data-[side=right]:max-w-100 data-[side=right]:data-ending-style:translate-x-full data-[side=right]:data-starting-style:translate-x-full data-[side=top]:inset-x-0 data-[side=top]:top-0 data-[side=top]:max-h-[calc(100dvh-24px)] data-[side=top]:data-ending-style:-translate-y-full data-[side=top]:data-starting-style:-translate-y-full md:data-[side=left]:w-[calc(100%-40px)] md:data-[side=right]:w-[calc(100%-40px)]";

export const sheetCloseButtonClassName = "absolute top-3 right-3";

export const sheetHeaderClassName = "flex flex-col gap-0.5 px-4 pt-4 pe-12";

export const sheetFooterClassName =
    "mt-auto flex flex-col-reverse gap-2 p-4 shadow-[inset_0_1px_0_0] shadow-border sm:flex-row sm:justify-end";

export const sheetTitleClassName = "text-base font-medium text-foreground";

export const sheetDescriptionClassName = "text-sm text-muted-foreground";
