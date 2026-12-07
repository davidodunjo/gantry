import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { markerClassName, markerLabelVariants } from "./marker";

type MarkerProps = Omit<ComponentProps<"div">, "children"> &
    VariantProps<typeof markerLabelVariants> & { children: string };

// Marker has no behaviour to swap, so both bases share this markup.
function Marker({ className, variant = "default", children, ...props }: MarkerProps) {
    return (
        <div
            data-slot="marker"
            data-variant={variant}
            role="separator"
            aria-label={children}
            className={cn(markerClassName, className)}
            {...props}
        >
            <span aria-hidden className={markerLabelVariants({ variant })}>
                {children}
            </span>
        </div>
    );
}

export { Marker };
