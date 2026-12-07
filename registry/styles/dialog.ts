// Dialog's look, shared by the UI SDK and Base UI versions. Copied from Untitled UI's modals:
// a 70% overlay with a 6px blur, a 400px panel with a 16px radius (12px on phones, where it sits at
// the bottom), shadow-xl, a 300ms ease-out fade and zoom from 95% in and 200ms ease-in out, header
// padding 20/16px (24px from sm), a 20px gap before the body, and a footer whose buttons share the
// width, stacked on phones with the main action on top.

export const dialogOverlayClassName =
    "fixed inset-0 isolate z-50 bg-overlay/70 backdrop-blur-[6px] transition-opacity duration-300 ease-out data-ending-style:opacity-0 data-ending-style:duration-200 data-ending-style:ease-in data-starting-style:opacity-0";

export const dialogContentClassName =
    "fixed bottom-[clamp(16px,8vh,64px)] left-1/2 z-50 m-0 flex max-h-[calc(100dvh-16px-clamp(16px,8vh,64px))] w-[calc(100%-32px)] -translate-x-1/2 flex-col gap-3 overflow-y-auto rounded-xl border-0 bg-background p-4 text-foreground shadow-xl outline-hidden transition-[opacity,scale] duration-300 ease-out data-ending-style:scale-95 data-ending-style:opacity-0 data-ending-style:duration-200 data-ending-style:ease-in data-starting-style:scale-95 data-starting-style:opacity-0 sm:top-1/2 sm:bottom-auto sm:max-h-[calc(100dvh-64px)] sm:max-w-100 sm:-translate-y-1/2";

export const dialogCloseButtonClassName = "absolute top-3 right-3";

export const dialogHeaderClassName = "flex flex-col gap-0.5 pe-8";

// Gantry's Tight density: buttons at their natural width on the right, stacked on phones.
export const dialogFooterClassName = "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end";

export const dialogTitleClassName = "text-base font-medium text-foreground";

export const dialogDescriptionClassName = "text-sm text-muted-foreground";
