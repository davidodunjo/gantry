import {
    type CheckboxSize,
    checkboxCheckIconClassName,
    checkboxClassName,
    checkboxIndicatorClassName,
    checkboxMinusIconClassName,
} from "@registry/styles/checkbox";
import { Checkbox as CheckboxPrimitive, CheckboxIndicator } from "@ui-sdk/react/checkbox";
import { Check, Minus } from "@untitledui/icons";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<ComponentProps<typeof CheckboxPrimitive>, "className"> & {
    className?: string;
    size?: CheckboxSize;
    // shadcn's Base UI prop; UI SDK spells it checked="indeterminate".
    indeterminate?: boolean;
};

function Checkbox({ className, size = "default", indeterminate, ...props }: CheckboxProps) {
    return (
        <CheckboxPrimitive
            data-size={size}
            {...(indeterminate ? { checked: "indeterminate" as const } : {})}
            className={cn(checkboxClassName(size), className)}
            {...props}
        >
            <CheckboxIndicator className={checkboxIndicatorClassName(size)}>
                <Check aria-hidden="true" className={checkboxCheckIconClassName} />
                <Minus aria-hidden="true" className={checkboxMinusIconClassName} />
            </CheckboxIndicator>
        </CheckboxPrimitive>
    );
}

export { Checkbox };
