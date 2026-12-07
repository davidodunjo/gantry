import { type ToggleSize, type ToggleVariant, toggleVariants } from "@registry/styles/toggle";
import { Toggle as TogglePrimitive } from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type ToggleProps = Omit<ComponentProps<typeof TogglePrimitive>, "className"> & {
    className?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
};

function Toggle({ className, variant = "default", size = "default", ...props }: ToggleProps) {
    return (
        <TogglePrimitive
            data-variant={variant}
            data-size={size}
            className={cn(toggleVariants({ variant, size }), className)}
            {...props}
        />
    );
}

export { Toggle, toggleVariants };
