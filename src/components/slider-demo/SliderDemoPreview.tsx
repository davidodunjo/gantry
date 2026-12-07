import * as BaseSlider from "@registry/bases/base/ui/slider";
import * as UiSdkSlider from "@registry/bases/ui-sdk/ui/slider";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const sliderDemoValues = ["single", "range"] as const;

type SliderDemoPreviewProps = {
    base: ComponentBase;
    value: (typeof sliderDemoValues)[number];
    state: (typeof disabledDemoStates)[number];
};

function SliderDemoPreview({ base, value, state }: SliderDemoPreviewProps) {
    const { Slider } = base === "base" ? BaseSlider : UiSdkSlider;
    const disabled = state === "disabled";

    return (
        <div className="w-72 max-w-full">
            {value === "range" ? (
                <Slider defaultValue={[25, 65]} disabled={disabled} aria-label="Price range" />
            ) : (
                <Slider defaultValue={[40]} disabled={disabled} aria-label="Volume" />
            )}
        </div>
    );
}

export default SliderDemoPreview;
