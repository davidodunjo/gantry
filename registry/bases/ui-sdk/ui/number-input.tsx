import {
    type NumberInputProps,
    numberInputClassName,
    numberInputControlClassName,
    numberInputSideButtonClassName,
    numberInputStepperClassName,
    numberInputSteppersClassName,
} from "@registry/styles/number-input";
import {
    NumberInputControl,
    NumberInputDecrement,
    NumberInputGroup,
    NumberInputIncrement,
    NumberInput as NumberInputPrimitive,
} from "@ui-sdk/react/number-input";
import { ChevronDown, ChevronUp, Minus, Plus } from "@untitledui/icons";
import { cn } from "@/lib/utils";

// UI SDK's Number Input in Untitled's field: Arrow keys, Page Up/Down and held buttons step it.
function NumberInput({
    size = "default",
    orientation = "vertical",
    placeholder,
    className,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-invalid": invalid,
    ...props
}: NumberInputProps) {
    return (
        <NumberInputPrimitive data-slot="number-input" {...props}>
            <NumberInputGroup
                data-size={size}
                data-orientation={orientation}
                data-invalid={invalid || undefined}
                className={cn(numberInputClassName, className)}
            >
                {orientation === "horizontal" && (
                    <NumberInputDecrement
                        aria-label="Decrease"
                        className={numberInputSideButtonClassName(size)}
                    >
                        <Minus aria-hidden="true" />
                    </NumberInputDecrement>
                )}
                <NumberInputControl
                    placeholder={placeholder}
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    aria-invalid={invalid || undefined}
                    className={numberInputControlClassName(size, orientation)}
                />
                {orientation === "horizontal" ? (
                    <NumberInputIncrement
                        aria-label="Increase"
                        className={numberInputSideButtonClassName(size)}
                    >
                        <Plus aria-hidden="true" />
                    </NumberInputIncrement>
                ) : (
                    <div className={numberInputSteppersClassName(size)}>
                        <NumberInputIncrement
                            aria-label="Increase"
                            className={numberInputStepperClassName(size)}
                        >
                            <ChevronUp aria-hidden="true" />
                        </NumberInputIncrement>
                        <NumberInputDecrement
                            aria-label="Decrease"
                            className={numberInputStepperClassName(size)}
                        >
                            <ChevronDown aria-hidden="true" />
                        </NumberInputDecrement>
                    </div>
                )}
            </NumberInputGroup>
        </NumberInputPrimitive>
    );
}

export { NumberInput };
export type { NumberInputProps };
