// Carousel's look, shared by the UI SDK and Base UI versions. Untitled UI ships only an unstyled
// Embla carousel (root, content, item, triggers, indicators), so the look is its card and
// ButtonUtility language: slides 12px apart, round 36px arrows (90% white, 20px icons, as measured on
// untitledui.com) floating over the slide edges and hidden when there is
// no page that way, and 8px dot indicators under the slides, the current one in the brand colour.
export const carouselClassName = "group/carousel relative";

export const carouselViewportClassName =
    "scrollbar-hidden h-full w-full overflow-hidden rounded-xl outline-ring focus-visible:outline-2 focus-visible:outline-offset-2";

export const carouselContentClassName = "flex h-full gap-3 data-[orientation=vertical]:flex-col";

export const carouselItemClassName = "min-w-0 shrink-0 grow-0 basis-full";

export const carouselArrowClassName =
    "absolute z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-background/90 text-secondary-foreground outline-ring transition-[color,background-color,opacity] duration-100 ease-linear not-aria-disabled:hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 aria-disabled:pointer-events-none aria-disabled:opacity-0 data-disabled:pointer-events-none data-disabled:opacity-0 [&_svg]:size-5";

export const carouselPreviousClassName =
    "start-2 top-1/2 -translate-y-1/2 group-data-[orientation=vertical]/carousel:start-auto group-data-[orientation=vertical]/carousel:left-1/2 group-data-[orientation=vertical]/carousel:top-2 group-data-[orientation=vertical]/carousel:-translate-x-1/2 group-data-[orientation=vertical]/carousel:translate-y-0 ";

export const carouselNextClassName =
    "end-2 top-1/2 -translate-y-1/2 group-data-[orientation=vertical]/carousel:end-auto group-data-[orientation=vertical]/carousel:start-auto group-data-[orientation=vertical]/carousel:left-1/2 group-data-[orientation=vertical]/carousel:top-auto group-data-[orientation=vertical]/carousel:bottom-2 group-data-[orientation=vertical]/carousel:-translate-x-1/2 group-data-[orientation=vertical]/carousel:translate-y-0 ";

export const carouselIndicatorGroupClassName = "mt-3 flex items-center justify-center gap-2";

export const carouselIndicatorClassName =
    "size-2 cursor-pointer rounded-full bg-border outline-ring transition-colors duration-100 ease-linear hover:bg-icon focus-visible:outline-2 focus-visible:outline-offset-2 data-selected:bg-primary dark:bg-input";

export type CarouselOrientation = "horizontal" | "vertical";
