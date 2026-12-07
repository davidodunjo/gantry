import { markerVariantNames } from "@registry/styles/marker";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import MarkerDemoPreview, { markerDemoLabels } from "@/components/marker-demo/MarkerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/marker")({
    validateSearch: validateBaseSearch,
    component: MarkerPage,
});

function MarkerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof markerVariantNames)[number]>("default");
    const [label, setLabel] = useState<(typeof markerDemoLabels)[number]>("Today");

    return (
        <ComponentPage
            name="Marker"
            description="A hairline with a short label, for dates and unread points inside a conversation."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${label}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={markerVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Label"
                            options={markerDemoLabels}
                            value={label}
                            onChange={setLabel}
                        />
                    </div>
                }
            >
                <MarkerDemoPreview base={base} variant={variant} label={label} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
