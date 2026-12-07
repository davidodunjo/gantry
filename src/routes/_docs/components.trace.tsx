import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import TraceDemoPreview, { traceDemoRuns } from "@/components/trace-demo/TraceDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/trace")({
    validateSearch: validateBaseSearch,
    component: TracePage,
});

function TracePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [run, setRun] = useState<(typeof traceDemoRuns)[number]>("finished");

    return (
        <ComponentPage
            name="Trace"
            description="The steps an agent took, each with a status, a duration and openable detail."
        >
            <ComponentPlayground
                stageKey={`${base}-${run}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Run"
                            options={traceDemoRuns}
                            value={run}
                            onChange={setRun}
                        />
                    </div>
                }
            >
                <TraceDemoPreview base={base} run={run} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
