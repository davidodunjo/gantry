import { defineCatalogEntry } from "@registry/catalog/schema";
import { selectSizeNames } from "@registry/styles/select";
import { z } from "zod";

export const nativeSelectCatalogEntry = defineCatalogEntry({
    name: "native-select",
    title: "Native Select",
    description: "Picks one value with the browser's own select, styled as a Gantry field.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "NativeSelect",
            slot: "native-select",
            element: "select",
            children: ["NativeSelectOption", "NativeSelectOptGroup"],
        },
        { name: "NativeSelectOption", slot: "native-select-option", element: "option" },
        {
            name: "NativeSelectOptGroup",
            slot: "native-select-optgroup",
            element: "optgroup",
            children: ["NativeSelectOption"],
        },
    ],
    props: z.object({
        size: z
            .enum(selectSizeNames)
            .default("default")
            .describe("Heights are 36, 40 and 44px, matching Select."),
        value: z.string().optional(),
        defaultValue: z.string().optional(),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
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
        useWhen: [
            "Mobile-first forms, where the platform's picker is the best experience.",
            "Plain text options with no icons, groups of rich content or search.",
        ],
        avoidWhen: [
            { when: "Options need icons, descriptions or a styled list", instead: "Select" },
            { when: "Long lists people search", instead: "Combobox" },
        ],
        rules: [
            "Give it a label or aria-label.",
            "Options are plain text; the browser draws the list.",
        ],
    },
    examples: [
        {
            name: "Team member",
            description: "A native select with options.",
            code: '<NativeSelect aria-label="Team member">\n    <NativeSelectOption value="olivia">Olivia Rhye</NativeSelectOption>\n    <NativeSelectOption value="phoenix">Phoenix Baker</NativeSelectOption>\n</NativeSelect>',
        },
    ],
});
