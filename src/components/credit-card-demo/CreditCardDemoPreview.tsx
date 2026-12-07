import { CreditCard as BaseCreditCard } from "@registry/bases/base/ui/credit-card";
import { CreditCard as UiSdkCreditCard } from "@registry/bases/ui-sdk/ui/credit-card";
import type { creditCardVariantNames } from "@registry/styles/credit-card";
import type { ComponentBase } from "@/configs/componentBases";

export const creditCardDemoWidths = ["default", "small", "large"] as const;
const widths = { default: undefined, small: 240, large: 360 };

type CreditCardDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof creditCardVariantNames)[number];
    width: (typeof creditCardDemoWidths)[number];
};

function CreditCardDemoPreview({ base, variant, width }: CreditCardDemoPreviewProps) {
    const CreditCard = base === "base" ? BaseCreditCard : UiSdkCreditCard;
    // Faces with transparent fills need something behind them.
    return (
        <div className="rounded-2xl bg-linear-to-br from-foreground/40 to-foreground/70 p-6">
            <CreditCard variant={variant} width={widths[width]} />
        </div>
    );
}

export default CreditCardDemoPreview;
