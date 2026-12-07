import { Input } from "@registry/bases/ui-sdk/ui/input";
import {
    detectCard,
    formatCardNumber,
    type PaymentInputProps,
    paymentInputClassName,
    paymentInputControlClassName,
    paymentInputIconClassName,
} from "@registry/styles/payment-input";
import { useState } from "react";
import { cn } from "@/lib/utils";

// A card number field: groups the digits in fours and shows the card's brand as it is recognised.
function PaymentInput({
    value,
    defaultValue = "",
    onValueChange,
    size = "default",
    placeholder = "0000 0000 0000 0000",
    className,
    ...props
}: PaymentInputProps) {
    const [ownValue, setOwnValue] = useState(defaultValue);
    const digits = value ?? ownValue;
    const card = detectCard(digits);

    return (
        <div data-slot="payment-input" className={cn(paymentInputClassName, className)}>
            <card.icon aria-hidden="true" className={paymentInputIconClassName(size)} />
            <Input
                size={size}
                inputMode="numeric"
                autoComplete="cc-number"
                maxLength={23}
                placeholder={placeholder}
                value={formatCardNumber(digits)}
                onChange={(event) => {
                    const next = event.currentTarget.value.replace(/\D/g, "").slice(0, 19);
                    if (value === undefined) setOwnValue(next);
                    onValueChange?.(next);
                }}
                className={paymentInputControlClassName(size)}
                {...props}
            />
        </div>
    );
}

export { PaymentInput };
export type { PaymentInputProps };
