import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import {
    type ToggleSize,
    type ToggleVariant,
    toggleGroupClassName,
    toggleGroupItemClassName,
    toggleVariants,
} from "@registry/styles/toggle";
import { ToggleGroupContext } from "@registry/styles/toggle-group-context";
import { type CSSProperties, useContext } from "react";
import { cn } from "@/lib/utils";

type ToggleGroupProps = Omit<ToggleGroupPrimitive.Props, "className"> & {
    className?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
    spacing?: number;
};

function ToggleGroup({
    className,
    variant = "default",
    size = "default",
    spacing = 1,
    orientation = "horizontal",
    children,
    ...props
}: ToggleGroupProps) {
    const style: CSSProperties & Record<"--toggle-group-gap", string> = {
        "--toggle-group-gap": `calc(var(--spacing) * ${spacing})`,
    };

    return (
        <ToggleGroupPrimitive
            data-slot="toggle-group"
            data-variant={variant}
            data-size={size}
            data-spacing={spacing}
            orientation={orientation}
            style={style}
            className={cn(toggleGroupClassName, className)}
            {...props}
        >
            <ToggleGroupContext.Provider value={{ variant, size }}>
                {children}
            </ToggleGroupContext.Provider>
        </ToggleGroupPrimitive>
    );
}

type ToggleGroupItemProps = Omit<TogglePrimitive.Props, "className"> & {
    className?: string;
    variant?: ToggleVariant;
    size?: ToggleSize;
};

function ToggleGroupItem({ className, variant, size, ...props }: ToggleGroupItemProps) {
    const context = useContext(ToggleGroupContext);
    const resolvedVariant = variant ?? context.variant;
    const resolvedSize = size ?? context.size;

    return (
        <TogglePrimitive
            data-slot="toggle-group-item"
            data-variant={resolvedVariant}
            data-size={resolvedSize}
            className={cn(
                toggleVariants({ variant: resolvedVariant, size: resolvedSize }),
                toggleGroupItemClassName,
                className,
            )}
            {...props}
        />
    );
}

export { ToggleGroup, ToggleGroupItem };
