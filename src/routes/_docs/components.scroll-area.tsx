import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ScrollAreaDemoPreview, {
    scrollAreaDemoOrientations,
} from "@/components/scroll-area-demo/ScrollAreaDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/scroll-area")({
    validateSearch: validateBaseSearch,
    component: ScrollAreaPage,
});

function ScrollAreaPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [orientation, setOrientation] =
        useState<(typeof scrollAreaDemoOrientations)[number]>("vertical");

    return (
        <ComponentPage
            name="Scroll Area"
            description="A region that scrolls natively, with the same slim scrollbar the whole app uses."
        >
            <ComponentPlayground
                stageKey={`${base}-${orientation}`}
                controls={
                    <PlaygroundControl
                        label="Orientation"
                        options={scrollAreaDemoOrientations}
                        value={orientation}
                        onChange={setOrientation}
                    />
                }
            >
                <ScrollAreaDemoPreview base={base} orientation={orientation} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
