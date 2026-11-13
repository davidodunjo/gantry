import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "@/components/ui/input-otp";

const sizeOptions = ["default", "md", "lg", "xl", "2xl", "3xl"] as const;
const lengthOptions = ["4", "6"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

const stateProps = {
    default: "",
    invalid: " aria-invalid",
    disabled: " disabled",
} as const;

export const Route = createFileRoute("/_docs/components/input-otp")({ component: InputOTPPage });

function InputOTPPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("xl");
    const [length, setLength] = useState<(typeof lengthOptions)[number]>("6");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const isSixDigits = length === "6";
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const slotsCode = "<InputOTPSlot />".repeat(isSixDigits ? 3 : 4);
    const groupsCode = isSixDigits
        ? `<InputOTPGroup>${slotsCode}</InputOTPGroup><InputOTPSeparator /><InputOTPGroup>${slotsCode}</InputOTPGroup>`
        : `<InputOTPGroup>${slotsCode}</InputOTPGroup>`;

    return (
        <ComponentPage
            name="Input OTP"
            description="Takes a one-time code, one character per slot."
        >
            <ComponentPlayground
                code={`<InputOTP maxLength={${length}}${sizeProp}${stateProps[state]} aria-label="Verification code">${groupsCode}</InputOTP>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Length"
                            options={lengthOptions}
                            value={length}
                            onChange={setLength}
                        />
                        <PlaygroundControl
                            label="State"
                            options={stateOptions}
                            value={state}
                            onChange={setState}
                        />
                    </>
                }
            >
                <InputOTP
                    maxLength={Number(length)}
                    size={size}
                    aria-invalid={state === "invalid" || undefined}
                    disabled={state === "disabled"}
                    aria-label="Verification code"
                >
                    <InputOTPGroup>
                        <InputOTPSlot />
                        <InputOTPSlot />
                        <InputOTPSlot />
                        {!isSixDigits && <InputOTPSlot />}
                    </InputOTPGroup>
                    {isSixDigits && (
                        <>
                            <InputOTPSeparator />
                            <InputOTPGroup>
                                <InputOTPSlot />
                                <InputOTPSlot />
                                <InputOTPSlot />
                            </InputOTPGroup>
                        </>
                    )}
                </InputOTP>
            </ComponentPlayground>
        </ComponentPage>
    );
}
