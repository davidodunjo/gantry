import { type SwitchSize, switchSizeNames } from "@registry/styles/switch";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import SwitchDemoPreview, {
    type SwitchDemoValue,
    switchDemoValues,
} from "@/components/switch-demo/SwitchDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/switch")({
    validateSearch: validateBaseSearch,
    component: SwitchPage,
});

function SwitchPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<SwitchSize>("default");
    const [value, setValue] = useState<SwitchDemoValue>("off");

    return (
        <ComponentPage
            name="Switch"
            description="Turns a setting on or off, taking effect as soon as it is flipped."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${value}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={switchSizeNames}>
                        <PlaygroundControl
                            label="Value"
                            options={switchDemoValues}
                            value={value}
                            onChange={setValue}
                        />
                    </FieldDemoControls>
                }
            >
                <SwitchDemoPreview demo={demo} value={value} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
