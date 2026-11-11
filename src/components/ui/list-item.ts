// Every list popup's items share one shape: each is 8px shorter than its trigger.
// A popup sets data-list-size to its trigger's size, and the items read it.
export const listItemClassName =
    "relative flex w-full cursor-pointer items-center gap-1.5 rounded-md px-1.5 py-1 text-sm font-medium outline-none select-none in-data-[list-size=md]:gap-2 in-data-[list-size=md]:px-2 in-data-[list-size=md]:text-base in-data-[list-size=lg]:gap-2 in-data-[list-size=lg]:px-2.5 in-data-[list-size=lg]:py-1.5 in-data-[list-size=lg]:text-base data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-accent [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 in-data-[list-size=lg]:[&_svg:not([class*='size-'])]:size-5 [&_svg:not([class*='text-'])]:text-foreground/40";

export const listLabelClassName =
    "px-1.5 py-1 text-xs font-medium text-muted-foreground in-data-[list-size=md]:px-2 in-data-[list-size=lg]:px-2.5";
