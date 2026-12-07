import { createFileRoute } from "@tanstack/react-router";
import ComboboxDemoPreview from "@/components/combobox-demo/ComboboxDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import SelectDemoControls from "@/components/select-demo/SelectDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useSelectDemo } from "@/hooks/useSelectDemo";

export const Route = createFileRoute("/_docs/components/combobox")({
    validateSearch: validateBaseSearch,
    component: ComboboxPage,
});

function ComboboxPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useSelectDemo();

    return (
        <ComponentPage
            name="Combobox"
            description="Picks a value from a list that narrows as you type."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<SelectDemoControls demo={demo} />}
            >
                <ComboboxDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
