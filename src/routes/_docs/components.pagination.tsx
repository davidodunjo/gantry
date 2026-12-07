import { type PaginationLayout, paginationLayoutNames } from "@registry/styles/pagination";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import PaginationDemoPreview, {
    paginationDemoShapes,
} from "@/components/pagination-demo/PaginationDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/pagination")({
    validateSearch: validateBaseSearch,
    component: PaginationPage,
});

function PaginationPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [layout, setLayout] = useState<PaginationLayout>("default");
    const [shape, setShape] = useState<(typeof paginationDemoShapes)[number]>("square");

    return (
        <ComponentPage
            name="Pagination"
            description="Moves between pages of results, with page numbers or a compact summary."
        >
            <ComponentPlayground
                stageKey={`${base}-${layout}-${shape}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Layout"
                            options={paginationLayoutNames}
                            value={layout}
                            onChange={setLayout}
                        />
                        <PlaygroundControl
                            label="Shape"
                            options={paginationDemoShapes}
                            value={shape}
                            onChange={setShape}
                        />
                    </div>
                }
            >
                <PaginationDemoPreview base={base} layout={layout} shape={shape} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
