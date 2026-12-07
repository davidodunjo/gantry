import { labelClassName, labelRequiredClassName } from "@registry/styles/field";
import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type LabelProps = Omit<ComponentProps<typeof LabelPrimitive>, "className" | "children"> & {
    children?: ReactNode;
    className?: string;
    // Adds Untitled's asterisk after the text. The control still needs its own `required`.
    required?: boolean;
};

function Label({ className, required, children, ...props }: LabelProps) {
    return (
        <LabelPrimitive className={cn(labelClassName, className)} {...props}>
            {children}
            {required ? (
                <span aria-hidden="true" className={labelRequiredClassName}>
                    *
                </span>
            ) : null}
        </LabelPrimitive>
    );
}

export { Label };
