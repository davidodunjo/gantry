import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CarouselDemoPreview, {
    carouselDemoDots,
    carouselDemoOrientations,
} from "@/components/carousel-demo/CarouselDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/carousel")({
    validateSearch: validateBaseSearch,
    component: CarouselPage,
});

function CarouselPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [orientation, setOrientation] =
        useState<(typeof carouselDemoOrientations)[number]>("horizontal");
    const [dots, setDots] = useState<(typeof carouselDemoDots)[number]>("dots");

    return (
        <ComponentPage
            name="Carousel"
            description="Pages through slides one view at a time, by swipe, arrow buttons, dots or arrow keys."
        >
            <ComponentPlayground
                stageKey={`${base}-${orientation}-${dots}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Orientation"
                            options={carouselDemoOrientations}
                            value={orientation}
                            onChange={setOrientation}
                        />
                        <PlaygroundControl
                            label="Indicators"
                            options={carouselDemoDots}
                            value={dots}
                            onChange={setDots}
                        />
                    </div>
                }
            >
                <CarouselDemoPreview base={base} orientation={orientation} dots={dots} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
