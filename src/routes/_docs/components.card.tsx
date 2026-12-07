import { cardSizeNames } from "@registry/styles/card";
import { createFileRoute } from "@tanstack/react-router";
import CardDemoPreview, {
    cardDemoFooters,
    cardDemoHeaders,
} from "@/components/card-demo/CardDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/card")({ component: CardPage });

function CardPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: cardSizeNames, initial: "default" },
        header: { options: cardDemoHeaders, initial: "description", restage: false },
        footer: { options: cardDemoFooters, initial: "actions", restage: false },
    });

    return (
        <ComponentPage
            name="Card"
            description="Groups related content and actions on one surface."
            playground={playground}
        >
            <CardDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
