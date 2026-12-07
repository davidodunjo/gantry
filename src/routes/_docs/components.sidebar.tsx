import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SidebarDemoPreview, {
    sidebarDemoStates,
} from "@/components/sidebar-demo/SidebarDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/sidebar")({ component: SidebarPage });

function SidebarPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        state: { options: sidebarDemoStates, initial: "expanded" },
    });

    return (
        <ComponentPage
            name="Sidebar"
            description="App navigation down the side: grouped rows, a collapsible section and a footer, shrinking to icons."
            playground={playground}
        >
            <SidebarDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
