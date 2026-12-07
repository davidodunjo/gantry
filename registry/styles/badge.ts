/* oxlint-disable shadcn/no-raw-colors -- Untitled's badge palette (utility colours) is the point of this file. */
// Badge's look, shared by both bases. Copied from Untitled UI's Badge: a 1px inset ring on a
// tinted fill (50 over 200 in light, 950 over 800 in dark), 700 text, 500 icons. `default` is
// Untitled's gray, which is also its brand colour in a monochrome theme; `outline` is its
// "modern" badge (white, ring-input, shadow-xs). Sizes: default is Untitled's sm (12px type),
// md and lg are its md and lg. Shapes: pill (Untitled's default) or square.
import { cva } from "class-variance-authority";

export const badgeVariantNames = [
    "default",
    "outline",
    "destructive",
    "warning",
    "success",
    "slate",
    "sky",
    "blue",
    "indigo",
    "purple",
    "pink",
    "orange",
] as const;

export const badgeSizeNames = ["default", "md", "lg"] as const;
export const badgeShapeNames = ["pill", "square"] as const;

// Tailwind reads classes as whole strings, so each colour is spelled out.
export const badgeColorClassNames = {
    default:
        "bg-neutral-50 text-neutral-700 ring-neutral-200 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-neutral-700 [&_svg]:text-neutral-500",
    outline: "bg-background text-secondary-foreground ring-input shadow-xs [&_svg]:text-icon-hover",
    destructive:
        "bg-red-50 text-red-700 ring-red-200 dark:bg-red-950 dark:text-red-300 dark:ring-red-800 [&_svg]:text-red-500",
    warning:
        "bg-yellow-50 text-yellow-700 ring-yellow-200 dark:bg-yellow-950 dark:text-yellow-300 dark:ring-yellow-800 [&_svg]:text-yellow-500",
    success:
        "bg-green-50 text-green-700 ring-green-200 dark:bg-green-950 dark:text-green-300 dark:ring-green-800 [&_svg]:text-green-500",
    slate: "bg-slate-50 text-slate-700 ring-slate-200 dark:bg-slate-950 dark:text-slate-300 dark:ring-slate-800 [&_svg]:text-slate-500",
    sky: "bg-sky-50 text-sky-700 ring-sky-200 dark:bg-sky-950 dark:text-sky-300 dark:ring-sky-800 [&_svg]:text-sky-500",
    blue: "bg-blue-50 text-blue-700 ring-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-800 [&_svg]:text-blue-500",
    indigo: "bg-indigo-50 text-indigo-700 ring-indigo-200 dark:bg-indigo-950 dark:text-indigo-300 dark:ring-indigo-800 [&_svg]:text-indigo-500",
    purple: "bg-purple-50 text-purple-700 ring-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:ring-purple-800 [&_svg]:text-purple-500",
    pink: "bg-pink-50 text-pink-700 ring-pink-200 dark:bg-pink-950 dark:text-pink-300 dark:ring-pink-800 [&_svg]:text-pink-500",
    orange: "bg-orange-50 text-orange-700 ring-orange-200 dark:bg-orange-950 dark:text-orange-300 dark:ring-orange-800 [&_svg]:text-orange-500",
} as const;

// The dot's own colour, per variant.
export const badgeDotClassNames = {
    default: "bg-neutral-500",
    outline: "bg-neutral-500",
    destructive: "bg-red-500",
    warning: "bg-yellow-500",
    success: "bg-green-500",
    slate: "bg-slate-500",
    sky: "bg-sky-500",
    blue: "bg-blue-500",
    indigo: "bg-indigo-500",
    purple: "bg-purple-500",
    pink: "bg-pink-500",
    orange: "bg-orange-500",
} as const;

export const badgeVariants = cva(
    "inline-flex w-fit shrink-0 items-center font-medium whitespace-nowrap ring-1 ring-inset [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0 [&_svg]:stroke-3",
    {
        variants: {
            variant: badgeColorClassNames,
            size: {
                default: "gap-0.5 py-0.5 text-xs leading-4.5",
                md: "gap-1 py-0.5 text-sm",
                lg: "gap-1 py-1 text-sm",
            },
            shape: { pill: "rounded-full", square: "rounded-md" },
        },
        compoundVariants: [
            // Untitled's pill is 2px wider per side than its square badge.
            {
                shape: "pill",
                size: "default",
                className:
                    "px-2 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
            },
            {
                shape: "pill",
                size: "md",
                className:
                    "px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
            },
            {
                shape: "pill",
                size: "lg",
                className:
                    "px-3 has-data-[icon=inline-end]:pe-2.5 has-data-[icon=inline-start]:ps-2.5",
            },
            {
                shape: "square",
                size: "default",
                className:
                    "px-1.5 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
            },
            {
                shape: "square",
                size: "md",
                className:
                    "px-2 has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5",
            },
            {
                shape: "square",
                size: "lg",
                className:
                    "rounded-lg px-2.5 has-data-[icon=inline-end]:pe-2 has-data-[icon=inline-start]:ps-2",
            },
        ],
        defaultVariants: { variant: "default", size: "default", shape: "pill" },
    },
);

export const badgeDotClassName = "inline-block size-1.5 shrink-0 rounded-full";
