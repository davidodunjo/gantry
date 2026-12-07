// Toast's look, shared by Toast and Sonner on the UI SDK and Base UI bases. Copied from Untitled UI's
// notifications: 384px wide in the bottom-right corner (inset 16px, full width on phones), a 12px
// radius, bg-primary_alt, shadow-lg and a 1px border-secondary_alt ring, 16px padding, Untitled's
// 20px outline featured icon (two faint rings), 14px medium title over a 14px fg-secondary
// description 4px apart, text actions 12px below and 12px apart, and a 36px close button 8px from the
// corner. Below md the icon sits above the text, as Untitled's does. Icons are monochrome; errors are
// red. The stacking and swiping belong to each base.

export const toastViewportClassName =
    "fixed inset-x-4 bottom-4 z-50 mx-auto w-auto max-w-sm outline-none sm:right-4 sm:left-auto sm:mx-0 sm:w-full";

export const toastSurfaceClassName =
    "rounded-xl bg-popover text-popover-foreground shadow-lg ring-1 ring-border outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const toastContentClassName =
    "relative flex h-full flex-col gap-4 overflow-hidden p-4 md:flex-row";

export const toastIconClassName =
    "relative flex size-5 shrink-0 items-center justify-center text-muted-foreground before:absolute before:size-7 before:rounded-full before:border-2 before:border-current/30 after:absolute after:size-9.5 after:rounded-full after:border-2 after:border-current/10 data-[type=error]:text-destructive [&_svg]:size-5";

export const toastBodyClassName = "flex min-w-0 flex-1 flex-col gap-3 pe-8 md:pt-0.5";

export const toastTextClassName = "flex flex-col gap-1";

export const toastTitleClassName = "text-sm font-medium text-foreground";

export const toastDescriptionClassName = "text-sm text-secondary-foreground";

export const toastActionsClassName = "flex gap-3 empty:hidden";

export const toastActionClassName =
    "cursor-pointer rounded text-sm font-medium text-foreground outline-ring transition-colors duration-100 ease-linear hover:text-secondary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

export const toastCloseClassName = "absolute top-2 right-2";
