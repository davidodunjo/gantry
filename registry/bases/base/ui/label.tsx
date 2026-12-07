import { labelClassName, labelRequiredClassName } from "@registry/styles/field";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type LabelProps = ComponentProps<"label"> & {
    // Adds Untitled's asterisk after the text. The control still needs its own `required`.
    required?: boolean;
};

// Base UI has no label, so this is the native one, as shadcn's is.
function Label({ className, required, children, ...props }: LabelProps) {
    return (
        <label data-slot="label" className={cn(labelClassName, className)} {...props}>
            {children}
            {required ? (
                <span aria-hidden="true" className={labelRequiredClassName}>
                    *
                </span>
            ) : null}
        </label>
    );
}

export { Label };
