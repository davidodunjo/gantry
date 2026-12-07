import * as BaseCreditCard from "@registry/bases/base/ui/credit-card";
import * as UiSdkCreditCard from "@registry/bases/ui-sdk/ui/credit-card";
import type { creditCardVariantNames } from "@registry/styles/credit-card";
import type { ComponentBase } from "@/configs/componentBases";

export const creditCardDemoSizes = ["default", "small", "large"] as const;

const creditCardDemoWidths = { default: undefined, small: 240, large: 360 };

type CreditCardDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof creditCardVariantNames)[number];
    size: (typeof creditCardDemoSizes)[number];
};

function CreditCardDemoPreview({ base, variant, size }: CreditCardDemoPreviewProps) {
    const { CreditCard } = base === "base" ? BaseCreditCard : UiSdkCreditCard;

    return (
        <div className="rounded-2xl bg-linear-to-br from-foreground/40 to-foreground/70 p-6">
            <CreditCard variant={variant} width={creditCardDemoWidths[size]} />
        </div>
    );
}

export default CreditCardDemoPreview;
