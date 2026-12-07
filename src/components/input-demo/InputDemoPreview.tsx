import * as BaseInput from "@registry/bases/base/ui/input";
import * as UiSdkInput from "@registry/bases/ui-sdk/ui/input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type InputDemoPreviewProps = {
    base: ComponentBase;
    size: InputSize;
    state: (typeof fieldDemoStates)[number];
};

function InputDemoPreview({ base, size, state }: InputDemoPreviewProps) {
    const { Input } = base === "base" ? BaseInput : UiSdkInput;

    return (
        <Input
            size={size}
            type="email"
            placeholder="olivia@marklite.com"
            aria-label="Email"
            disabled={state === "disabled"}
            aria-invalid={state === "invalid" || undefined}
            className="w-80 max-w-full"
        />
    );
}

export default InputDemoPreview;
