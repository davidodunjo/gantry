export const messageScrollerClassName = "relative flex min-h-0 flex-col overflow-hidden";

export const messageScrollerViewportClassName =
    "min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-3 outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2";

export const messageScrollerContentClassName = "flex min-h-full flex-col justify-end gap-4";

export const messageScrollerJumpClassName =
    "absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full transition-[opacity,translate,color,background-color,box-shadow] duration-150 ease-out data-hidden:pointer-events-none data-hidden:translate-y-1 data-hidden:opacity-0 motion-reduce:transition-none";
