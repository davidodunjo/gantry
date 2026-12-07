export const accordionClassName = "flex w-full flex-col";

export const accordionItemClassName = "border-b border-border last:border-b-0";

export const accordionHeaderClassName = "flex";

export const accordionTriggerClassName =
    "group/accordion-trigger flex w-full cursor-pointer items-center justify-between gap-3 rounded-md py-3 text-left text-sm font-medium text-foreground outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const accordionIconClassName =
    "pointer-events-none size-5 shrink-0 text-icon transition-transform duration-150 ease-out group-aria-expanded/accordion-trigger:rotate-180 group-hover/accordion-trigger:text-icon-hover";

export const accordionPanelClassName =
    "h-(--accordion-panel-height) overflow-hidden text-sm text-muted-foreground transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0";

export const accordionContentClassName = "pb-3";
