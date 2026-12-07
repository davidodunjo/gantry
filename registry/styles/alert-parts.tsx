import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import {
    alertActionClassName,
    alertDescriptionClassName,
    alertTitleClassName,
    alertVariants,
} from "./alert";

type AlertProps = ComponentProps<"div"> & VariantProps<typeof alertVariants>;

// Alert has no behaviour to swap, so both bases share this markup.
function Alert({ className, variant = "default", ...props }: AlertProps) {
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
        <div data-slot="alert-title" className={cn(alertTitleClassName, className)} {...props} />
    );
}

function AlertDescription({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="alert-description"
            className={cn(alertDescriptionClassName, className)}
            {...props}
        />
    );
}

// A quiet action in the top right corner, such as a close button.
function AlertAction({ className, ...props }: ComponentProps<"div">) {
    return (
        <div data-slot="alert-action" className={cn(alertActionClassName, className)} {...props} />
    );
}

export { Alert, AlertAction, AlertDescription, AlertTitle, alertVariants };
