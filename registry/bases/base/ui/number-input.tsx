import { NumberField } from "@base-ui/react/number-field";
import {
    type NumberInputProps,
    numberInputClassName,
    numberInputControlClassName,
    numberInputSideButtonClassName,
    numberInputStepperClassName,
    numberInputSteppersClassName,
} from "@registry/styles/number-input";
import { ChevronDown, ChevronUp, Minus, Plus } from "@untitledui/icons";
import { cn } from "@/lib/utils";

// Base UI's Number Field in Untitled's field: Arrow keys, Page Up/Down and held buttons step it.
function NumberInput({
    size = "default",
    orientation = "vertical",
    placeholder,
    className,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    "aria-invalid": invalid,
    defaultValue,
    ...props
}: NumberInputProps) {
    return (
        <NumberField.Root
            data-slot="number-input"
            defaultValue={defaultValue ?? undefined}
            {...props}
        >
            <NumberField.Group
                data-size={size}
                data-orientation={orientation}
                data-invalid={invalid || undefined}
                className={cn(numberInputClassName, className)}
            >
                {orientation === "horizontal" && (
                    <NumberField.Decrement
                        aria-label="Decrease"
                        className={numberInputSideButtonClassName(size)}
                    >
                        <Minus aria-hidden="true" />
                    </NumberField.Decrement>
                )}
                <NumberField.Input
                    placeholder={placeholder}
                    aria-label={ariaLabel}
                    aria-labelledby={ariaLabelledBy}
                    aria-invalid={invalid || undefined}
                    className={numberInputControlClassName(size, orientation)}
                />
                {orientation === "horizontal" ? (
                    <NumberField.Increment
                        aria-label="Increase"
                        className={numberInputSideButtonClassName(size)}
                    >
                        <Plus aria-hidden="true" />
                    </NumberField.Increment>
                ) : (
                    <div className={numberInputSteppersClassName(size)}>
                        <NumberField.Increment
                            aria-label="Increase"
                            className={numberInputStepperClassName(size)}
                        >
                            <ChevronUp aria-hidden="true" />
                        </NumberField.Increment>
                        <NumberField.Decrement
                            aria-label="Decrease"
                            className={numberInputStepperClassName(size)}
                        >
                            <ChevronDown aria-hidden="true" />
                        </NumberField.Decrement>
                    </div>
                )}
            </NumberField.Group>
        </NumberField.Root>
    );
}

export { NumberInput };
export type { NumberInputProps };
