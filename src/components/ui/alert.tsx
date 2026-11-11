import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const alertVariants = cva(
    "group/alert relative grid w-full gap-1 rounded-xl bg-card p-4 text-start text-sm shadow-xs ring-1 ring-inset has-data-[slot=alert-action]:pe-12 has-[>svg]:grid-cols-[auto_1fr] has-[>svg]:gap-x-4 [&>svg]:row-span-2 [&>svg]:mt-px [&>svg]:size-5 [&>svg]:rounded-full [&>svg]:shadow-[0_0_0_2px_var(--card),0_0_0_4px_color-mix(in_srgb,currentColor_30%,transparent),0_0_0_7px_var(--card),0_0_0_9px_color-mix(in_srgb,currentColor_10%,transparent)]",
    {
        variants: {
            variant: {
                default: "ring-border [&>svg]:text-foreground/55",
                destructive: "ring-destructive/30 [&>svg]:text-destructive",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

function Alert({
    className,
    variant = "default",
    ...props
}: ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
    return (
        <div
            data-slot="alert"
            data-variant={variant}
            role="alert"
            className={cn(alertVariants({ variant }), className)}
            {...props}
        />
    );
}

function AlertTitle({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-title"
            className={cn(
                "font-medium text-foreground/80 group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground",
                className,
            )}
            {...props}
        />
    );
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-description"
            className={cn(
                "text-muted-foreground group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
                className,
            )}
            {...props}
        />
    );
}

function AlertAction({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-action"
            className={cn("absolute end-2 top-2", className)}
            {...props}
        />
    );
}

export { Alert, AlertTitle, AlertDescription, AlertAction };
