import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const spinnerVariants = cva("size-4 shrink-0 animate-spin text-primary", {
    variants: {
        variant: {
            default: "",
            line: "",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

function Spinner({
    className,
    variant = "default",
    ...props
}: ComponentProps<"svg"> & VariantProps<typeof spinnerVariants>) {
    return (
        <svg
            data-slot="spinner"
            data-variant={variant}
            role="status"
            aria-label="Loading"
            viewBox="0 0 32 32"
            fill="none"
            className={cn(spinnerVariants({ variant }), className)}
            {...props}
        >
            {variant === "default" && (
                <circle
                    cx="16"
                    cy="16"
                    r="14"
                    strokeWidth="4"
                    className="stroke-[color-mix(in_srgb,currentColor_14%,transparent)]"
                />
            )}
            <circle
                cx="16"
                cy="16"
                r="14"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={variant === "default" ? 75 : 40}
            />
        </svg>
    );
}

export { Spinner, spinnerVariants };
