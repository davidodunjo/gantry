import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import RadioGroupExamples from "@/components/component-examples/RadioGroupExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const sizeOptions = ["default", "md"] as const;
const selectedOptions = ["email", "sms", "push"] as const;
const disabledOptions = ["no", "yes"] as const;
const channels = [
    { value: "email", name: "Email" },
    { value: "sms", name: "SMS" },
    { value: "push", name: "Push" },
];

export const Route = createFileRoute("/_docs/components/radio-group")({
    component: RadioGroupPage,
});

function RadioGroupPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [selected, setSelected] = useState<(typeof selectedOptions)[number]>("email");
    const [disabled, setDisabled] = useState<(typeof disabledOptions)[number]>("no");
    const isMedium = size === "md";
    const rowClassName = isMedium ? "flex items-center gap-3" : "flex items-center gap-2";
    const labelClassName = isMedium ? "text-base" : undefined;
    const sizeProp = isMedium ? ' size="md"' : "";
    const labelClassProp = isMedium ? ' className="text-base"' : "";
    const disabledProp = disabled === "yes" ? " disabled" : "";
    const itemsCode = channels
        .map(
            (channel) =>
                `<div className="${rowClassName}"><RadioGroupItem value="${channel.value}" id="${channel.value}"${sizeProp} /><Label htmlFor="${channel.value}"${labelClassProp}>${channel.name}</Label></div>`,
        )
        .join("");

    return (
        <ComponentPage
            examples={<RadioGroupExamples />}
            name="Radio Group"
            description="Picks one option from a set."
        >
            <ComponentPlayground
                code={`<RadioGroup defaultValue="${selected}"${disabledProp}>${itemsCode}</RadioGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Selected"
                            options={selectedOptions}
                            value={selected}
                            onChange={setSelected}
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
                <RadioGroup defaultValue={selected} disabled={disabled === "yes"}>
                    {channels.map((channel) => (
                        <div key={channel.value} className={rowClassName}>
                            <RadioGroupItem value={channel.value} id={channel.value} size={size} />
                            <Label htmlFor={channel.value} className={labelClassName}>
                                {channel.name}
                            </Label>
                        </div>
                    ))}
                </RadioGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
