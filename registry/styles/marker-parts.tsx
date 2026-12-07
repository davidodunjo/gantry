import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { markerClassName, markerLabelVariants } from "./marker";

type MarkerProps = Omit<ComponentProps<"div">, "children"> &
    VariantProps<typeof markerLabelVariants> & { children: string };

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
