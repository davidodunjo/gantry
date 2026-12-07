import { inputOtpSizeNames, type InputOtpSize } from "@registry/styles/input-otp";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import InputOtpDemoPreview from "@/components/input-otp-demo/InputOtpDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/input-otp")({
    validateSearch: validateBaseSearch,
    component: InputOtpPage,
});

function InputOtpPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<InputOtpSize>("default");

    return (
        <ComponentPage
            name="Input OTP"
            description="Enters a one-time code, one character per box, with paste and autofill."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={inputOtpSizeNames} />}
            >
                <InputOtpDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
