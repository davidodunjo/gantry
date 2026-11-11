import { cn } from "cn";
import type { ComponentProps } from "react";

function Kbd({ className, ...props }: ComponentProps<"kbd">) {
    return (
        <kbd
            data-slot="kbd"
            className={cn(
                "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded px-1 font-sans text-xs font-medium text-muted-foreground ring-1 ring-border select-none ring-inset in-data-[slot=tooltip-content]:text-primary-foreground/70 in-data-[slot=tooltip-content]:ring-primary-foreground/20 [&_svg:not([class*='size-'])]:size-3",
                className,
            )}
            {...props}
        />
    );
}

function KbdGroup({ className, ...props }: ComponentProps<"kbd">) {
    return (
        <kbd
            data-slot="kbd-group"
            className={cn("inline-flex items-center gap-1", className)}
            {...props}
        />
    );
}

export { Kbd, KbdGroup };
