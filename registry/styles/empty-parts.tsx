import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    emptyContentClassName,
    emptyDescriptionClassName,
    emptyHeaderClassName,
    emptyMediaVariants,
    emptyTitleClassName,
    emptyVariants,
} from "./empty";

type EmptyProps = ComponentProps<"div"> & VariantProps<typeof emptyVariants>;

// Empty has no behaviour to swap, so both bases share this markup.
function Empty({ className, size = "default", ...props }: EmptyProps) {
    return (
        <div
            data-slot="empty"
            data-size={size}
            className={cn(emptyVariants({ size }), className)}
            {...props}
        />
    );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="empty-header" className={cn(emptyHeaderClassName, className)} {...props} />
    );
}

function EmptyMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
    return (
        <div
            data-slot="empty-icon"
            data-variant={variant}
            className={cn(emptyMediaVariants({ variant }), className)}
            {...props}
        />
    );
}

function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="empty-title" className={cn(emptyTitleClassName, className)} {...props} />
    );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <p
            data-slot="empty-description"
            className={cn(emptyDescriptionClassName, className)}
            {...props}
        />
    );
}

function EmptyContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-content"
            className={cn(emptyContentClassName, className)}
            {...props}
        />
    );
}

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle };
