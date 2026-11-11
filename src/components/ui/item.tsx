import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";
import { Separator } from "@/components/ui/separator";

function ItemGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            role="list"
            data-slot="item-group"
            className={cn(
                "group/item-group flex w-full flex-col gap-2 has-data-[size=lg]:gap-4 has-data-[size=md]:gap-3",
                className,
            )}
            {...props}
        />
    );
}

function ItemSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
    return (
        <Separator
            data-slot="item-separator"
            orientation="horizontal"
            className={cn("my-1", className)}
            {...props}
        />
    );
}

const itemVariants = cva(
    "group/item flex w-full flex-wrap items-center text-sm ring-1 transition-[background-color,box-shadow] duration-100 ease-linear ring-inset focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    {
        variants: {
            variant: {
                default: "ring-transparent [a]:hover:bg-accent [button]:hover:bg-accent",
                outline:
                    "bg-card shadow-xs ring-border [a]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)] [button]:hover:bg-[color-mix(in_srgb,var(--card),var(--foreground)_4%)]",
                muted: "bg-secondary ring-transparent [a]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)] [button]:hover:bg-[color-mix(in_srgb,var(--secondary),var(--foreground)_6%)]",
            },
            size: {
                default: "gap-2.5 rounded-lg px-3 py-2",
                md: "gap-3 rounded-xl px-3.5 py-3",
                lg: "gap-4 rounded-xl px-4 py-4",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Item({
    className,
    variant = "default",
    size = "default",
    render,
    ...props
}: useRender.ComponentProps<"div"> & VariantProps<typeof itemVariants>) {
    return useRender({
        defaultTagName: "div",
        props: mergeProps<"div">(
            { className: cn(itemVariants({ variant, size }), className) },
            props,
        ),
        render,
        state: { slot: "item", variant, size },
    });
}

const itemMediaVariants = cva(
    "flex shrink-0 items-center justify-center gap-2 group-has-data-[slot=item-description]/item:self-start [&_svg]:pointer-events-none",
    {
        variants: {
            variant: {
                default: "bg-transparent",
                icon: "size-8 rounded-lg bg-card text-foreground/55 shadow-xs ring-1 ring-border ring-inset group-data-[size=lg]/item:size-10 group-data-[size=md]/item:size-9 [&_svg:not([class*='size-'])]:size-4 group-data-[size=lg]/item:[&_svg:not([class*='size-'])]:size-5",
                image: "size-8 overflow-hidden rounded-md group-data-[size=lg]/item:size-12 group-data-[size=lg]/item:rounded-lg group-data-[size=md]/item:size-10 [&_img]:size-full [&_img]:object-cover",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function ItemMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>) {
    return (
        <div
            data-slot="item-media"
            data-variant={variant}
            className={cn(itemMediaVariants({ variant }), className)}
            {...props}
        />
    );
}

function ItemContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-content"
            className={cn(
                "flex min-w-0 flex-1 flex-col gap-0.5 group-data-[size=lg]/item:gap-1 [&+[data-slot=item-content]]:flex-none",
                className,
            )}
            {...props}
        />
    );
}

function ItemTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-title"
            className={cn(
                "line-clamp-1 flex w-fit items-center gap-2 text-sm leading-5 font-medium text-foreground underline-offset-4",
                className,
            )}
            {...props}
        />
    );
}

function ItemDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="item-description"
            className={cn(
                "line-clamp-2 text-start text-sm leading-5 font-normal text-muted-foreground group-data-[size=default]/item:text-xs group-data-[size=default]/item:leading-4.5 [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function ItemActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-actions"
            className={cn("flex items-center gap-2", className)}
            {...props}
        />
    );
}

function ItemHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-header"
            className={cn("flex basis-full items-center justify-between gap-2", className)}
            {...props}
        />
    );
}

function ItemFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="item-footer"
            className={cn("flex basis-full items-center justify-between gap-2", className)}
            {...props}
        />
    );
}

export {
    Item,
    ItemMedia,
    ItemContent,
    ItemActions,
    ItemGroup,
    ItemSeparator,
    ItemTitle,
    ItemDescription,
    ItemHeader,
    ItemFooter,
    itemVariants,
};
