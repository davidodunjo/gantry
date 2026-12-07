import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import SkeletonDemoPreview, {
    skeletonDemoLayouts,
} from "@/components/skeleton-demo/SkeletonDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/skeleton")({
    validateSearch: validateBaseSearch,
    component: SkeletonPage,
});

function SkeletonPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [layout, setLayout] = useState<(typeof skeletonDemoLayouts)[number]>("profile");

    return (
        <ComponentPage
            name="Skeleton"
            description="A placeholder shaped like the content that is on its way."
        >
            <ComponentPlayground
                stageKey={`${base}-${layout}`}
                controls={
                    <PlaygroundControl
                        label="Layout"
                        options={skeletonDemoLayouts}
                        value={layout}
                        onChange={setLayout}
                    />
                }
            >
                <SkeletonDemoPreview base={base} layout={layout} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
