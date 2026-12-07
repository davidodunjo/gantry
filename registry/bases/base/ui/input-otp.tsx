import { OTPField as OTPFieldPrimitive } from "@base-ui/react/otp-field";
import {
    inputOtpClassName,
    inputOtpEmptyClassNames,
    type InputOtpSize,
    inputOtpSlotClassName,
} from "@registry/styles/input-otp";
import {
    InputOtpContext,
    InputOTPGroup,
    InputOTPSeparator,
    useInputOtpContext,
} from "@registry/styles/input-otp-parts";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const validationTypes = {
    digits: "numeric",
    letters: "alpha",
    alphanumeric: "alphanumeric",
} as const;

// shadcn's names and props on Base UI's OTP field: `onChange` and `onComplete` take the code, and
// `pattern` is "digits", "letters" or "alphanumeric". Base UI draws each slot as its own input, and marks all of them focused together, so the active box is the one with real focus.
type InputOTPProps = Omit<
    ComponentProps<typeof OTPFieldPrimitive.Root>,
    "className" | "length" | "onValueChange" | "onValueComplete" | "validationType"
> & {
    className?: string;
    maxLength?: number;
    size?: InputOtpSize;
    invalid?: boolean;
    pattern?: keyof typeof validationTypes;
    onChange?: (value: string) => void;
    onComplete?: (value: string) => void;
};

function InputOTP({
    className,
    size = "default",
    invalid = false,
    pattern = "digits",
    maxLength = 6,
    onChange,
    onComplete,
    ...props
}: InputOTPProps) {
    return (
        <InputOtpContext.Provider value={{ size, invalid }}>
            <OTPFieldPrimitive.Root
                data-slot="input-otp"
                data-size={size}
                length={maxLength}
                validationType={validationTypes[pattern]}
                className={cn(inputOtpClassName, className)}
                onValueChange={(value) => onChange?.(value)}
                onValueComplete={(value) => onComplete?.(value)}
                {...props}
            />
        </InputOtpContext.Provider>
    );
}

// Base UI numbers the slots in the order they appear, so `index` is only kept for parity.
function InputOTPSlot({
    className,
    index: _index,
    ...props
}: Omit<ComponentProps<typeof OTPFieldPrimitive.Input>, "className"> & {
    className?: string;
    index: number;
}) {
    const { size, invalid } = useInputOtpContext();

    return (
        <OTPFieldPrimitive.Input
            data-slot="input-otp-slot"
            placeholder="0"
            aria-invalid={invalid || undefined}
            className={cn(
                inputOtpSlotClassName(size),
                inputOtpEmptyClassNames(size).placeholder,
                "appearance-none text-center caret-primary focus:ring-2 focus:ring-primary focus:outline-2 focus:outline-offset-2 focus:outline-primary",
                className,
            )}
            {...props}
        />
    );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
