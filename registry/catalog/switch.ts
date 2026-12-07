import { defineCatalogEntry } from "@registry/catalog/schema";
import { switchSizeNames } from "@registry/styles/switch";
import { z } from "zod";

export const switchCatalogEntry = defineCatalogEntry({
    name: "switch",
    title: "Switch",
    description: "Turns a setting on or off, taking effect as soon as it is flipped.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Switch", slot: "switch", element: "button", children: [] }],
    props: z.object({
        size: z.enum(switchSizeNames).default("default").describe("default is 36x20, md is 44x24."),
        checked: z.boolean().optional(),
        defaultChecked: z.boolean().optional(),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
        onCheckedChange: z.function().optional(),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A setting that applies the moment it changes, like a notification preference."],
        avoidWhen: [
            { when: "A choice that is saved with a form's submit button", instead: "Checkbox" },
            { when: "Exactly one of several options", instead: "Radio Group" },
        ],
        rules: [
            "Pair it with a Label; keep the label the same in both states.",
            "Never use it to run an action: that is a Button or a Toggle.",
        ],
    },
    examples: [
        {
            name: "Setting",
            description: "A switch with its label.",
            code: '<div className="flex items-center gap-3">\n    <Switch id="digest" />\n    <Label htmlFor="digest">Weekly digest</Label>\n</div>',
        },
    ],
});
