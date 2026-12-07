import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import MenubarDemoPreview from "@/components/menubar-demo/MenubarDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/menubar")({
    validateSearch: validateBaseSearch,
    component: MenubarPage,
});

function MenubarPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Menubar"
            description="A row of menus for an app's commands, like a desktop app's File and Edit menus."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <MenubarDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
