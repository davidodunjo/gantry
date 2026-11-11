import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { type CSSProperties, createContext, useContext, useId } from "react";
import { toggleVariants } from "@/components/ui/toggle";

const selectionTransition = { type: "spring", bounce: 0.15, duration: 0.35 } as const;

type ToggleGroupContextValue = VariantProps<typeof toggleVariants> & {
    spacing: number;
    multiple: boolean;
};

const ToggleGroupContext = createContext<ToggleGroupContextValue>({
    variant: "outline",
    size: "default",
    spacing: 0,
    multiple: false,
});

function ToggleGroup({
    className,
    variant = "outline",
    size = "default",
    spacing = 0,
    orientation = "horizontal",
    multiple = false,
    children,
    ...props
}: ToggleGroupPrimitive.Props &
    VariantProps<typeof toggleVariants> & {
        spacing?: number;
    }) {
    const layoutId = useId();

    return (
        <ToggleGroupPrimitive
            data-slot="toggle-group"
            data-variant={variant}
            data-size={size}
            data-spacing={spacing}
            data-orientation={orientation}
            orientation={orientation}
            multiple={multiple}
            style={{ "--gap": spacing } as CSSProperties}
            className={cn(
                "group/toggle-group isolate flex w-fit items-center gap-[--spacing(var(--gap))] data-[spacing=0]:rounded-lg data-[spacing=0]:data-[variant=outline]:bg-card data-[spacing=0]:data-[variant=outline]:shadow-xs data-vertical:flex-col data-vertical:items-stretch",
                className,
            )}
            {...props}
        >
            <ToggleGroupContext value={{ variant, size, spacing, multiple }}>
                <LayoutGroup id={layoutId}>{children}</LayoutGroup>
            </ToggleGroupContext>
        </ToggleGroupPrimitive>
    );
}

function ToggleGroupItem({
    className,
    children,
    variant,
    size,
    ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
    const context = useContext(ToggleGroupContext);
    const itemVariant = context.variant ?? variant;
    const itemSize = context.size ?? size;

    return (
        <TogglePrimitive
            data-slot="toggle-group-item"
            data-variant={itemVariant}
            data-size={itemSize}
            data-spacing={context.spacing}
            className={cn(
                toggleVariants({ variant: itemVariant, size: itemSize }),
                "group-data-[spacing=0]/toggle-group:bg-transparent! group-data-[spacing=0]/toggle-group:hover:not-data-pressed:bg-[color-mix(in_srgb,var(--foreground)_4%,transparent)]!",
                "group-data-horizontal/toggle-group:data-[spacing=0]:not-first:-ms-px group-data-horizontal/toggle-group:data-[spacing=0]:not-first:rounded-s-none group-data-horizontal/toggle-group:data-[spacing=0]:not-last:rounded-e-none",
                "group-data-vertical/toggle-group:data-[spacing=0]:not-first:-mt-px group-data-vertical/toggle-group:data-[spacing=0]:not-first:rounded-t-none group-data-vertical/toggle-group:data-[spacing=0]:not-last:rounded-b-none",
                className,
            )}
            render={(toggleProps, state) => (
                <button type="button" {...toggleProps}>
                    <AnimatePresence initial={false}>
                        {state.pressed && context.spacing === 0 && (
                            <motion.span
                                key="selection"
                                aria-hidden="true"
                                data-slot="toggle-group-selection"
                                layoutId={context.multiple ? undefined : "selection"}
                                initial={context.multiple ? { opacity: 0 } : false}
                                animate={{ opacity: 1 }}
                                exit={context.multiple ? { opacity: 0 } : undefined}
                                transition={selectionTransition}
                                className="absolute inset-0 -z-10 rounded-[inherit] bg-[color-mix(in_srgb,var(--card),var(--foreground)_6%)] group-data-[variant=default]/toggle-group:bg-accent"
                            />
                        )}
                    </AnimatePresence>
                    {toggleProps.children}
                </button>
            )}
            {...props}
        >
            {children}
        </TogglePrimitive>
    );
}

export { ToggleGroup, ToggleGroupItem };
