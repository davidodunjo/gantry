import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import SelectDemoControls from "@/components/select-demo/SelectDemoControls";
import SelectDemoPreview from "@/components/select-demo/SelectDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useSelectDemo } from "@/hooks/useSelectDemo";

export const Route = createFileRoute("/_docs/components/select")({
    validateSearch: validateBaseSearch,
    component: SelectPage,
});

function SelectPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useSelectDemo();

    return (
        <ComponentPage
            name="Select"
            description="Picks one value from a list that opens below the field."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<SelectDemoControls demo={demo} />}
            >
                <SelectDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
