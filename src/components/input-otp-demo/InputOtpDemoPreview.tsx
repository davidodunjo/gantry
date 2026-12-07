import * as BaseInputOtp from "@registry/bases/base/ui/input-otp";
import * as UiSdkInputOtp from "@registry/bases/ui-sdk/ui/input-otp";
import type { InputOtpSize } from "@registry/styles/input-otp";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type InputOtpDemoPreviewProps = { demo: FieldDemo<InputOtpSize>; base: ComponentBase };

// The largest boxes are 64px, so they take four digits to fit a phone.
function InputOtpDemoPreview({ demo, base }: InputOtpDemoPreviewProps) {
    const { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } =
        base === "base" ? BaseInputOtp : UiSdkInputOtp;
    const half = demo.size === "xl" ? 2 : 3;

    return (
        <InputOTP
            aria-label="Verification code"
            maxLength={half * 2}
            size={demo.size}
            disabled={demo.state === "disabled"}
            invalid={demo.state === "invalid"}
        >
            <InputOTPGroup>
                {Array.from({ length: half }, (_, index) => (
                    <InputOTPSlot key={index} index={index} />
                ))}
            </InputOTPGroup>
            <InputOTPSeparator className="mx-1.5" />
            <InputOTPGroup>
                {Array.from({ length: half }, (_, index) => (
                    <InputOTPSlot key={half + index} index={half + index} />
                ))}
            </InputOTPGroup>
        </InputOTP>
    );
}

export default InputOtpDemoPreview;
