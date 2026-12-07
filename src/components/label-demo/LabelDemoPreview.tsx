import { Input as BaseInput } from "@registry/bases/base/ui/input";
import { Label as BaseLabel } from "@registry/bases/base/ui/label";
import { Input as UiSdkInput } from "@registry/bases/ui-sdk/ui/input";
import { Label as UiSdkLabel } from "@registry/bases/ui-sdk/ui/label";
import type { ComponentBase } from "@/configs/componentBases";

type LabelDemoPreviewProps = { required: boolean; base: ComponentBase };

function LabelDemoPreview({ required, base }: LabelDemoPreviewProps) {
    const Label = base === "base" ? BaseLabel : UiSdkLabel;
    const Input = base === "base" ? BaseInput : UiSdkInput;

    return (
        <div className="flex w-80 max-w-full flex-col gap-1.5">
            <Label htmlFor={`label-demo-${base}`} required={required}>
                Email
            </Label>
            <Input
                id={`label-demo-${base}`}
                type="email"
                placeholder="olivia@marklite.com"
                required={required}
            />
        </div>
    );
}

export default LabelDemoPreview;
