// Accordion's look. Untitled has no accordion, so this follows its FAQ rows: hairline dividers
// (border-secondary), a 14px medium heading in text-primary, a 14px answer in text-tertiary and a
// 20px chevron in fg-quaternary that turns over as the row opens. Spacing is Tight: 12px rows.
export const accordionClassName = "flex w-full flex-col";

export const accordionItemClassName = "border-b border-border last:border-b-0";

export const accordionHeaderClassName = "flex";

export const accordionTriggerClassName =
    "group/accordion-trigger flex w-full cursor-pointer items-center justify-between gap-3 rounded-md py-3 text-left text-sm font-medium text-foreground outline-ring focus-visible:outline-2 focus-visible:-outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50";

export const accordionIconClassName =
    "pointer-events-none size-5 shrink-0 text-icon transition-transform duration-150 ease-out group-aria-expanded/accordion-trigger:rotate-180 group-hover/accordion-trigger:text-icon-hover";

// Animates the panel's height; padding sits on the inner wrapper so it collapses with it.
export const accordionPanelClassName =
    "h-(--accordion-panel-height) overflow-hidden text-sm text-muted-foreground transition-[height] duration-150 ease-out data-ending-style:h-0 data-starting-style:h-0";

export const accordionContentClassName = "pb-3";
