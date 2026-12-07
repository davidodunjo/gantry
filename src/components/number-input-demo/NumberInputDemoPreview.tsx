import * as BaseNumberInput from "@registry/bases/base/ui/number-input";
import * as UiSdkNumberInput from "@registry/bases/ui-sdk/ui/number-input";
import type { NumberInputOrientation, NumberInputSize } from "@registry/styles/number-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type NumberInputDemoPreviewProps = {
    base: ComponentBase;
    size: NumberInputSize;
    state: (typeof fieldDemoStates)[number];
    steppers: NumberInputOrientation;
};

function NumberInputDemoPreview({ base, size, state, steppers }: NumberInputDemoPreviewProps) {
    const { NumberInput } = base === "base" ? BaseNumberInput : UiSdkNumberInput;

    return (
        <NumberInput
            aria-label="Seats"
            defaultValue={4}
            min={1}
            max={99}
            size={size}
            orientation={steppers}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-40"
        />
    );
}

export default NumberInputDemoPreview;
