import { defineCatalogEntry } from "@registry/catalog/schema";
import { numberInputOrientationNames, numberInputSizeNames } from "@registry/styles/number-input";
import { z } from "zod";

export const numberInputCatalogEntry = defineCatalogEntry({
    name: "number-input",
    title: "Number Input",
    description:
        "Enters a number, such as a quantity or a price, and steps it with buttons or the keyboard.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "NumberInput", slot: "number-input", element: "div" }],
    props: z.object({
        value: z.number().nullable().optional(),
        defaultValue: z.number().nullable().optional(),
        min: z.number().optional(),
        max: z.number().optional(),
        step: z.number().default(1),
        format: z
            .record(z.string(), z.unknown())
            .optional()
            .describe('Intl.NumberFormat options, like { style: "currency", currency: "USD" }.'),
        size: z.enum(numberInputSizeNames).default("default"),
        orientation: z
            .enum(numberInputOrientationNames)
            .default("vertical")
            .describe(
                "vertical stacks chevrons on the end edge; horizontal puts − and + either side.",
            ),
        placeholder: z.string().optional(),
        disabled: z.boolean().default(false),
        readOnly: z.boolean().default(false),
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
        useWhen: ["Quantities, prices and measurements.", "Small adjustments by a step."],
        avoidWhen: [
            { when: "Codes that are digits but not numbers, like a PIN", instead: "Input OTP" },
            { when: "A card number", instead: "Payment Input" },
            { when: "A value picked from a range by feel", instead: "Slider" },
        ],
        rules: [
            "Set min and max where they exist; typed values clamp when committed.",
            "Use format for currency and percent instead of a prefix.",
        ],
    },
    examples: [
        {
            name: "Seats",
            description: "A bounded quantity.",
            code: '<NumberInput aria-label="Seats" defaultValue={4} min={1} max={99} />',
        },
    ],
});
