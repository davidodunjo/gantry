import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import LabelDemoPreview from "@/components/label-demo/LabelDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/label")({
    validateSearch: validateBaseSearch,
    component: LabelPage,
});

const requiredOptions = ["optional", "required"] as const;

function LabelPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [required, setRequired] = useState<(typeof requiredOptions)[number]>("optional");

    return (
        <ComponentPage
            name="Label"
            description="Names a form control, and passes a press on it to the control."
        >
            <ComponentPlayground
                stageKey={base}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Required"
                            options={requiredOptions}
                            value={required}
                            onChange={setRequired}
                        />
                    </div>
                }
            >
                <LabelDemoPreview required={required === "required"} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
