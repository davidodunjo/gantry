import { Input as BaseInput } from "@registry/bases/base/ui/input";
import { Input as UiSdkInput } from "@registry/bases/ui-sdk/ui/input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type InputDemoPreviewProps = { demo: FieldDemo<InputSize>; base: ComponentBase };

function InputDemoPreview({ demo, base }: InputDemoPreviewProps) {
    const Input = base === "base" ? BaseInput : UiSdkInput;

    return (
        <Input
            size={demo.size}
            type="email"
            placeholder="olivia@marklite.com"
            aria-label="Email"
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid" || undefined}
            className="w-80 max-w-full"
        />
    );
}

export default InputDemoPreview;
