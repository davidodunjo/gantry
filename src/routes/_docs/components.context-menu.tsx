import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ContextMenuDemoPreview from "@/components/context-menu-demo/ContextMenuDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/context-menu")({
    component: ContextMenuPage,
});

function ContextMenuPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Context Menu"
            description="Lists actions for an area at the pointer, opened by right-click, long press or Shift+F10."
        >
            <ContextMenuDemoPreview base={base} />
        </ComponentPage>
    );
}
