import { createFileRoute } from "@tanstack/react-router";
import { Copy01, Mail01, SearchLg } from "@untitledui/icons";
import { type ReactNode, useState } from "react";
import InputGroupExamples from "@/components/component-examples/InputGroupExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import {
    InputGroup,
    InputGroupAddon,
    InputGroupButton,
    InputGroupInput,
    InputGroupText,
} from "@/components/ui/input-group";
import { Kbd } from "@/components/ui/kbd";

const sizeOptions = ["default", "md", "lg"] as const;
const addonOptions = ["icon", "text", "button", "shortcut"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

const addonExamples: Record<
    (typeof addonOptions)[number],
    { code: string; preview: ReactNode; placeholder: string }
> = {
    icon: {
        code: "<InputGroupAddon><Mail01 /></InputGroupAddon>",
        preview: (
            <InputGroupAddon>
                <Mail01 />
            </InputGroupAddon>
        ),
        placeholder: "you@example.com",
    },
    text: {
        code: "<InputGroupAddon><InputGroupText>https://</InputGroupText></InputGroupAddon>",
        preview: (
            <InputGroupAddon>
                <InputGroupText>https://</InputGroupText>
            </InputGroupAddon>
        ),
        placeholder: "example.com",
    },
    button: {
        code: '<InputGroupAddon align="inline-end"><InputGroupButton size="icon-xs" aria-label="Copy"><Copy01 /></InputGroupButton></InputGroupAddon>',
        preview: (
            <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Copy">
                    <Copy01 />
                </InputGroupButton>
            </InputGroupAddon>
        ),
        placeholder: "Paste a link",
    },
    shortcut: {
        code: '<InputGroupAddon><SearchLg /></InputGroupAddon><InputGroupAddon align="inline-end"><Kbd>/</Kbd></InputGroupAddon>',
        preview: (
            <>
                <InputGroupAddon>
                    <SearchLg />
                </InputGroupAddon>
                <InputGroupAddon align="inline-end">
                    <Kbd>/</Kbd>
                </InputGroupAddon>
            </>
        ),
        placeholder: "Search",
    },
};

export const Route = createFileRoute("/_docs/components/input-group")({
    component: InputGroupPage,
});

function InputGroupPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [addon, setAddon] = useState<(typeof addonOptions)[number]>("icon");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const addonExample = addonExamples[addon];
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const invalidProp = state === "invalid" ? " aria-invalid" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<InputGroupExamples />}
            name="Input Group"
            description="Joins icons, text and buttons to a field."
        >
            <ComponentPlayground
                code={`<InputGroup${sizeProp} className="w-72 max-w-full"><InputGroupInput${invalidProp}${disabledProp} placeholder="${addonExample.placeholder}" />${addonExample.code}</InputGroup>`}
                controls={
                    <>
                        <PlaygroundControl
                            label="Size"
                            options={sizeOptions}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Addon"
                            options={addonOptions}
                            value={addon}
                            onChange={setAddon}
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
                <InputGroup size={size} className="w-72 max-w-full">
                    <InputGroupInput
                        aria-label="Demo field"
                        aria-invalid={state === "invalid" || undefined}
                        disabled={state === "disabled"}
                        placeholder={addonExample.placeholder}
                    />
                    {addonExample.preview}
                </InputGroup>
            </ComponentPlayground>
        </ComponentPage>
    );
}
