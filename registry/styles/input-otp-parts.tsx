// The parts of Input OTP that have no behaviour to swap, shared by the UI SDK and Base UI versions:
// the size and invalid state the slots read from the root, the group, the dash and the caret.
import {
    inputOtpCaretClassName,
    inputOtpCaretLineClassName,
    inputOtpGroupClassName,
    inputOtpSeparatorClassName,
    type InputOtpSize,
} from "@registry/styles/input-otp";
import { Minus } from "@untitledui/icons";
import { type ComponentProps, createContext, useContext } from "react";
import { cn } from "@/lib/utils";

type InputOtpContextValue = { size: InputOtpSize; invalid: boolean };

export const InputOtpContext = createContext<InputOtpContextValue>({
    size: "default",
    invalid: false,
});

export function useInputOtpContext() {
    return useContext(InputOtpContext);
}

export function InputOTPGroup({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="input-otp-group"
            className={cn(inputOtpGroupClassName, className)}
            {...props}
        />
    );
}

export function InputOTPSeparator({ className, ...props }: ComponentProps<"div">) {
    return (
        <div
            data-slot="input-otp-separator"
            role="separator"
            className={cn(inputOtpSeparatorClassName, className)}
            {...props}
        >
            <Minus aria-hidden="true" />
        </div>
    );
}

export function InputOTPCaret() {
    return (
        <div data-slot="input-otp-caret" className={inputOtpCaretClassName}>
            <div className={inputOtpCaretLineClassName} />
        </div>
    );
}
