import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import TextareaExamples from "@/components/component-examples/TextareaExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Textarea } from "@/components/ui/textarea";

const sizeOptions = ["default", "md"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

export const Route = createFileRoute("/_docs/components/textarea")({ component: TextareaPage });

function TextareaPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const invalidProp = state === "invalid" ? " aria-invalid" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<TextareaExamples />}
            name="Textarea"
            description="Takes several lines of text."
        >
            <ComponentPlayground
                code={`<Textarea${sizeProp}${invalidProp}${disabledProp} placeholder="Add a note" />`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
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
                <Textarea
                    className="w-72 max-w-full"
                    size={size}
                    aria-invalid={state === "invalid" || undefined}
                    disabled={state === "disabled"}
                    aria-label="Note"
                    placeholder="Add a note"
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
