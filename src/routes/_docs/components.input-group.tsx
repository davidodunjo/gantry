import { type InputSize, inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import InputGroupDemoPreview, {
    type InputGroupDemoAddon,
    inputGroupDemoAddons,
} from "@/components/input-group-demo/InputGroupDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/input-group")({
    validateSearch: validateBaseSearch,
    component: InputGroupPage,
});

function InputGroupPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<InputSize>("default");
    const [addon, setAddon] = useState<InputGroupDemoAddon>("icon");

    return (
        <ComponentPage
            name="Input Group"
            description="Puts icons, text and buttons inside or beside an input, in one field."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${addon}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={inputSizeNames}>
                        <PlaygroundControl
                            label="Addon"
                            options={inputGroupDemoAddons}
                            value={addon}
                            onChange={setAddon}
                        />
                    </FieldDemoControls>
                }
            >
                <InputGroupDemoPreview demo={demo} addon={addon} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
