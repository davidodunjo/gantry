// Resizable's look, shared by the UI SDK and Base UI versions. Untitled UI has no resizable
// panels, so the handle is a 1px border-secondary rule (the Separator's line) with a 12px hit
// area, that darkens on hover, while dragging and on keyboard focus. `withHandle` adds a small
// raised grip. Panels are unstyled.
export const resizableDirectionNames = ["horizontal", "vertical"] as const;

export type ResizableDirection = (typeof resizableDirectionNames)[number];

export function resizableGroupClassName(direction: ResizableDirection) {
    return `flex size-full ${direction === "vertical" ? "flex-col" : "flex-row"}`;
}

export const resizablePanelClassName =
    "min-h-0 min-w-0 shrink grow-(--panel-grow) basis-0 overflow-hidden";

export const resizableHandleClassName =
    "group/handle relative flex shrink-0 touch-none items-center justify-center bg-border outline-hidden transition-colors duration-100 ease-linear select-none after:absolute after:content-[''] hover:bg-input data-[dragging]:bg-icon-hover data-[resize-handle-active]:bg-icon-hover focus-visible:bg-icon-hover aria-[orientation=vertical]:w-px aria-[orientation=vertical]:cursor-col-resize aria-[orientation=vertical]:after:inset-y-0 aria-[orientation=vertical]:after:left-1/2 aria-[orientation=vertical]:after:w-3 aria-[orientation=vertical]:after:-translate-x-1/2 aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:cursor-row-resize aria-[orientation=horizontal]:after:inset-x-0 aria-[orientation=horizontal]:after:top-1/2 aria-[orientation=horizontal]:after:h-3 aria-[orientation=horizontal]:after:-translate-y-1/2";

export const resizableGripClassName =
    "z-10 flex h-5 w-3 shrink-0 items-center justify-center rounded-sm bg-background text-icon shadow-xs-skeuomorphic ring-1 ring-input group-aria-[orientation=horizontal]/handle:rotate-90 [&_svg]:size-3";
