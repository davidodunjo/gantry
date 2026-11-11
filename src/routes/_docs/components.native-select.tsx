import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import NativeSelectExamples from "@/components/component-examples/NativeSelectExamples";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";

const sizeOptions = ["default", "md", "lg"] as const;
const stateOptions = ["default", "invalid", "disabled"] as const;

export const Route = createFileRoute("/_docs/components/native-select")({
    component: NativeSelectPage,
});

function NativeSelectPage() {
    const [size, setSize] = useState<(typeof sizeOptions)[number]>("default");
    const [state, setState] = useState<(typeof stateOptions)[number]>("default");
    const sizeProp = size === "default" ? "" : ` size="${size}"`;
    const invalidProp = state === "invalid" ? " aria-invalid" : "";
    const disabledProp = state === "disabled" ? " disabled" : "";

    return (
        <ComponentPage
            examples={<NativeSelectExamples />}
            name="Native Select"
            description="Picks one option with the browser's own menu."
        >
            <ComponentPlayground
                code={`<NativeSelect${sizeProp}${invalidProp}${disabledProp} className="w-56 max-w-full"><NativeSelectOption>Admin</NativeSelectOption><NativeSelectOption>Member</NativeSelectOption><NativeSelectOption>Viewer</NativeSelectOption></NativeSelect>`}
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
                <NativeSelect
                    className="w-56 max-w-full"
                    size={size}
                    aria-invalid={state === "invalid" || undefined}
                    disabled={state === "disabled"}
                    aria-label="Role"
                >
                    <NativeSelectOption>Admin</NativeSelectOption>
                    <NativeSelectOption>Member</NativeSelectOption>
                    <NativeSelectOption>Viewer</NativeSelectOption>
                </NativeSelect>
            </ComponentPlayground>
        </ComponentPage>
    );
}
