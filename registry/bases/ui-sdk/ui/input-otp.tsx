import {
    inputOtpClassName,
    inputOtpEmptyClassNames,
    type InputOtpSize,
    inputOtpSlotClassName,
} from "@registry/styles/input-otp";
import {
    InputOtpContext,
    InputOTPCaret,
    InputOTPGroup,
    InputOTPSeparator,
    useInputOtpContext,
} from "@registry/styles/input-otp-parts";
import {
    OTPInput as OTPInputPrimitive,
    OTPInputSlot as OTPInputSlotPrimitive,
} from "@ui-sdk/react/otp-input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

// shadcn's names and props on UI SDK's OTP Input: `onChange` and `onComplete` take the code,
// and `pattern` is "digits", "letters" or "alphanumeric".
type InputOTPProps = Omit<
    ComponentProps<typeof OTPInputPrimitive>,
    "className" | "onChange" | "pattern" | "onValueChange" | "onValueCommit"
> & {
    className?: string;
    size?: InputOtpSize;
    invalid?: boolean;
    pattern?: "digits" | "letters" | "alphanumeric";
    onChange?: (value: string) => void;
    onComplete?: (value: string) => void;
};

function InputOTP({
    className,
    size = "default",
    invalid = false,
    pattern = "digits",
    onChange,
    onComplete,
    maxLength = 6,
    ...props
}: InputOTPProps) {
    return (
        <InputOtpContext.Provider value={{ size, invalid }}>
            <OTPInputPrimitive
                data-slot="input-otp"
                data-size={size}
                maxLength={maxLength}
                pattern={pattern}
                aria-invalid={invalid || undefined}
                className={cn(inputOtpClassName, className)}
                onValueChange={(value) => {
                    onChange?.(value);
                    if (value.length === maxLength) onComplete?.(value);
                }}
                {...props}
            />
        </InputOtpContext.Provider>
    );
}

function InputOTPSlot({
    index,
    className,
    ...props
}: Omit<ComponentProps<typeof OTPInputSlotPrimitive>, "className" | "children"> & {
    className?: string;
}) {
    const { size, invalid } = useInputOtpContext();

    return (
        <OTPInputSlotPrimitive
            index={index}
            aria-invalid={invalid || undefined}
            className={cn(inputOtpSlotClassName(size), className)}
            {...props}
        >
            {(state) =>
                state.char ? (
                    state.char
                ) : state.hasFakeCaret ? (
                    <InputOTPCaret />
                ) : (
                    <span aria-hidden="true" className={inputOtpEmptyClassNames(size).text}>
                        0
                    </span>
                )
            }
        </OTPInputSlotPrimitive>
    );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
