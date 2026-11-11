import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CheckboxExamples from "@/components/component-examples/CheckboxExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Checkbox } from "@/components/ui/checkbox";

const sizeOptions = ["default", "md"] as const;
const stateOptions = ["unchecked", "checked", "indeterminate"] as const;
const disabledOptions = ["no", "yes"] as const;

export const Route = createFileRoute("/_docs/components/checkbox")({ component: CheckboxPage });

function CheckboxPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("checked");
    const [disabled, setDisabled] = useState<(typeof disabledOptions)[number]>("no");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const stateProp = {
        unchecked: "",
        checked: " defaultChecked",
        indeterminate: " indeterminate",
    }[state];
    const disabledProp = disabled === "yes" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<CheckboxExamples />}
            name="Checkbox"
            description="Turns one or more choices on or off."
        >
            <ComponentPlayground
                code={`<Checkbox${sizeProp}${stateProp}${disabledProp} />`}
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
                        <PlaygroundControl
                            label="Disabled"
                            options={disabledOptions}
                            value={disabled}
                            onChange={setDisabled}
                        />
                    </>
                }
            >
                <Checkbox
                    aria-label="Accept"
                    size={size}
                    defaultChecked={state === "checked"}
                    indeterminate={state === "indeterminate"}
                    disabled={disabled === "yes"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
