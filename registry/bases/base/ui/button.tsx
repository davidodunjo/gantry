import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { buttonContentClassName, buttonVariants } from "@registry/styles/button";
import ButtonSpinner from "@registry/styles/button-spinner";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

type ButtonProps = Omit<ButtonPrimitive.Props, "className"> &
    VariantProps<typeof buttonVariants> & {
        className?: string;
        // Shows the spinner and ignores presses.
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
            data-slot="button"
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
