import { inputOtpSizeNames } from "@registry/styles/input-otp";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import InputOtpDemoPreview from "@/components/input-otp-demo/InputOtpDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/input-otp")({ component: InputOtpPage });

function InputOtpPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: inputOtpSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Input OTP"
            description="Enters a one-time code, one character per box, with paste and autofill."
            playground={playground}
        >
            <InputOtpDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
