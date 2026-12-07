import {
    type ToggleSize,
    type ToggleVariant,
    toggleSizeNames,
    toggleVariantNames,
} from "@registry/styles/toggle";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ToggleDemoPreview, {
    toggleDemoContents,
    toggleDemoSelections,
    toggleDemoSpacings,
} from "@/components/toggle-demo/ToggleDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/toggle-group")({
    validateSearch: validateBaseSearch,
    component: ToggleGroupPage,
});

const states = ["idle", "disabled"] as const;

function ToggleGroupPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<ToggleVariant>("outline");
    const [size, setSize] = useState<ToggleSize>("default");
    const [content, setContent] = useState<(typeof toggleDemoContents)[number]>("icon");
    const [selection, setSelection] = useState<(typeof toggleDemoSelections)[number]>("multiple");
    const [spacing, setSpacing] = useState<(typeof toggleDemoSpacings)[number]>("joined");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Toggle Group"
            description="A row of toggles that share one value and arrow-key navigation."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${content}-${selection}-${spacing}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={toggleVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={toggleSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Content"
                            options={toggleDemoContents}
                            value={content}
                            onChange={setContent}
                        />
                        <PlaygroundControl
                            label="Selection"
                            options={toggleDemoSelections}
                            value={selection}
                            onChange={setSelection}
                        />
                        <PlaygroundControl
                            label="Spacing"
                            options={toggleDemoSpacings}
                            value={spacing}
                            onChange={setSpacing}
                        />
                        <PlaygroundControl
                            label="State"
                            options={states}
                            value={state}
                            onChange={setState}
                        />
                    </div>
                }
            >
                <ToggleDemoPreview
                    base={base}
                    kind="group"
                    variant={variant}
                    size={size}
                    content={content}
                    selection={selection}
                    spacing={spacing}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
