import { type CheckboxSize, checkboxSizeNames } from "@registry/styles/checkbox";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import RadioGroupDemoPreview from "@/components/radio-group-demo/RadioGroupDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/radio-group")({
    validateSearch: validateBaseSearch,
    component: RadioGroupPage,
});

function RadioGroupPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<CheckboxSize>("default");

    return (
        <ComponentPage name="Radio Group" description="Picks one option from a short list.">
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={checkboxSizeNames} />}
            >
                <RadioGroupDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
