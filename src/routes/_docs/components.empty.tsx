import { emptySizeNames } from "@registry/styles/empty";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import EmptyDemoPreview, {
    emptyDemoActions,
    emptyDemoIcons,
} from "@/components/empty-demo/EmptyDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/empty")({ component: EmptyPage });

function EmptyPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: emptySizeNames, initial: "default" },
        icon: { options: emptyDemoIcons, initial: "icon" },
        actions: { options: emptyDemoActions, initial: "two" },
    });

    return (
        <ComponentPage
            name="Empty"
            description="Fills a space that has nothing in it yet and says what to do next."
            playground={playground}
        >
            <EmptyDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
