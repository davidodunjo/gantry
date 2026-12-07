import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import DirectionDemoPreview, {
    directionDemoDirections,
} from "@/components/direction-demo/DirectionDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/direction")({
    validateSearch: validateBaseSearch,
    component: DirectionPage,
});

function DirectionPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [direction, setDirection] = useState<(typeof directionDemoDirections)[number]>("ltr");

    return (
        <ComponentPage
            name="Direction"
            description="Tells components whether text runs left to right or right to left, so arrows and keys follow."
        >
            <ComponentPlayground
                stageKey={`${base}-${direction}`}
                controls={
                    <PlaygroundControl
                        label="Direction"
                        options={directionDemoDirections}
                        value={direction}
                        onChange={setDirection}
                    />
                }
            >
                <DirectionDemoPreview base={base} direction={direction} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
