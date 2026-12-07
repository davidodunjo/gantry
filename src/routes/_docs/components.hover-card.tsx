import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import HoverCardDemoPreview from "@/components/hover-card-demo/HoverCardDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/hover-card")({
    validateSearch: validateBaseSearch,
    component: HoverCardPage,
});

function HoverCardPage() {
    const { base = "ui-sdk" } = Route.useSearch();

    return (
        <ComponentPage
            name="Hover Card"
            description="Previews what a link points to when the pointer rests on it or it gets keyboard focus."
        >
            <ComponentPlayground stageKey={base} controls={null}>
                <HoverCardDemoPreview base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
