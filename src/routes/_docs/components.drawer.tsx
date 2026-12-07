import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import DrawerDemoControls from "@/components/drawer-demo/DrawerDemoControls";
import DrawerDemoPreview from "@/components/drawer-demo/DrawerDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useDrawerDemo } from "@/hooks/useDrawerDemo";

export const Route = createFileRoute("/_docs/components/drawer")({
    validateSearch: validateBaseSearch,
    component: DrawerPage,
});

function DrawerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useDrawerDemo();

    return (
        <ComponentPage
            name="Drawer"
            description="A sheet that slides in from an edge and closes with a swipe, for quick tasks on touch screens."
        >
            <ComponentPlayground stageKey={base} controls={<DrawerDemoControls demo={demo} />}>
                <DrawerDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
