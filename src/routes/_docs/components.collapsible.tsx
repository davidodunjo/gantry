import { createFileRoute } from "@tanstack/react-router";
import CollapsibleDemoPreview, {
    collapsibleDemoStarts,
} from "@/components/collapsible-demo/CollapsibleDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/collapsible")({
    component: CollapsiblePage,
});

function CollapsiblePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        start: { options: collapsibleDemoStarts, initial: "closed" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Collapsible"
            description="Shows and hides one panel of content."
            playground={playground}
        >
            <CollapsibleDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
