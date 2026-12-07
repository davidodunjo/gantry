import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DrawerDemoPreview, {
    drawerDemoDirections,
} from "@/components/drawer-demo/DrawerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/drawer")({ component: DrawerPage });

function DrawerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        swipeToClose: { options: drawerDemoDirections, initial: "down", restage: false },
    });

    return (
        <ComponentPage
            name="Drawer"
            description="A sheet that slides in from an edge and closes with a swipe, for quick tasks on touch screens."
            playground={playground}
        >
            <DrawerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
