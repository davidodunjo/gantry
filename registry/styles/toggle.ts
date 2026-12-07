// Toggle's look, shared by the UI SDK and Base UI versions, and Toggle Group's items.
// Untitled has no toggle button, so it wears Button's sizes, 8px radius, type and 100ms linear
// transitions. `default` is quiet like a ghost button, `outline` is Untitled's secondary button
// (white, 1px border-primary ring, skeuomorphic shadow). Pressed is a step darker than hover.
import { cva } from "class-variance-authority";

export const toggleVariantNames = ["default", "outline"] as const;

export const toggleSizeNames = ["xs", "default", "md", "lg"] as const;

export type ToggleVariant = (typeof toggleVariantNames)[number];
export type ToggleSize = (typeof toggleSizeNames)[number];

export const toggleVariants = cva(
    "group/toggle inline-flex shrink-0 cursor-pointer items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap text-muted-foreground outline-ring transition-[color,background-color,box-shadow] duration-100 ease-linear select-none not-data-disabled:hover:bg-accent not-data-disabled:hover:text-accent-foreground focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-pressed:bg-tertiary data-pressed:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:text-icon [&_svg]:transition-colors [&_svg]:duration-100 [&_svg]:ease-linear data-pressed:[&_svg]:text-foreground/70 [&_svg:not([class*='size-'])]:size-5",
    {
        variants: {
            variant: {
                default: "",
                outline:
                    "bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset",
            },
            size: {
                xs: "h-8 min-w-8 px-2.5 has-[>svg:only-child]:px-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='size-'])]:stroke-[2.25px]",
                default: "h-9 min-w-9 px-3 has-[>svg:only-child]:px-0",
                md: "h-10 min-w-10 px-3.5 has-[>svg:only-child]:px-0",
                lg: "h-11 min-w-11 px-4 text-base has-[>svg:only-child]:px-0",
            },
        },
        defaultVariants: { variant: "default", size: "default" },
    },
);

// Toggle Group: items sit apart at `spacing` (a multiple of 4px) or, at 0, joined into one bar.
export const toggleGroupClassName =
    "group/toggle-group flex w-fit flex-row items-center gap-(--toggle-group-gap) data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch";

export const toggleGroupItemClassName =
    "group-data-[spacing=0]/toggle-group:rounded-none group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:first:rounded-l-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:last:rounded-r-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:first:rounded-t-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:last:rounded-b-lg group-data-[spacing=0]/toggle-group:group-data-[orientation=horizontal]/toggle-group:not-first:-ml-px group-data-[spacing=0]/toggle-group:group-data-[orientation=vertical]/toggle-group:not-first:-mt-px data-pressed:z-10";
