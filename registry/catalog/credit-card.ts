import { defineCatalogEntry } from "@registry/catalog/schema";
import { creditCardVariantNames } from "@registry/styles/credit-card";
import { z } from "zod";

export const creditCardCatalogEntry = defineCatalogEntry({
    name: "credit-card",
    title: "Credit Card",
    description: "A payment card face in thirteen looks, scaled to any width.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "CreditCard", slot: "credit-card", element: "div", children: [] }],
    props: z.object({
        variant: z.enum(creditCardVariantNames).default("brand-dark").describe("The card face."),
        company: z.string().default("Untitled.").describe("The name at the top left."),
        cardNumber: z.string().default("1234 1234 1234 1234"),
        cardHolder: z.string().default("OLIVIA RHYE"),
        cardExpiration: z.string().default("06/28"),
        width: z.number().optional().describe("Width in px. The card keeps its 316 by 190 ratio."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Showing a saved or new payment method, or a card in a checkout or billing page.",
        ],
        avoidWhen: [{ when: "Asking for card details", instead: "Payment Input" }],
        rules: [
            "It is artwork with fixed colours; the transparent faces need a coloured or image backdrop behind them.",
            "Never show a real full card number: pass a masked one.",
        ],
    },
    examples: [
        {
            name: "Masked",
            description: "A saved card with its number masked.",
            code: '<CreditCard variant="gray-dark" cardNumber="•••• •••• •••• 4242" width={280} />',
        },
    ],
});
