import { paymentInputSizeNames } from "@registry/styles/payment-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import PaymentInputDemoPreview from "@/components/payment-input-demo/PaymentInputDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/payment-input")({
    component: PaymentInputPage,
});

function PaymentInputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: paymentInputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Payment Input"
            description="Takes a card number, grouped in fours, and shows the card's brand as it is recognised."
            playground={playground}
        >
            <PaymentInputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
