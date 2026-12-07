import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import HoverCardDemoPreview from "@/components/hover-card-demo/HoverCardDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";

export const Route = createFileRoute("/_docs/components/hover-card")({ component: HoverCardPage });

function HoverCardPage() {
    const base = useComponentBase();

    return (
        <ComponentPage
            name="Hover Card"
            description="Previews what a link points to when the pointer rests on it or it gets keyboard focus."
        >
            <HoverCardDemoPreview base={base} />
        </ComponentPage>
    );
}
