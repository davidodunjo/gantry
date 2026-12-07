import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SliderDemoPreview, { sliderDemoValues } from "@/components/slider-demo/SliderDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/slider")({ component: SliderPage });

function SliderPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        value: { options: sliderDemoValues, initial: "single" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Slider"
            description="Picks a number or a range along a scale."
            playground={playground}
        >
            <SliderDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
