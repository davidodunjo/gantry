import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    itemActionsClassName,
    itemContentClassName,
    itemDescriptionClassName,
    itemFooterClassName,
    itemGroupClassName,
    itemHeaderClassName,
    itemMediaVariants,
    itemSeparatorClassName,
    itemTitleClassName,
    itemVariants,
} from "./item";

// Item has no behaviour to swap, so both bases share this markup. `render` makes the row a link or
// a button: `<Item render={<a href="/x" />}>`.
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

function ItemGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            role="list"
            data-slot="item-group"
            className={cn(itemGroupClassName, className)}
            {...props}
        />
    );
}

function ItemSeparator({ className, ...props }: ComponentProps<"hr">) {
    return (
        <hr
            data-slot="item-separator"
            className={cn(itemSeparatorClassName, className)}
            {...props}
        />
    );
}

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
        <div data-slot="item-content" className={cn(itemContentClassName, className)} {...props} />
    );
}

function ItemTitle({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot="item-title" className={cn(itemTitleClassName, className)} {...props} />;
}

// The optional hint: one muted line under the title.
function ItemDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="item-description"
            className={cn(itemDescriptionClassName, className)}
            {...props}
        />
    );
}

function ItemActions({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="item-actions" className={cn(itemActionsClassName, className)} {...props} />
    );
}

function ItemHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="item-header" className={cn(itemHeaderClassName, className)} {...props} />
    );
}

function ItemFooter({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="item-footer" className={cn(itemFooterClassName, className)} {...props} />
    );
}

export {
    Item,
    ItemActions,
    ItemContent,
    ItemDescription,
    ItemFooter,
    ItemGroup,
    ItemHeader,
    ItemMedia,
    ItemSeparator,
    ItemTitle,
};
