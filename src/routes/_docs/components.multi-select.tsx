import { type SelectSize, selectSizeNames } from "@registry/styles/select";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import MultiSelectDemoPreview from "@/components/multi-select-demo/MultiSelectDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/multi-select")({
    validateSearch: validateBaseSearch,
    component: MultiSelectPage,
});

function MultiSelectPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<SelectSize>("default");

    return (
        <ComponentPage
            name="Multi Select"
            description="Picks several options from a searchable list and shows how many are chosen."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={selectSizeNames} />}
            >
                <MultiSelectDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
