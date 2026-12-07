import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { type ToggleSize, type ToggleVariant, toggleVariants } from "@registry/styles/toggle";
import { cn } from "@/lib/utils";

type ToggleProps = Omit<TogglePrimitive.Props, "className"> & {
    className?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
};

function Toggle({ className, variant = "default", size = "default", ...props }: ToggleProps) {
    return (
        <TogglePrimitive
            data-slot="toggle"
            data-variant={variant}
            data-size={size}
            className={cn(toggleVariants({ variant, size }), className)}
            {...props}
        />
    );
}

export { Toggle, toggleVariants };
