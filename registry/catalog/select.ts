import { defineCatalogEntry } from "@registry/catalog/schema";
import { selectSizeNames } from "@registry/styles/select";
import { z } from "zod";

export const selectCatalogEntry = defineCatalogEntry({
    name: "select",
    title: "Select",
    description: "Picks one value from a list that opens below the field.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Select",
            slot: "select",
            element: "none",
            children: ["SelectTrigger", "SelectContent"],
        },
        {
            name: "SelectTrigger",
            slot: "select-trigger",
            element: "button",
            children: ["SelectValue"],
        },
        { name: "SelectValue", slot: "select-value", element: "span" },
        { name: "SelectContent", slot: "select-content", element: "div" },
        { name: "SelectGroup", slot: "select-group", element: "div" },
        { name: "SelectLabel", slot: "select-label", element: "div" },
        { name: "SelectItem", slot: "select-item", element: "div" },
        { name: "SelectSeparator", slot: "select-separator", element: "div" },
        { name: "SelectScrollUpButton", slot: "select-scroll-up-button", element: "div" },
        { name: "SelectScrollDownButton", slot: "select-scroll-down-button", element: "div" },
    ],
    props: z.object({
        size: z
            .enum(selectSizeNames)
            .default("default")
            .describe("Sets the field and the list together. Heights are 36, 40 and 44px."),
        value: z.string().optional().describe("The selected value. Pass it to control it."),
        defaultValue: z.string().optional(),
        disabled: z.boolean().default(false),
        name: z.string().optional().describe("The form field name the value submits under."),
        placeholder: z.string().optional().describe("On SelectValue: shown while empty."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-none", "shadow-xs"],
            default: "shadow-xs",
        },
    ],
    guidance: {
        useWhen: [
            "Choosing one value from about 5 to 15 known options.",
            "Space is tight and the options don't need to be seen at once.",
        ],
        avoidWhen: [
            {
                when: "More than about 15 options, or people know what to type",
                instead: "Combobox",
            },
            { when: "Two to five options that fit on screen", instead: "Radio Group" },
            { when: "A native control on mobile matters most", instead: "Native Select" },
            { when: "Running actions", instead: "Dropdown Menu" },
        ],
        rules: [
            "Always give the field a visible label or an aria-label.",
            "Use a placeholder that says what to pick, such as Select team member.",
            "Set size on Select, not on each part.",
        ],
    },
    examples: [
        {
            name: "Team member",
            description: "A labelled select with a placeholder.",
            code: '<Select>\n    <SelectTrigger aria-label="Team member">\n        <SelectValue placeholder="Select team member" />\n    </SelectTrigger>\n    <SelectContent>\n        <SelectItem value="olivia">Olivia Rhye</SelectItem>\n        <SelectItem value="phoenix">Phoenix Baker</SelectItem>\n    </SelectContent>\n</Select>',
        },
    ],
});
