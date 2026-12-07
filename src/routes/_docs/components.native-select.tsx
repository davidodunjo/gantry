import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import NativeSelectDemoPreview from "@/components/native-select-demo/NativeSelectDemoPreview";
import SelectDemoControls from "@/components/select-demo/SelectDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useSelectDemo } from "@/hooks/useSelectDemo";

export const Route = createFileRoute("/_docs/components/native-select")({
    validateSearch: validateBaseSearch,
    component: NativeSelectPage,
});

function NativeSelectPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useSelectDemo();

    return (
        <ComponentPage
            name="Native Select"
            description="Picks one value with the browser's own select, styled as a Gneiss field."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<SelectDemoControls demo={demo} />}
            >
                <NativeSelectDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
