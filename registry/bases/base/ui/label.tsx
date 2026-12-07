import { labelClassName, labelRequiredClassName } from "@registry/styles/field";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type LabelProps = ComponentProps<"label"> & {
    required?: boolean;
};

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
