import { buttonContentClassName, buttonVariants } from "@registry/styles/button";
import ButtonSpinner from "@registry/styles/button-spinner";
import { Button as ButtonPrimitive } from "@ui-sdk/react/button";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = Omit<ComponentProps<typeof ButtonPrimitive>, "className" | "children"> &
    VariantProps<typeof buttonVariants> & {
        className?: string;
        children?: ReactNode;
        // Shows the spinner and ignores presses. Returning a Promise from onClick does the same.
        loading?: boolean;
    };

function Button({
    className,
    variant = "default",
    size = "default",
    loading = false,
    onClick,
    children,
    ...props
}: ButtonProps) {
    return (
        <ButtonPrimitive
            data-variant={variant}
            data-size={size}
            data-loading={loading || undefined}
            aria-busy={loading || undefined}
            className={cn(buttonVariants({ variant, size, className }))}
            onClick={loading ? (event) => event.preventDefault() : onClick}
            {...props}
        >
            <span className={buttonContentClassName}>{children}</span>
            <ButtonSpinner />
        </ButtonPrimitive>
    );
}

export { Button, buttonVariants };
