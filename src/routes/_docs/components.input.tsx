import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import InputExamples from "@/components/component-examples/InputExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Input } from "@/components/ui/input";

const sizeOptions = ["default", "md", "lg"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

export const Route = createFileRoute("/_docs/components/input")({ component: InputPage });

function InputPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const invalidProp = state === "invalid" ? " aria-invalid" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<InputExamples />}
            name="Input"
            description="Takes a single line of text."
        >
            <ComponentPlayground
                code={`<Input${sizeProp}${invalidProp}${disabledProp} placeholder="you@example.com" />`}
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
                <Input
                    className="w-64 max-w-full"
                    size={size}
                    aria-invalid={state === "invalid" || undefined}
                    disabled={state === "disabled"}
                    aria-label="Email"
                    placeholder="you@example.com"
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
