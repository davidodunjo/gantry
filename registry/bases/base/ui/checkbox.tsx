import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import {
    type CheckboxSize,
    checkboxCheckIconClassName,
    checkboxClassName,
    checkboxIndicatorClassName,
    checkboxMinusIconClassName,
} from "@registry/styles/checkbox";
import { Check, Minus } from "@untitledui/icons";
import { cn } from "@/lib/utils";

type CheckboxProps = Omit<CheckboxPrimitive.Root.Props, "className"> & {
    className?: string;
    size?: CheckboxSize;
};

function Checkbox({ className, size = "default", ...props }: CheckboxProps) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            data-size={size}
            className={cn(checkboxClassName(size), className)}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className={checkboxIndicatorClassName(size)}
            >
                <Check aria-hidden="true" className={checkboxCheckIconClassName} />
                <Minus aria-hidden="true" className={checkboxMinusIconClassName} />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox };
