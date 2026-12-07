import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import SheetDemoControls from "@/components/sheet-demo/SheetDemoControls";
import SheetDemoPreview from "@/components/sheet-demo/SheetDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useSheetDemo } from "@/hooks/useSheetDemo";

export const Route = createFileRoute("/_docs/components/sheet")({
    validateSearch: validateBaseSearch,
    component: SheetPage,
});

function SheetPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useSheetDemo();

    return (
        <ComponentPage
            name="Sheet"
            description="Slides a panel in from an edge of the screen for details or a longer task beside the page."
        >
            <ComponentPlayground stageKey={base} controls={<SheetDemoControls demo={demo} />}>
                <SheetDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
