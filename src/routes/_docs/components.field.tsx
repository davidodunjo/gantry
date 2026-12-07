import { type InputSize, inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import FieldDemoPreview from "@/components/field-demo/FieldDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/field")({
    validateSearch: validateBaseSearch,
    component: FieldPage,
});

function FieldPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<InputSize>("default");

    return (
        <ComponentPage
            name="Field"
            description="Connects a control to its label, description and error, and lays form fields out."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={inputSizeNames} />}
            >
                <FieldDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
