import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import TooltipExamples from "@/components/component-examples/TooltipExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

const sideOptions = ["top", "right", "bottom", "left"] as const;
const descriptionOptions = ["no", "yes"] as const;

export const Route = createFileRoute("/_docs/components/tooltip")({ component: TooltipPage });

function TooltipPage() {
    const [side, setSide] = useState<(typeof sideOptions)[number]>("top");
    const [description, setDescription] = useState<(typeof descriptionOptions)[number]>("no");
    const hasDescription = description === "yes";
    const sideProp = side === "top" ? "" : ` side="${side}"`;
    const descriptionCode = hasDescription ? "<p>Changes sync to every device.</p>" : "";

    return (
        <ComponentPage
            examples={<TooltipExamples />}
            name="Tooltip"
            description="Explains a control when it is hovered or focused."
        >
            <ComponentPlayground
                code={`<Tooltip><TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger><TooltipContent${sideProp}>Save your changes${descriptionCode}</TooltipContent></Tooltip>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Side"
                            options={sideOptions}
                            value={side}
                            onChange={setSide}
                        />
                        <PlaygroundControl
                            label="Description"
                            options={descriptionOptions}
                            value={description}
                            onChange={setDescription}
                        />
                    </>
                }
            >
                <Tooltip>
                    <TooltipTrigger render={<Button variant="outline" />}>Hover me</TooltipTrigger>
                    <TooltipContent side={side}>
                        Save your changes
                        {hasDescription && <p>Changes sync to every device.</p>}
                    </TooltipContent>
                </Tooltip>
            </ComponentPlayground>
        </ComponentPage>
    );
}
