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
import ToggleDemoPreview, { toggleDemoContents } from "@/components/toggle-demo/ToggleDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/toggle")({
    validateSearch: validateBaseSearch,
    component: TogglePage,
});

const states = ["idle", "disabled"] as const;

function TogglePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<ToggleVariant>("default");
    const [size, setSize] = useState<ToggleSize>("default");
    const [content, setContent] = useState<(typeof toggleDemoContents)[number]>("icon");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Toggle"
            description="A button that stays pressed until it is pressed again."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${size}-${content}`}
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
                    kind="toggle"
                    variant={variant}
                    size={size}
                    content={content}
                    selection="multiple"
                    spacing="apart"
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
