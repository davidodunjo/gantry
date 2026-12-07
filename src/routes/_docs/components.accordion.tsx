import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import AccordionDemoPreview, {
    accordionDemoSelections,
} from "@/components/accordion-demo/AccordionDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/accordion")({
    validateSearch: validateBaseSearch,
    component: AccordionPage,
});

const states = ["idle", "disabled"] as const;

function AccordionPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [selection, setSelection] = useState<(typeof accordionDemoSelections)[number]>("single");
    const [state, setState] = useState<(typeof states)[number]>("idle");

    return (
        <ComponentPage
            name="Accordion"
            description="Shows and hides sections of content from their headings."
        >
            <ComponentPlayground
                stageKey={`${base}-${selection}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Selection"
                            options={accordionDemoSelections}
                            value={selection}
                            onChange={setSelection}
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
                <AccordionDemoPreview
                    base={base}
                    selection={selection}
                    disabled={state === "disabled"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
