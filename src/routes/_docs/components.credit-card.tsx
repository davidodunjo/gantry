import { creditCardVariantNames } from "@registry/styles/credit-card";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import CreditCardDemoPreview, {
    creditCardDemoWidths,
} from "@/components/credit-card-demo/CreditCardDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/credit-card")({
    validateSearch: validateBaseSearch,
    component: Page,
});

function Page() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [variant, setVariant] = useState<(typeof creditCardVariantNames)[number]>("brand-dark");
    const [width, setWidth] = useState<(typeof creditCardDemoWidths)[number]>("default");

    return (
        <ComponentPage
            name="Credit Card"
            description="A payment card face in thirteen looks, scaled to any width."
        >
            <ComponentPlayground
                stageKey={`${base}-${variant}-${width}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Variant"
                            options={creditCardVariantNames}
                            value={variant}
                            onChange={setVariant}
                        />
                        <PlaygroundControl
                            label="Size"
                            options={creditCardDemoWidths}
                            value={width}
                            onChange={setWidth}
                        />
                    </div>
                }
            >
                <CreditCardDemoPreview base={base} variant={variant} width={width} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
