import { cva } from "class-variance-authority";

// Empty's look, copied from Untitled UI's empty state: a centred column at most 512px wide, an icon
// in a 48px "modern" featured tile (white, 10px radius, ring-input, shadow-xs-skeuomorphic), a
// medium title over a 14px muted description, then the actions 12px apart. Sizes follow Untitled's
// sm, md and lg: the title is 16, 18 and 20px and the gaps grow with it. No background pattern.
export const emptySizeNames = ["default", "md", "lg"] as const;

export const emptyVariants = cva(
    "group/empty mx-auto flex w-full max-w-lg flex-col items-center justify-center text-center",
    {
        variants: { size: { default: "gap-4", md: "gap-5", lg: "gap-6" } },
        defaultVariants: { size: "default" },
    },
);

export const emptyHeaderClassName =
    "flex w-full max-w-88 flex-col items-center gap-1 group-data-[size=lg]/empty:gap-2 group-data-[size=md]/empty:gap-2";

export const emptyMediaVariants = cva(
    "flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: "bg-transparent",
                icon: "size-12 rounded-[10px] bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input group-data-[size=lg]/empty:size-14 [&_svg]:size-6",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const emptyTitleClassName =
    "text-base font-medium text-foreground group-data-[size=lg]/empty:text-xl group-data-[size=md]/empty:text-lg";

export const emptyDescriptionClassName =
    "text-sm text-muted-foreground group-data-[size=lg]/empty:text-base [&>a]:underline [&>a]:underline-offset-4";

export const emptyContentClassName = "flex flex-wrap items-center justify-center gap-3";
