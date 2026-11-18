import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

const textareaVariants = cva(
    "flex field-sizing-content min-h-16 w-full scroll-py-3 rounded-lg bg-card text-foreground shadow-xs ring-1 ring-input transition-shadow duration-feedback ease-feedback outline-none ring-inset placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:bg-secondary disabled:text-muted-foreground aria-invalid:ring-destructive/40 aria-invalid:focus-visible:ring-destructive",
    {
        variants: {
            size: {
                default: "p-3 text-sm",
                md: "px-3.5 py-3 text-base",
            },
        },
        defaultVariants: {
            size: "default",
        },
    },
);

function Textarea({
    className,
    size = "default",
    ...props
}: ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(textareaVariants({ size, className }))}
            {...props}
        />
    );
}

export { Textarea, textareaVariants };
