import { PaymentInput as BasePaymentInput } from "@registry/bases/base/ui/payment-input";
import { PaymentInput as UiSdkPaymentInput } from "@registry/bases/ui-sdk/ui/payment-input";
import type { InputSize } from "@registry/styles/input";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type PaymentInputDemoPreviewProps = { demo: FieldDemo<InputSize>; base: ComponentBase };

function PaymentInputDemoPreview({ demo, base }: PaymentInputDemoPreviewProps) {
    const PaymentInput = base === "base" ? BasePaymentInput : UiSdkPaymentInput;

    return (
        <PaymentInput
            aria-label="Card number"
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-80 max-w-full"
        />
    );
}

export default PaymentInputDemoPreview;
