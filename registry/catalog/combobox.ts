import { defineCatalogEntry } from "@registry/catalog/schema";
import { selectSizeNames } from "@registry/styles/select";
import { z } from "zod";

export const comboboxCatalogEntry = defineCatalogEntry({
    name: "combobox",
    title: "Combobox",
    description: "Picks a value from a list that narrows as you type.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Combobox",
            slot: "combobox",
            element: "none",
            children: ["ComboboxInput", "ComboboxChips", "ComboboxContent"],
        },
        { name: "ComboboxInput", slot: "combobox-input", element: "input" },
        { name: "ComboboxTrigger", slot: "combobox-trigger", element: "button" },
        { name: "ComboboxClear", slot: "combobox-clear", element: "button" },
        { name: "ComboboxValue", slot: "combobox-value", element: "none" },
        {
            name: "ComboboxContent",
            slot: "combobox-content",
            element: "div",
            children: ["ComboboxEmpty", "ComboboxList"],
        },
        { name: "ComboboxList", slot: "combobox-list", element: "div" },
        { name: "ComboboxItem", slot: "combobox-item", element: "div" },
        { name: "ComboboxGroup", slot: "combobox-group", element: "div" },
        { name: "ComboboxLabel", slot: "combobox-label", element: "div" },
        { name: "ComboboxCollection", slot: "combobox-collection", element: "none" },
        { name: "ComboboxEmpty", slot: "combobox-empty", element: "div" },
        { name: "ComboboxSeparator", slot: "combobox-separator", element: "div" },
        { name: "ComboboxChips", slot: "combobox-chips", element: "div" },
        { name: "ComboboxChip", slot: "combobox-chip", element: "div" },
        { name: "ComboboxChipsInput", slot: "combobox-chip-input", element: "input" },
    ],
    props: z.object({
        size: z
            .enum(selectSizeNames)
            .default("default")
            .describe("Sets the field and the list together. Heights are 36, 40 and 44px."),
        items: z
            .array(z.string())
            .optional()
            .describe("The options as data. Base UI filters these; UI SDK filters its items."),
        multiple: z.boolean().default(false).describe("Several values, shown as chips."),
        disabled: z.boolean().default(false),
        name: z.string().optional(),
        showTrigger: z
            .boolean()
            .default(false)
            .describe("On ComboboxInput: a chevron button that opens the list."),
        showClear: z
            .boolean()
            .default(false)
            .describe("On ComboboxInput: a button that clears it."),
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
            "Choosing from a long list, such as people, countries or labels.",
            "People know what they want and would rather type than scroll.",
        ],
        avoidWhen: [
            { when: "A short list of fewer than about 15 options", instead: "Select" },
            { when: "Any text is valid and the list only suggests", instead: "Autocomplete" },
            { when: "Commands and navigation", instead: "Command" },
        ],
        rules: [
            "Always include a ComboboxEmpty that says nothing matched.",
            "Give the input a label or aria-label.",
            "Use multiple with ComboboxChips for several values.",
        ],
    },
    examples: [
        {
            name: "Team member",
            description: "Search a list of people.",
            code: '<Combobox items={people}>\n    <ComboboxInput placeholder="Search" aria-label="Team member" />\n    <ComboboxContent>\n        <ComboboxEmpty>No people found.</ComboboxEmpty>\n        <ComboboxList>\n            {(name) => <ComboboxItem key={name} value={name}>{name}</ComboboxItem>}\n        </ComboboxList>\n    </ComboboxContent>\n</Combobox>',
        },
    ],
});
