import { Button } from "@registry/bases/ui-sdk/ui/button";
import { closeButtonVariants } from "@registry/styles/close-button";
import { XClose } from "@untitledui/icons";
import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CloseButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "size" | "children"> &
    VariantProps<typeof closeButtonVariants>;

function CloseButton({
    className,
    size = "default",
    theme = "light",
    "aria-label": ariaLabel = "Close",
    ...props
}: CloseButtonProps) {
    return (
        <Button
            variant="ghost"
            aria-label={ariaLabel}
            className={cn(closeButtonVariants({ size, theme }), className)}
            {...props}
        >
            <XClose aria-hidden="true" />
        </Button>
    );
}

export { CloseButton, closeButtonVariants };
