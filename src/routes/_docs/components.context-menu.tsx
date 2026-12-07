import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import ContextMenuDemoPreview from "@/components/context-menu-demo/ContextMenuDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/context-menu")({
    validateSearch: validateBaseSearch,
    component: ContextMenuPage,
});

function ContextMenuPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Context Menu"
            description="Lists actions for an area at the pointer, opened by right-click, long press or Shift+F10."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <ContextMenuDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
