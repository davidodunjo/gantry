import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const commandCatalogEntry = defineCatalogEntry({
    name: "command",
    title: "Command",
    description:
        "A search palette over a list of actions; type to filter, arrow keys to move, Enter to run.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Command",
            slot: "command",
            element: "div",
            children: ["CommandInput", "CommandList"],
        },
        { name: "CommandDialog", slot: "dialog-content", element: "div", children: ["Command"] },
        { name: "CommandInput", slot: "command-input", element: "input" },
        {
            name: "CommandList",
            slot: "command-list",
            element: "div",
            children: ["CommandEmpty", "CommandGroup", "CommandItem", "CommandSeparator"],
        },
        { name: "CommandEmpty", slot: "command-empty", element: "div" },
        { name: "CommandGroup", slot: "command-group", element: "div", children: ["CommandItem"] },
        { name: "CommandItem", slot: "command-item", element: "div" },
        { name: "CommandSeparator", slot: "command-separator", element: "div" },
        { name: "CommandShortcut", slot: "command-shortcut", element: "span" },
        { name: "CommandTabs", slot: "command-tabs", element: "div", children: ["CommandTab"] },
        { name: "CommandTab", slot: "command-tab", element: "button" },
        { name: "CommandHint", slot: "command-hint", element: "span" },
        {
            name: "CommandFooter",
            slot: "command-footer",
            element: "div",
            children: ["CommandKeyHint"],
        },
        { name: "CommandKeyHint", slot: "command-key-hint", element: "span" },
    ],
    props: z.object({
        value: z
            .string()
            .optional()
            .describe("On CommandItem: what the search matches and onSelect receives."),
        keywords: z.array(z.string()).optional().describe("On CommandItem: more words to match."),
        heading: z.string().optional().describe("On CommandGroup: the group's label."),
        tabs: z
            .string()
            .optional()
            .describe("On CommandTabs: the selected tab; ← and → switch it from the search field."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-xl",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-md", "shadow-lg", "shadow-xl"],
            default: "shadow-xl",
        },
    ],
    guidance: {
        useWhen: [
            "A command palette (⌘K) over many actions and pages.",
            "Picking from a long list of actions by typing.",
        ],
        avoidWhen: [
            { when: "Choosing a form value", instead: "Combobox" },
            { when: "A handful of actions on a button", instead: "Dropdown Menu" },
        ],
        rules: [
            "Always include CommandEmpty.",
            "Give CommandItem a value when its content isn't plain text.",
            "In CommandDialog, close the dialog in onSelect.",
            "Tabs only switch which results you render; filter by the selected value yourself.",
            "Put a short CommandHint after a name, and key hints in CommandFooter when the palette has tabs.",
        ],
    },
    examples: [
        {
            name: "Palette",
            description: "Grouped commands with shortcuts.",
            code: '<Command>\n    <CommandInput placeholder="Type a command or search…" />\n    <CommandList>\n        <CommandEmpty>No results found.</CommandEmpty>\n        <CommandGroup heading="Settings">\n            <CommandItem value="Profile">\n                Profile\n                <CommandShortcut>⌘P</CommandShortcut>\n            </CommandItem>\n        </CommandGroup>\n    </CommandList>\n</Command>',
        },
    ],
});
