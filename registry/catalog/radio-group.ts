import { defineCatalogEntry } from "@registry/catalog/schema";
import { checkboxSizeNames } from "@registry/styles/checkbox";
import { z } from "zod";

export const radioGroupCatalogEntry = defineCatalogEntry({
    name: "radio-group",
    title: "Radio Group",
    description: "Picks one option from a short list.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "RadioGroup", slot: "radio-group", element: "div", children: ["RadioGroupItem"] },
        { name: "RadioGroupItem", slot: "radio-group-item", element: "button" },
    ],
    props: z.object({
        value: z.string().optional(),
        defaultValue: z.string().optional(),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
        size: z
            .enum(checkboxSizeNames)
            .default("default")
            .describe("A prop of RadioGroupItem, not the group: 16px by default, 20px at md."),
        onValueChange: z.function().optional(),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Two to five options where everyone should see all of them at once."],
        avoidWhen: [
            { when: "More than five options", instead: "Select" },
            { when: "Independent on or off choices", instead: "Checkbox" },
            { when: "Options that need search", instead: "Combobox" },
        ],
        rules: [
            "Name the group with an aria-label or a FieldLegend, and give each item a Label.",
            "Arrow keys move the selection; the group has one tab stop.",
            "Preselect the safest option; a radio cannot be unselected.",
        ],
    },
    examples: [
        {
            name: "Plan",
            description: "Two options.",
            code: '<RadioGroup aria-label="Plan" defaultValue="pro">\n    <div className="flex items-center gap-2">\n        <RadioGroupItem id="free" value="free" />\n        <Label htmlFor="free">Free</Label>\n    </div>\n    <div className="flex items-center gap-2">\n        <RadioGroupItem id="pro" value="pro" />\n        <Label htmlFor="pro">Pro</Label>\n    </div>\n</RadioGroup>',
        },
    ],
});
