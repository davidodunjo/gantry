import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown } from "@untitledui/icons";
import { useState } from "react";
import CollapsibleExamples from "@/components/component-examples/CollapsibleExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

const initialOptions = ["closed", "open"] as const;
const stateOptions = ["enabled", "disabled"] as const;

export const Route = createFileRoute("/_docs/components/collapsible")({
    component: CollapsiblePage,
});

function CollapsiblePage() {
    const [initial, setInitial] = useState<(typeof initialOptions)[number]>("closed");
    const [state, setState] = useState<(typeof stateOptions)[number]>("enabled");
    const defaultOpenProp = initial === "open" ? " defaultOpen" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";

    return (
        <ComponentPage
            name="Collapsible"
            description="Shows and hides a block of content."
            examples={<CollapsibleExamples />}
        >
            <ComponentPlayground
                tall
                code={`<Collapsible${defaultOpenProp}${disabledProp} className="w-72 max-w-full"><CollapsibleTrigger render={<Button variant="outline" />}>Order details<ChevronDown data-icon="inline-end" /></CollapsibleTrigger><CollapsibleContent><p className="pt-3 text-sm text-foreground/80">Shipped on Tuesday. Arrives in 3 to 5 days.</p></CollapsibleContent></Collapsible>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Initial"
                            options={initialOptions}
                            value={initial}
                            onChange={setInitial}
                        />
                        <PlaygroundControl
                            label="State"
                            options={stateOptions}
                            value={state}
                            onChange={setState}
                        />
                    </>
                }
            >
                <Collapsible
                    defaultOpen={initial === "open"}
                    disabled={state === "disabled"}
                    className="w-72 max-w-full"
                >
                    <CollapsibleTrigger render={<Button variant="outline" />}>
                        Order details
                        <ChevronDown data-icon="inline-end" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                        <p className="pt-3 text-sm text-foreground/80">
                            Shipped on Tuesday. Arrives in 3 to 5 days.
                        </p>
                    </CollapsibleContent>
                </Collapsible>
            </ComponentPlayground>
        </ComponentPage>
    );
}
