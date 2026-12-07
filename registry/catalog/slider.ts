import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const sliderCatalogEntry = defineCatalogEntry({
    name: "slider",
    title: "Slider",
    description: "Picks a number or a range along a scale.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Slider", slot: "slider", element: "div", children: [] }],
    props: z.object({
        defaultValue: z
            .array(z.number())
            .optional()
            .describe("One number is one thumb; two numbers are a range."),
        value: z.array(z.number()).optional(),
        min: z.number().default(0),
        max: z.number().default(100),
        step: z.number().default(1),
        disabled: z.boolean().default(false),
        thumbLabels: z.array(z.string()).optional().describe("A name for each thumb of a range."),
        "aria-label": z.string().optional().describe("Names a single-thumb slider."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A number or range on a scale where the exact value matters less than the feel."],
        avoidWhen: [
            { when: "The person must type an exact number", instead: "Input (type number)" },
            { when: "A few named choices", instead: "Radio Group or Tabs" },
        ],
        rules: [
            "Always name the slider with aria-label or a Label; name each range thumb.",
            "Show the value next to the slider when people need to read it.",
        ],
    },
    examples: [
        {
            name: "Volume",
            description: "A single slider.",
            code: '<Slider defaultValue={[40]} aria-label="Volume" />',
        },
    ],
});
