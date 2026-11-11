import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

function Empty({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty"
            className={cn(
                "flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 text-center text-balance",
                className,
            )}
            {...props}
        />
    );
}

function EmptyHeader({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-header"
            className={cn("flex max-w-88 flex-col items-center gap-1", className)}
            {...props}
        />
    );
}

const emptyMediaVariants = cva(
    "relative isolate mb-3 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
    {
        variants: {
            variant: {
                default: "",
                icon: "size-12 rounded-[10px] bg-card text-foreground/55 shadow-skeuomorphic ring-1 ring-input ring-inset before:pointer-events-none before:absolute before:top-1/2 before:left-1/2 before:-z-10 before:size-60 before:-translate-1/2 before:rounded-full before:bg-[repeating-radial-gradient(circle,transparent_0_23px,var(--border)_23px_24px)] before:mask-[radial-gradient(circle,black_20%,transparent_70%)] [&_svg:not([class*='size-'])]:size-6",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function EmptyMedia({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>) {
    return (
        <div
            data-slot="empty-icon"
            data-variant={variant}
            className={cn(emptyMediaVariants({ variant, className }))}
            {...props}
        />
    );
}

function EmptyTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-title"
            className={cn("text-base font-medium text-foreground", className)}
            {...props}
        />
    );
}

function EmptyDescription({ className, ...props }: ComponentProps<"p">) {
    return (
        <div
            data-slot="empty-description"
            className={cn(
                "text-sm text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function EmptyContent({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="empty-content"
            className={cn(
                "flex w-full max-w-sm min-w-0 flex-row flex-wrap items-center justify-center gap-3 text-sm text-balance",
                className,
            )}
            {...props}
        />
    );
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
