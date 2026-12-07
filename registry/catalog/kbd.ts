import { defineCatalogEntry } from "@registry/catalog/schema";
import { kbdVariantNames } from "@registry/styles/kbd";
import { z } from "zod";

export const kbdCatalogEntry = defineCatalogEntry({
    name: "kbd",
    title: "Kbd",
    description: "Shows a key or a shortcut as a small key cap.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Kbd", slot: "kbd", element: "kbd", children: [] },
        { name: "KbdGroup", slot: "kbd-group", element: "span", children: ["Kbd"] },
    ],
    props: z.object({
        variant: z
            .enum(kbdVariantNames)
            .default("default")
            .describe("inverse is for dark surfaces such as a tooltip."),
        children: z.string().describe("One key: ⌘, Shift, K."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Showing a shortcut beside a menu item, button or command row.",
            "A tooltip for an icon button: the name, then its shortcut as Kbd keys in one row.",
        ],
        avoidWhen: [
            { when: "Showing code or a path", instead: "A code element" },
            { when: "A shortcut inside a menu item", instead: "DropdownMenuShortcut" },
        ],
        rules: [
            "One key per Kbd; wrap keys pressed together in KbdGroup.",
            'In a tooltip use variant="inverse" and a TooltipContent with className "flex-row items-center gap-2".',
            "Write ⌘ on Mac and Ctrl elsewhere; do not show both.",
        ],
    },
    examples: [
        {
            name: "Shortcut",
            description: "Two keys together.",
            code: "<KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>",
        },
        {
            name: "Tooltip",
            description: "A name with its keys.",
            code: '<TooltipContent className="flex-row items-center gap-2">Save<KbdGroup><Kbd variant="inverse">⌘</Kbd><Kbd variant="inverse">S</Kbd></KbdGroup></TooltipContent>',
        },
    ],
});
