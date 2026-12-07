import type { InputSize } from "@registry/styles/input";
import { paymentInputSizeNames } from "@registry/styles/payment-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import PaymentInputDemoPreview from "@/components/payment-input-demo/PaymentInputDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/payment-input")({
    validateSearch: validateBaseSearch,
    component: PaymentInputPage,
});

function PaymentInputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<InputSize>("default");

    return (
        <ComponentPage
            name="Payment Input"
            description="Takes a card number, grouped in fours, and shows the card's brand as it is recognised."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={paymentInputSizeNames} />}
            >
                <PaymentInputDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
