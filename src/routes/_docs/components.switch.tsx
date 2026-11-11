import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SwitchExamples from "@/components/component-examples/SwitchExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Switch } from "@/components/ui/switch";

const sizeOptions = ["default", "md"] as const;
const stateOptions = ["off", "on"] as const;
const disabledOptions = ["no", "yes"] as const;

export const Route = createFileRoute("/_docs/components/switch")({ component: SwitchPage });

function SwitchPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("on");
    const [disabled, setDisabled] = useState<(typeof disabledOptions)[number]>("no");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const stateProp = state === "on" ? " defaultChecked" : "";
    const disabledProp = disabled === "yes" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<SwitchExamples />}
            name="Switch"
            description="Applies a setting straight away."
        >
            <ComponentPlayground
                code={`<Switch${sizeProp}${stateProp}${disabledProp} />`}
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
                <Switch
                    aria-label="Notifications"
                    size={size}
                    defaultChecked={state === "on"}
                    disabled={disabled === "yes"}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
