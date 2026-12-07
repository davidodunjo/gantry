import { markerVariantNames } from "@registry/styles/marker";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import MarkerDemoPreview, { markerDemoLabels } from "@/components/marker-demo/MarkerDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/marker")({ component: MarkerPage });

function MarkerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: markerVariantNames, initial: "default" },
        label: { options: markerDemoLabels, initial: "Today" },
    });

    return (
        <ComponentPage
            name="Marker"
            description="A hairline with a short label, for dates and unread points inside a conversation."
            playground={playground}
        >
            <MarkerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
