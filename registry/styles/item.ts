import { cva } from "class-variance-authority";

// Item's look. Untitled UI has no Item, so it is built from its list rows: a title in medium
// text-primary over an optional muted one-line hint (duet idea 6: `text-sm leading-4` over
// `text-xs leading-4`), an optional 32px icon tile or image on the start side and quiet actions on
// the end. Variants: `default` is bare and soft on hover when it is a link or button, `outline`
// wears Untitled's bordered surface (12px radius, border-secondary ring, shadow-xs), `muted` is
// filled `bg-foreground/6`. Sizes: `default` is Tight (8px by 10px padding), `md` is roomier.
export const itemVariantNames = ["default", "outline", "muted"] as const;

export const itemSizeNames = ["default", "md"] as const;

export const itemVariants = cva(
    "group/item flex w-full flex-wrap items-center rounded-lg text-sm outline-ring transition-colors duration-100 ease-linear focus-visible:outline-2 focus-visible:outline-offset-2 [a]:cursor-pointer [a]:hover:bg-accent [button]:cursor-pointer [button]:hover:bg-accent",
    {
        variants: {
            variant: {
                default: "bg-transparent",
                outline: "bg-background shadow-xs ring-1 ring-border ring-inset",
                muted: "bg-foreground/6 [a]:hover:bg-foreground/10 [button]:hover:bg-foreground/10",
            },
            size: {
                default: "gap-2.5 px-2.5 py-2",
                md: "gap-3 px-3 py-3",
            },
        },
        defaultVariants: { variant: "default", size: "default" },
    },
);

export const itemGroupClassName = "group/item-group flex w-full flex-col gap-px";

export const itemSeparatorClassName = "mx-2 my-px h-px border-0 bg-border";

export const itemMediaVariants = cva(
    "flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: "",
                icon: "size-8 rounded-lg bg-background text-secondary-foreground shadow-xs-skeuomorphic ring-1 ring-input ring-inset group-data-[size=md]/item:size-10 [&_svg]:size-4 [&_svg]:stroke-[2.25px] group-data-[size=md]/item:[&_svg]:size-5",
                image: "size-8 overflow-hidden rounded-md group-data-[size=md]/item:size-10 [&_img]:size-full [&_img]:object-cover",
            },
        },
        defaultVariants: { variant: "default" },
    },
);

export const itemContentClassName =
    "flex min-w-0 flex-1 flex-col [&+[data-slot=item-content]]:flex-none";

export const itemTitleClassName =
    "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-4 font-medium text-foreground";

export const itemDescriptionClassName =
    "line-clamp-2 text-xs leading-4 font-normal text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground not-first:mt-0.5";

export const itemActionsClassName = "flex shrink-0 items-center gap-2";

export const itemHeaderClassName = "flex basis-full items-center justify-between gap-2";

export const itemFooterClassName = "flex basis-full items-center justify-between gap-2";
