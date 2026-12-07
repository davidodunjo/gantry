/* oxlint-disable shadcn/no-raw-colors -- Untitled's badge palette (utility colours) is the point of this file. */
// Badge Group's look, shared by both bases. Copied from Untitled UI's Badge Group (light theme):
// a pill on a tinted fill with a white addon pill inside, darkening on hover. `outline` is its
// "modern" theme (white, ring-input, shadow-xs, 10px radius, square addon). `default` is
// Untitled's gray, which is also its brand colour in a monochrome theme. Sizes: default is
// Untitled's md (12px type), md is its lg.
import { cva } from "class-variance-authority";

export const badgeGroupVariantNames = [
    "default",
    "outline",
    "destructive",
    "warning",
    "success",
] as const;
export const badgeGroupSizeNames = ["default", "md"] as const;
export const badgeGroupAlignNames = ["leading", "trailing"] as const;

export const badgeGroupVariants = cva(
    "group/badge-group inline-flex w-max items-center font-medium ring-1 transition duration-100 ease-linear ring-inset [&>svg]:shrink-0",
    {
        variants: {
            variant: {
                default:
                    "rounded-full bg-neutral-50 text-neutral-700 ring-neutral-200 hover:bg-neutral-100 dark:bg-neutral-900 dark:text-neutral-300 dark:ring-neutral-700 dark:hover:bg-neutral-800 [&>svg]:text-neutral-500",
                outline:
                    "rounded-[10px] bg-background text-secondary-foreground shadow-xs ring-input hover:bg-secondary [&>svg]:text-icon-hover",
                destructive:
                    "rounded-full bg-red-50 text-red-700 ring-red-200 hover:bg-red-100 dark:bg-red-950 dark:text-red-300 dark:ring-red-800 dark:hover:bg-red-900 [&>svg]:text-red-500",
                warning:
                    "rounded-full bg-yellow-50 text-yellow-700 ring-yellow-200 hover:bg-yellow-100 dark:bg-yellow-950 dark:text-yellow-300 dark:ring-yellow-800 dark:hover:bg-yellow-900 [&>svg]:text-yellow-500",
                success:
                    "rounded-full bg-green-50 text-green-700 ring-green-200 hover:bg-green-100 dark:bg-green-950 dark:text-green-300 dark:ring-green-800 dark:hover:bg-green-900 [&>svg]:text-green-500",
            },
            size: { default: "text-xs leading-4.5", md: "text-sm" },
            align: { leading: "", trailing: "" },
        },
        compoundVariants: [
            {
                align: "leading",
                size: "default",
                className: "py-1 pr-2 pl-1 has-[>[data-slot=badge-group-addon]:only-child]:pr-1",
            },
            {
                align: "leading",
                size: "md",
                className: "py-1 pr-2 pl-1 has-[>[data-slot=badge-group-addon]:only-child]:pr-1",
            },
            { align: "trailing", size: "default", className: "py-1 pr-1 pl-3" },
            { align: "trailing", size: "md", className: "py-1 pr-1 pl-3" },
            { variant: "outline", align: "trailing", size: "default", className: "pl-2.5" },
        ],
        defaultVariants: { variant: "default", size: "default", align: "leading" },
    },
);

// The inner pill. Its fill and ring follow the group's colour through `group-*` variants.
export const badgeGroupAddonClassName =
    "inline-flex items-center font-medium group-data-[align=leading]/badge-group:mr-2 group-data-[align=trailing]/badge-group:ml-2 group-data-[size=default]/badge-group:group-data-[align=leading]/badge-group:px-2 group-data-[size=default]/badge-group:group-data-[align=trailing]/badge-group:pr-1.5 group-data-[size=default]/badge-group:group-data-[align=trailing]/badge-group:pl-2 group-data-[size=md]/badge-group:group-data-[align=leading]/badge-group:px-2.5 group-data-[size=md]/badge-group:group-data-[align=trailing]/badge-group:pr-2 group-data-[size=md]/badge-group:group-data-[align=trailing]/badge-group:pl-2.5 rounded-full bg-background py-0.5 text-current ring-1 ring-inset group-data-[variant=default]/badge-group:ring-neutral-200 group-data-[variant=destructive]/badge-group:ring-red-200 group-data-[variant=success]/badge-group:ring-green-200 group-data-[variant=warning]/badge-group:ring-yellow-200 group-data-[variant=outline]/badge-group:rounded-md group-data-[variant=outline]/badge-group:shadow-xs group-data-[variant=outline]/badge-group:ring-input dark:bg-neutral-950 dark:group-data-[variant=default]/badge-group:ring-neutral-700 dark:group-data-[variant=destructive]/badge-group:ring-red-800 dark:group-data-[variant=success]/badge-group:ring-green-800 dark:group-data-[variant=warning]/badge-group:ring-yellow-800 [&_svg]:size-3 [&_svg]:stroke-3 group-data-[align=trailing]/badge-group:[&_svg]:ml-0.5";

// The leading arrow Untitled draws after the text.
export const badgeGroupIconClassName = "ml-1 size-4";
