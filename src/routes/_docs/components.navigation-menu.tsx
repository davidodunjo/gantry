import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import NavigationMenuDemoPreview, {
    navigationMenuDemoPanelRows,
} from "@/components/navigation-menu-demo/NavigationMenuDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/navigation-menu")({
    component: NavigationMenuPage,
});

function NavigationMenuPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        panelRows: { options: navigationMenuDemoPanelRows, initial: "hints" },
    });

    return (
        <ComponentPage
            name="Navigation Menu"
            description="A site's main links, grouped into panels that open from a row of triggers."
            playground={playground}
        >
            <NavigationMenuDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
