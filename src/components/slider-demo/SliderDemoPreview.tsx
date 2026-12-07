import { Slider as BaseSlider } from "@registry/bases/base/ui/slider";
import { Slider as UiSdkSlider } from "@registry/bases/ui-sdk/ui/slider";
import type { ComponentBase } from "@/configs/componentBases";

export const sliderDemoValues = ["single", "range"] as const;

export type SliderDemoValue = (typeof sliderDemoValues)[number];

type SliderDemoPreviewProps = {
    value: SliderDemoValue;
    disabled: boolean;
    base: ComponentBase;
};

function SliderDemoPreview({ value, disabled, base }: SliderDemoPreviewProps) {
    const Slider = base === "base" ? BaseSlider : UiSdkSlider;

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
