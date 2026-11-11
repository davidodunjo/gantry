import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import SliderExamples from "@/components/component-examples/SliderExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Slider } from "@/components/ui/slider";

const typeOptions = ["range", "single"] as const;
const labelOptions = ["none", "top", "bottom"] as const;
const disabledOptions = ["no", "yes"] as const;

const percentFormat = { style: "unit", unit: "percent" } as const;

export const Route = createFileRoute("/_docs/components/slider")({ component: SliderPage });

function SliderPage() {
    const [type, setType] = useState<(typeof typeOptions)[number]>("range");
    const [label, setLabel] = useState<(typeof labelOptions)[number]>("none");
    const [disabled, setDisabled] = useState<(typeof disabledOptions)[number]>("no");
    const defaultValue = type === "range" ? [0, 25] : 50;
    const valueProp = type === "range" ? "defaultValue={[0, 25]}" : "defaultValue={50}";
    const labelProp =
        label === "none"
            ? ""
            : ` valueLabel="${label}" format={{ style: "unit", unit: "percent" }}`;
    const disabledProp = disabled === "yes" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<SliderExamples />}
            name="Slider"
            description="Picks a value or a range by dragging."
        >
            <ComponentPlayground
                code={`<Slider ${valueProp}${labelProp}${disabledProp} aria-label="Price" className="w-80 max-w-full" />`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Type"
                            options={typeOptions}
                            value={type}
                            onChange={setType}
                        />
                        <PlaygroundControl
                            label="Label"
                            options={labelOptions}
                            value={label}
                            onChange={setLabel}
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
                <Slider
                    defaultValue={defaultValue}
                    valueLabel={label === "none" ? undefined : label}
                    format={label === "none" ? undefined : percentFormat}
                    disabled={disabled === "yes"}
                    aria-label="Price"
                    className="w-80 max-w-full"
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
