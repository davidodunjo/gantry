import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SeparatorDemoPreview, {
    separatorDemoOrientations,
} from "@/components/separator-demo/SeparatorDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/separator")({
    validateSearch: validateBaseSearch,
    component: SeparatorPage,
});

function SeparatorPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [orientation, setOrientation] =
        useState<(typeof separatorDemoOrientations)[number]>("horizontal");

    return (
        <ComponentPage
            name="Separator"
            description="Divides groups of content with a horizontal or vertical line."
        >
            <ComponentPlayground
                stageKey={`${base}-${orientation}`}
                controls={
                    <PlaygroundControl
                        label="Orientation"
                        options={separatorDemoOrientations}
                        value={orientation}
                        onChange={setOrientation}
                    />
                }
            >
                <SeparatorDemoPreview base={base} orientation={orientation} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
