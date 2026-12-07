import { defineCatalogEntry } from "@registry/catalog/schema";
import { checkboxSizeNames } from "@registry/styles/checkbox";
import { z } from "zod";

export const checkboxCatalogEntry = defineCatalogEntry({
    name: "checkbox",
    title: "Checkbox",
    description: "Turns one option on or off, or shows a mixed state for a group.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Checkbox", slot: "checkbox", element: "button" }],
    props: z.object({
        size: z.enum(checkboxSizeNames).default("default").describe("default is 16px, md is 20px."),
        checked: z.boolean().optional(),
        defaultChecked: z.boolean().optional(),
        indeterminate: z
            .boolean()
            .default(false)
            .describe("A mixed state, for a parent of partly selected children."),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
        onCheckedChange: z.function().optional(),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-sm", "rounded", "rounded-md"],
            default: "rounded",
        },
    ],
    guidance: {
        useWhen: [
            "A choice that can be on or off, or several independent choices.",
            "Select all, with the indeterminate state when only some are selected.",
        ],
        avoidWhen: [
            { when: "Exactly one of several options", instead: "Radio Group" },
            { when: "A setting that applies the moment it is flipped", instead: "Switch" },
        ],
        rules: [
            "Pair it with a Label or put it first in a horizontal Field, never bare.",
            "Pressing the label toggles it; keep the label next to the box.",
        ],
    },
    examples: [
        {
            name: "Terms",
            description: "A checkbox with its label.",
            code: '<div className="flex items-center gap-2">\n    <Checkbox id="terms" />\n    <Label htmlFor="terms">Accept the terms</Label>\n</div>',
        },
    ],
});
