import type { CheckboxSize } from "@registry/styles/checkbox";
import {
    radioGroupClassName,
    radioGroupIndicatorClassName,
    radioGroupItemClassName,
} from "@registry/styles/radio-group";
import {
    Radio as RadioPrimitive,
    RadioGroup as RadioGroupPrimitive,
    RadioIndicator,
} from "@ui-sdk/react/radio";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

type RadioGroupProps = Omit<ComponentProps<typeof RadioGroupPrimitive>, "className"> & {
    className?: string;
};

function RadioGroup({ className, ...props }: RadioGroupProps) {
    return <RadioGroupPrimitive className={cn(radioGroupClassName, className)} {...props} />;
}

type RadioGroupItemProps = Omit<ComponentProps<typeof RadioPrimitive>, "className"> & {
    className?: string;
    size?: CheckboxSize;
};

function RadioGroupItem({ className, size = "default", ...props }: RadioGroupItemProps) {
    return (
        <RadioPrimitive
            data-size={size}
            className={cn(radioGroupItemClassName(size), className)}
            {...props}
        >
            <RadioIndicator className={radioGroupIndicatorClassName(size)} />
        </RadioPrimitive>
    );
}

export { RadioGroup, RadioGroupItem };
