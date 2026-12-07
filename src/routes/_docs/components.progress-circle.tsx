import {
    progressCircleShapeNames,
    progressCircleSizeNames,
} from "@registry/styles/progress-circle";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ProgressCircleDemoPreview, {
    progressCircleDemoLabels,
} from "@/components/progress-circle-demo/ProgressCircleDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/progress-circle")({
    validateSearch: validateBaseSearch,
    component: ProgressCirclePage,
});

const values = ["25", "60", "100"] as const;

function ProgressCirclePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof progressCircleSizeNames)[number]>("default");
    const [shape, setShape] = useState<(typeof progressCircleShapeNames)[number]>("circle");
    const [value, setValue] = useState<(typeof values)[number]>("60");
    const [label, setLabel] = useState<(typeof progressCircleDemoLabels)[number]>("label");

    return (
        <ComponentPage
            name="Progress Circle"
            description="Shows progress as a ring or half ring, with the percentage in the middle."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${shape}-${label}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={progressCircleSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Shape"
                            options={progressCircleShapeNames}
                            value={shape}
                            onChange={setShape}
                        />
                        <PlaygroundControl
                            label="Value"
                            options={values}
                            value={value}
                            onChange={setValue}
                        />
                        <PlaygroundControl
                            label="Label"
                            options={progressCircleDemoLabels}
                            value={label}
                            onChange={setLabel}
                        />
                    </div>
                }
            >
                <ProgressCircleDemoPreview
                    base={base}
                    size={size}
                    shape={shape}
                    value={Number(value)}
                    label={label}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
