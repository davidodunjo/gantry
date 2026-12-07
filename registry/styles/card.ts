// Card's look, shared by the UI SDK and Base UI versions. Untitled UI has no standalone Card, so
// this copies its card surface (TableCard on untitledui.com): 12px radius, bg-primary, a 1px
// border-secondary ring with shadow-xs, a header with a bottom border, and a footer with a top border.
// Sizes follow Gantry's rule: Untitled's smallest (sm) is `default`, its md is `md`.

export const cardSizeNames = ["default", "md"] as const;

export const cardClassName =
    "group/card flex flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-xs ring-1 ring-border";

export const cardHeaderClassName =
    "grid auto-rows-min items-start gap-x-4 gap-y-0.5 border-b px-4 py-4 has-data-[slot=card-action]:grid-cols-[1fr_auto] md:px-5 group-data-[size=md]/card:py-5 group-data-[size=md]/card:md:px-6";

export const cardTitleClassName = "text-base font-medium text-foreground";

export const cardDescriptionClassName = "text-sm text-muted-foreground";

export const cardActionClassName = "col-start-2 row-span-2 row-start-1 self-start justify-self-end";

export const cardContentClassName =
    "px-4 py-4 text-sm text-secondary-foreground md:px-5 group-data-[size=md]/card:py-5 group-data-[size=md]/card:md:px-6";

export const cardFooterClassName =
    "flex items-center gap-3 border-t px-4 py-3 md:px-5 group-data-[size=md]/card:md:px-6 group-data-[size=md]/card:md:pb-4";
