import { tabsSizeNames, tabsVariantNames } from "@registry/styles/tabs";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TabsDemoPreview, {
    tabsDemoContents,
    tabsDemoOrientations,
} from "@/components/tabs-demo/TabsDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/tabs")({ component: TabsPage });

function TabsPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: tabsVariantNames, initial: "default" },
        size: { options: tabsSizeNames, initial: "default" },
        orientation: { options: tabsDemoOrientations, initial: "horizontal" },
        content: { options: tabsDemoContents, initial: "text" },
    });

    return (
        <ComponentPage
            name="Tabs"
            description="Switches between related panels that share the same space."
            playground={playground}
        >
            <TabsDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
