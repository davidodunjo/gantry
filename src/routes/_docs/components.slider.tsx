import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SliderDemoPreview, {
    type SliderDemoValue,
    sliderDemoValues,
} from "@/components/slider-demo/SliderDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/slider")({
    validateSearch: validateBaseSearch,
    component: SliderPage,
});

const sliderStates = ["idle", "disabled"] as const;

function SliderPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [value, setValue] = useState<SliderDemoValue>("single");
    const [state, setState] = useState<(typeof sliderStates)[number]>("idle");

    return (
        <ComponentPage name="Slider" description="Picks a number or a range along a scale.">
            <ComponentPlayground
                stageKey={`${base}-${value}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Value"
                            options={sliderDemoValues}
                            value={value}
                            onChange={setValue}
                        />
                        <PlaygroundControl
                            label="State"
                            options={sliderStates}
                            value={state}
                            onChange={setState}
                        />
                    </div>
                }
            >
                <SliderDemoPreview value={value} disabled={state === "disabled"} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
