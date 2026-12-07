import { type CheckboxSize, checkboxSizeNames } from "@registry/styles/checkbox";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import CheckboxDemoPreview, {
    type CheckboxDemoValue,
    checkboxDemoValues,
} from "@/components/checkbox-demo/CheckboxDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/checkbox")({
    validateSearch: validateBaseSearch,
    component: CheckboxPage,
});

function CheckboxPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<CheckboxSize>("default");
    const [value, setValue] = useState<CheckboxDemoValue>("unchecked");

    return (
        <ComponentPage
            name="Checkbox"
            description="Turns one option on or off, or shows a mixed state for a group."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${value}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={checkboxSizeNames}>
                        <PlaygroundControl
                            label="Value"
                            options={checkboxDemoValues}
                            value={value}
                            onChange={setValue}
                        />
                    </FieldDemoControls>
                }
            >
                <CheckboxDemoPreview demo={demo} value={value} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
