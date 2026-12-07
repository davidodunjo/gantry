import { creditCardVariantNames } from "@registry/styles/credit-card";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import CreditCardDemoPreview, {
    creditCardDemoSizes,
} from "@/components/credit-card-demo/CreditCardDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/credit-card")({
    component: CreditCardPage,
});

function CreditCardPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: creditCardVariantNames, initial: "brand-dark" },
        size: { options: creditCardDemoSizes, initial: "default" },
    });

    return (
        <ComponentPage
            name="Credit Card"
            description="A payment card face in thirteen looks, scaled to any width."
            playground={playground}
        >
            <CreditCardDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
