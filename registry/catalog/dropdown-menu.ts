import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const dropdownMenuCatalogEntry = defineCatalogEntry({
    name: "dropdown-menu",
    title: "Dropdown Menu",
    description: "Lists actions or options under a button, opened by pressing it.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "DropdownMenu",
            slot: "dropdown-menu",
            element: "none",
            children: ["DropdownMenuTrigger", "DropdownMenuContent"],
        },
        { name: "DropdownMenuTrigger", slot: "dropdown-menu-trigger", element: "button" },
        { name: "DropdownMenuContent", slot: "dropdown-menu-content", element: "div" },
        { name: "DropdownMenuGroup", slot: "dropdown-menu-group", element: "div" },
        { name: "DropdownMenuLabel", slot: "dropdown-menu-label", element: "div" },
        { name: "DropdownMenuItem", slot: "dropdown-menu-item", element: "div" },
        {
            name: "DropdownMenuCheckboxItem",
            slot: "dropdown-menu-checkbox-item",
            element: "div",
        },
        { name: "DropdownMenuRadioGroup", slot: "dropdown-menu-radio-group", element: "div" },
        { name: "DropdownMenuRadioItem", slot: "dropdown-menu-radio-item", element: "div" },
        { name: "DropdownMenuSeparator", slot: "dropdown-menu-separator", element: "div" },
        { name: "DropdownMenuShortcut", slot: "dropdown-menu-shortcut", element: "span" },
        { name: "DropdownMenuSub", slot: "dropdown-menu-sub", element: "none" },
        { name: "DropdownMenuSubTrigger", slot: "dropdown-menu-sub-trigger", element: "div" },
        { name: "DropdownMenuSubContent", slot: "dropdown-menu-sub-content", element: "div" },
    ],
    props: z.object({
        open: z.boolean().optional().describe("Whether the menu is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        side: z
            .enum(["top", "right", "bottom", "left"])
            .default("bottom")
            .describe("On DropdownMenuContent: the side of the trigger it opens on."),
        align: z
            .enum(["start", "center", "end"])
            .default("start")
            .describe("On DropdownMenuContent."),
        variant: z
            .enum(["default", "destructive"])
            .default("default")
            .describe("On DropdownMenuItem: destructive colours the item red."),
        inset: z
            .boolean()
            .default(false)
            .describe("On items and labels: lines the text up with items that have an icon."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-md", "shadow-lg", "shadow-xl"],
            default: "shadow-lg",
        },
    ],
    guidance: {
        useWhen: [
            "A button opens a list of actions: edit, duplicate, delete.",
            "A few view settings toggle or pick one of several, with checkbox or radio items.",
        ],
        avoidWhen: [
            { when: "Choosing a form value", instead: "Select or Combobox" },
            { when: "Actions on right-click", instead: "Context Menu" },
            { when: "Rich content or fields", instead: "Popover" },
        ],
        rules: [
            "Items are verbs or settings, never navigation to unrelated pages.",
            "Group related items and separate groups with DropdownMenuSeparator.",
            "Icons go before the label; shortcuts go last in DropdownMenuShortcut.",
            "Keep destructive items last, after a separator.",
        ],
    },
    examples: [
        {
            name: "Actions",
            description: "Items with icons and shortcuts.",
            code: '<DropdownMenu>\n    <DropdownMenuTrigger render={<Button variant="outline" />}>Options</DropdownMenuTrigger>\n    <DropdownMenuContent>\n        <DropdownMenuItem>\n            <Settings01 />\n            Settings\n            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>\n        </DropdownMenuItem>\n    </DropdownMenuContent>\n</DropdownMenu>',
        },
    ],
});
