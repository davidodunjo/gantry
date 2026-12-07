import { NumberInput as BaseNumberInput } from "@registry/bases/base/ui/number-input";
import { NumberInput as UiSdkNumberInput } from "@registry/bases/ui-sdk/ui/number-input";
import type { NumberInputOrientation, NumberInputSize } from "@registry/styles/number-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { OptionDemo } from "@/hooks/useOptionDemo";

type NumberInputDemoPreviewProps = {
    demo: OptionDemo<NumberInputSize, NumberInputOrientation>;
    base: ComponentBase;
};

function NumberInputDemoPreview({ demo, base }: NumberInputDemoPreviewProps) {
    const NumberInput = base === "base" ? BaseNumberInput : UiSdkNumberInput;

    return (
        <NumberInput
            aria-label="Seats"
            defaultValue={4}
            min={1}
            max={99}
            size={demo.size}
            orientation={demo.option}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-40"
        />
    );
}

export default NumberInputDemoPreview;
