import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import ProgressDemoPreview, {
    progressDemoParts,
    progressDemoValues,
} from "@/components/progress-demo/ProgressDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/progress")({
    validateSearch: validateBaseSearch,
    component: ProgressPage,
});

function ProgressPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [value, setValue] = useState<(typeof progressDemoValues)[number]>("40");
    const [parts, setParts] = useState<(typeof progressDemoParts)[number]>("label and value");

    return (
        <ComponentPage
            name="Progress"
            description="Shows how far a task has come, or that it is still working."
        >
            <ComponentPlayground
                stageKey={`${base}-${parts}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Value"
                            options={progressDemoValues}
                            value={value}
                            onChange={setValue}
                        />
                        <PlaygroundControl
                            label="Parts"
                            options={progressDemoParts}
                            value={parts}
                            onChange={setParts}
                        />
                    </div>
                }
            >
                <ProgressDemoPreview base={base} value={value} parts={parts} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
