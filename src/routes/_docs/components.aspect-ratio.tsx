import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AspectRatioDemoPreview, {
    aspectRatioDemoRatios,
} from "@/components/aspect-ratio-demo/AspectRatioDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/aspect-ratio")({
    validateSearch: validateBaseSearch,
    component: AspectRatioPage,
});

function AspectRatioPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [ratio, setRatio] = useState<(typeof aspectRatioDemoRatios)[number]>("16:9");

    return (
        <ComponentPage
            name="Aspect Ratio"
            description="Keeps its content at a fixed width-to-height ratio at any width."
        >
            <ComponentPlayground
                stageKey={`${base}-${ratio}`}
                controls={
                    <PlaygroundControl
                        label="Ratio"
                        options={aspectRatioDemoRatios}
                        value={ratio}
                        onChange={setRatio}
                    />
                }
            >
                <AspectRatioDemoPreview base={base} ratio={ratio} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
