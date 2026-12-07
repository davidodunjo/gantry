import { defineCatalogEntry } from "@registry/catalog/schema";
import { paymentInputSizeNames } from "@registry/styles/payment-input";
import { z } from "zod";

export const paymentInputCatalogEntry = defineCatalogEntry({
    name: "payment-input",
    title: "Payment Input",
    description:
        "Takes a card number, grouped in fours, and shows the card's brand as it is recognised.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "PaymentInput", slot: "payment-input", element: "div" },
        { name: "Input", slot: "input", element: "input" },
    ],
    props: z.object({
        value: z.string().optional().describe("The digits alone, without spaces."),
        defaultValue: z.string().optional(),
        size: z.enum(paymentInputSizeNames).default("default"),
        placeholder: z.string().default("0000 0000 0000 0000"),
        disabled: z.boolean().default(false),
        required: z.boolean().default(false),
        name: z.string().optional(),
        "aria-invalid": z.boolean().optional(),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: ["A card number in a checkout or billing form."],
        avoidWhen: [
            {
                when: "A payment provider's hosted field is required",
                instead: "The provider's element",
            },
            { when: "Any other number", instead: "Number Input" },
        ],
        rules: [
            "It recognises Visa, Mastercard, American Express and Discover.",
            "Pair it with expiry and CVC fields; it does not validate the number.",
        ],
    },
    examples: [
        {
            name: "Card number",
            description: "A labelled card field.",
            code: '<PaymentInput aria-label="Card number" />',
        },
    ],
});
