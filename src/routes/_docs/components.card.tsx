import { createFileRoute } from "@tanstack/react-router";
import CardDemoControls from "@/components/card-demo/CardDemoControls";
import CardDemoPreview from "@/components/card-demo/CardDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import { validateBaseSearch } from "@/configs/componentBases";
import { useCardDemo } from "@/hooks/useCardDemo";

export const Route = createFileRoute("/_docs/components/card")({
    validateSearch: validateBaseSearch,
    component: CardPage,
});

function CardPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useCardDemo();

    return (
        <ComponentPage name="Card" description="Groups related content and actions on one surface.">
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<CardDemoControls demo={demo} />}
            >
                <CardDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
