import type { InputSize } from "@registry/styles/input";
import { AmexIcon, DiscoverIcon, MastercardIcon, VisaIcon } from "@registry/styles/payment-icons";

export const paymentInputSizeNames = ["default", "md", "lg"] as const;

const cardTypes = [
    { name: "Visa", pattern: /^4\d{3,}$/, icon: VisaIcon },
    { name: "Mastercard", pattern: /^5[1-5]\d{2,}$/, icon: MastercardIcon },
    { name: "American Express", pattern: /^3[47]\d{2,}$/, icon: AmexIcon },
    { name: "Discover", pattern: /^6(?:011|5\d{2}|4[4-9]\d)\d*$/, icon: DiscoverIcon },
];

const unknownCard = { name: "Card", pattern: /.*/, icon: MastercardIcon };

export function detectCard(digits: string) {
    return cardTypes.find((card) => card.pattern.test(digits)) ?? unknownCard;
}

export function formatCardNumber(digits: string) {
    return digits.match(/\d{1,4}/g)?.join(" ") ?? "";
}

export const paymentInputClassName = "relative w-full";

const iconSizeClassNames: Record<InputSize, string> = {
    default: "start-1.5",
    md: "start-2",
    lg: "start-2.5",
};

export function paymentInputIconClassName(size: InputSize) {
    return `pointer-events-none absolute top-1/2 h-6 w-8.5 -translate-y-1/2 ${iconSizeClassNames[size]}`;
}

const controlSizeClassNames: Record<InputSize, string> = {
    default: "ps-12",
    md: "ps-12.5",
    lg: "ps-13",
};

export function paymentInputControlClassName(size: InputSize) {
    return `tabular-nums ${controlSizeClassNames[size]}`;
}

export type PaymentInputProps = {
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    size?: InputSize;
    placeholder?: string;
    disabled?: boolean;
    readOnly?: boolean;
    required?: boolean;
    name?: string;
    id?: string;
    className?: string;
    "aria-label"?: string;
    "aria-labelledby"?: string;
    "aria-invalid"?: boolean;
};
