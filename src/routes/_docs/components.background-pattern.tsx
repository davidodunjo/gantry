import {
    backgroundPatternNames,
    backgroundPatternSizeNames,
} from "@registry/styles/background-pattern-parts";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import BackgroundPatternDemoPreview from "@/components/background-pattern-demo/BackgroundPatternDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/background-pattern")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [pattern, setPattern] = useState<(typeof backgroundPatternNames)[number]>("grid");
    const [size, setSize] = useState<(typeof backgroundPatternSizeNames)[number]>("md");

    return (
        <ComponentPage
            name="Background Pattern"
            description="A faded circle, square or grid drawn behind a section."
        >
            <ComponentPlayground
                stageKey={`${base}-${pattern}-${size}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Pattern"
                            options={backgroundPatternNames}
                            value={pattern}
                            onChange={setPattern}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={backgroundPatternSizeNames}
                            value={size}
                            onChange={setSize}
                        />
                    </div>
                }
            >
                <BackgroundPatternDemoPreview base={base} pattern={pattern} size={size} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
