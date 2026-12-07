import { defineCatalogEntry } from "@registry/catalog/schema";
import { toggleSizeNames, toggleVariantNames } from "@registry/styles/toggle";
import { z } from "zod";

export const toggleCatalogEntry = defineCatalogEntry({
    name: "toggle",
    title: "Toggle",
    description: "A button that stays pressed until it is pressed again.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Toggle", slot: "toggle", element: "button" }],
    props: z.object({
        variant: z.enum(toggleVariantNames).default("default"),
        size: z.enum(toggleSizeNames).default("default").describe("32, 36, 40 and 44px high."),
        pressed: z.boolean().optional(),
        defaultPressed: z.boolean().optional(),
        disabled: z.boolean().default(false),
        onPressedChange: z.function().optional(),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A button with an on state, like Bold or Star."],
        avoidWhen: [
            { when: "A setting with a label that applies at once", instead: "Switch" },
            { when: "Several related toggles", instead: "Toggle Group" },
        ],
        rules: [
            "Keep the label the same when pressed; the pressed state is announced for you.",
            "An icon-only toggle needs an aria-label and a Tooltip with its name.",
        ],
    },
    examples: [
        {
            name: "Star",
            description: "An icon toggle with a tooltip.",
            code: '<Tooltip>\n    <TooltipTrigger render={<Toggle aria-label="Star" />}>\n        <Star01 />\n    </TooltipTrigger>\n    <TooltipContent>Star</TooltipContent>\n</Tooltip>',
        },
    ],
});
