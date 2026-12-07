import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import type { CheckboxSize } from "@registry/styles/checkbox";
import {
    radioGroupClassName,
    radioGroupIndicatorClassName,
    radioGroupItemClassName,
} from "@registry/styles/radio-group";
import { cn } from "@/lib/utils";

type RadioGroupProps = Omit<RadioGroupPrimitive.Props, "className"> & { className?: string };

function RadioGroup({ className, ...props }: RadioGroupProps) {
    return (
        <RadioGroupPrimitive
            data-slot="radio-group"
            className={cn(radioGroupClassName, className)}
            {...props}
        />
    );
}

type RadioGroupItemProps = Omit<RadioPrimitive.Root.Props, "className"> & {
    className?: string;
    size?: CheckboxSize;
};

function RadioGroupItem({ className, size = "default", ...props }: RadioGroupItemProps) {
    return (
        <RadioPrimitive.Root
            data-slot="radio-group-item"
            data-size={size}
            className={cn(radioGroupItemClassName(size), className)}
            {...props}
        >
            <RadioPrimitive.Indicator
                data-slot="radio-group-indicator"
                className={radioGroupIndicatorClassName(size)}
            />
        </RadioPrimitive.Root>
    );
}

export { RadioGroup, RadioGroupItem };
