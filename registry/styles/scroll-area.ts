export const scrollAreaClassName = "group/scroll-area relative overflow-hidden";

export const scrollAreaViewportClassName =
    "size-full rounded-[inherit] outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2";

const scrollbarBase =
    "absolute z-10 flex touch-none bg-clip-content opacity-0 transition-opacity duration-150 ease-linear select-none group-focus-within/scroll-area:opacity-100 group-hover/scroll-area:opacity-100 data-[scrolling]:opacity-100";

export const scrollbarClassNames = {
    vertical: `${scrollbarBase} inset-y-0 end-0 w-3 flex-col px-[3px] py-[7px]`,
    horizontal: `${scrollbarBase} inset-x-0 bottom-0 h-3 flex-row px-[7px] py-[3px]`,
};

export const scrollbarTrackClassName = "bg-(--scrollbar-track)";

export const scrollThumbClassName =
    "relative flex-1 rounded-full bg-(--scrollbar-thumb) transition-colors duration-100 ease-linear hover:bg-(--scrollbar-thumb-hover) data-[dragging]:bg-(--scrollbar-thumb-hover)";
