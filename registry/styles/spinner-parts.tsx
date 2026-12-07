import type { VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { spinnerVariants } from "./spinner";

type SpinnerProps = ComponentProps<"svg"> & VariantProps<typeof spinnerVariants>;

// Spinner has no behaviour to swap, so both bases share this markup.
function Spinner({ className, size = "default", ...props }: SpinnerProps) {
    return (
        <svg
            data-slot="spinner"
            data-size={size}
            role="status"
            aria-label="Loading"
            viewBox="0 0 32 32"
            fill="none"
            className={cn(spinnerVariants({ size }), className)}
            {...props}
        >
            <circle
                cx="16"
                cy="16"
                r="14"
                stroke="currentColor"
                strokeWidth="4"
                strokeDasharray="100"
                strokeDashoffset="40"
                strokeLinecap="round"
                pathLength="100"
            />
        </svg>
    );
}

export { Spinner, spinnerVariants };
