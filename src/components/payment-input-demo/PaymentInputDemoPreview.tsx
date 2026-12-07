import * as BasePaymentInput from "@registry/bases/base/ui/payment-input";
import * as UiSdkPaymentInput from "@registry/bases/ui-sdk/ui/payment-input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type PaymentInputDemoPreviewProps = {
    base: ComponentBase;
    size: InputSize;
    state: (typeof fieldDemoStates)[number];
};

function PaymentInputDemoPreview({ base, size, state }: PaymentInputDemoPreviewProps) {
    const { PaymentInput } = base === "base" ? BasePaymentInput : UiSdkPaymentInput;

    return (
        <PaymentInput
            aria-label="Card number"
            size={size}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default PaymentInputDemoPreview;
