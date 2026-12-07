import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CollapsibleDemoPreview, {
    collapsibleDemoStarts,
} from "@/components/collapsible-demo/CollapsibleDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/collapsible")({
    validateSearch: validateBaseSearch,
    component: CollapsiblePage,
});

const states = ["idle", "disabled"] as const;

function CollapsiblePage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [start, setStart] = useState<(typeof collapsibleDemoStarts)[number]>("closed");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage name="Collapsible" description="Shows and hides one panel of content.">
            <ComponentPlayground
                stageKey={`${base}-${start}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Start"
                            options={collapsibleDemoStarts}
                            value={start}
                            onChange={setStart}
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
                <CollapsibleDemoPreview base={base} start={start} disabled={state === "disabled"} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
