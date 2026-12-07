import * as BaseInput from "@registry/bases/base/ui/input";
import * as BaseLabel from "@registry/bases/base/ui/label";
import * as UiSdkInput from "@registry/bases/ui-sdk/ui/input";
import * as UiSdkLabel from "@registry/bases/ui-sdk/ui/label";
import type { ComponentBase } from "@/configs/componentBases";

export const labelDemoRequirements = ["optional", "required"] as const;

type LabelDemoPreviewProps = {
    base: ComponentBase;
    required: (typeof labelDemoRequirements)[number];
};

function LabelDemoPreview({ base, required }: LabelDemoPreviewProps) {
    const { Label } = base === "base" ? BaseLabel : UiSdkLabel;
    const { Input } = base === "base" ? BaseInput : UiSdkInput;
    const inputId = `label-demo-${base}`;
    const isRequired = required === "required";

    return (
        <div className="flex w-80 max-w-full flex-col gap-1.5">
            <Label htmlFor={inputId} required={isRequired}>
                Email
            </Label>
            <Input
                id={inputId}
                type="email"
                placeholder="olivia@marklite.com"
                required={isRequired}
            />
        </div>
    );
}

export default LabelDemoPreview;
