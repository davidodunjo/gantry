import { defineCatalogEntry } from "@registry/catalog/schema";
import { toggleSizeNames, toggleVariantNames } from "@registry/styles/toggle";
import { z } from "zod";

export const toggleGroupCatalogEntry = defineCatalogEntry({
    name: "toggle-group",
    title: "Toggle Group",
    description: "A row of toggles that share one value and arrow-key navigation.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "ToggleGroup",
            slot: "toggle-group",
            element: "div",
            children: ["ToggleGroupItem"],
        },
        { name: "ToggleGroupItem", slot: "toggle-group-item", element: "button" },
    ],
    props: z.object({
        variant: z.enum(toggleVariantNames).default("default"),
        size: z.enum(toggleSizeNames).default("default"),
        spacing: z
            .number()
            .default(1)
            .describe("Gap in 4px steps; 0 joins the items into one bar."),
        orientation: z.enum(["horizontal", "vertical"]).default("horizontal"),
        multiple: z.boolean().default(false).describe("Allow several items pressed at once."),
        value: z.array(z.string()).optional(),
        defaultValue: z.array(z.string()).optional(),
        disabled: z.boolean().default(false),
        onValueChange: z.function().optional(),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Formatting buttons (Bold, Italic) where several may be on.",
            "A view switcher where one is on, for a few icon options.",
        ],
        avoidWhen: [
            { when: "Switching panels of content", instead: "Tabs" },
            { when: "A choice inside a form with labels", instead: "Radio Group" },
        ],
        rules: [
            "Give the group an aria-label and every item a value.",
            "Icon-only items need an aria-label and a Tooltip with their name.",
        ],
    },
    examples: [
        {
            name: "Formatting",
            description: "Joined outline toggles, several at once.",
            code: '<ToggleGroup multiple variant="outline" spacing={0} aria-label="Text formatting">\n    <ToggleGroupItem value="bold" aria-label="Bold"><Bold01 /></ToggleGroupItem>\n    <ToggleGroupItem value="italic" aria-label="Italic"><Italic01 /></ToggleGroupItem>\n</ToggleGroup>',
        },
    ],
});
