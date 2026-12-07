import * as BaseInputOtp from "@registry/bases/base/ui/input-otp";
import * as UiSdkInputOtp from "@registry/bases/ui-sdk/ui/input-otp";
import type { InputOtpSize } from "@registry/styles/input-otp";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type InputOtpDemoPreviewProps = {
    base: ComponentBase;
    size: InputOtpSize;
    state: (typeof fieldDemoStates)[number];
};

function InputOtpDemoPreview({ base, size, state }: InputOtpDemoPreviewProps) {
    const { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } =
        base === "base" ? BaseInputOtp : UiSdkInputOtp;
    const groupLength = size === "xl" ? 2 : 3;
    const firstGroup = Array.from({ length: groupLength }, (_, index) => index);
    const secondGroup = firstGroup.map((index) => groupLength + index);

    return (
        <InputOTP
            aria-label="Verification code"
            maxLength={groupLength * 2}
            size={size}
            disabled={state === "disabled"}
            invalid={state === "invalid"}
        >
            <InputOTPGroup>
                {firstGroup.map((slot) => (
                    <InputOTPSlot key={slot} index={slot} />
                ))}
            </InputOTPGroup>
            <InputOTPSeparator className="mx-1.5" />
            <InputOTPGroup>
                {secondGroup.map((slot) => (
                    <InputOTPSlot key={slot} index={slot} />
                ))}
            </InputOTPGroup>
        </InputOTP>
    );
}

export default InputOtpDemoPreview;
