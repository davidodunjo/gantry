import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const contextMenuCatalogEntry = defineCatalogEntry({
    name: "context-menu",
    title: "Context Menu",
    description:
        "Lists actions for an area at the pointer, opened by right-click, long press or Shift+F10.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "ContextMenu",
            slot: "context-menu",
            element: "none",
            children: ["ContextMenuTrigger", "ContextMenuContent"],
        },
        { name: "ContextMenuTrigger", slot: "context-menu-trigger", element: "div" },
        { name: "ContextMenuContent", slot: "context-menu-content", element: "div" },
        { name: "ContextMenuGroup", slot: "context-menu-group", element: "div" },
        { name: "ContextMenuLabel", slot: "context-menu-label", element: "div" },
        { name: "ContextMenuItem", slot: "context-menu-item", element: "div" },
        { name: "ContextMenuCheckboxItem", slot: "context-menu-checkbox-item", element: "div" },
        { name: "ContextMenuRadioGroup", slot: "context-menu-radio-group", element: "div" },
        { name: "ContextMenuRadioItem", slot: "context-menu-radio-item", element: "div" },
        { name: "ContextMenuSeparator", slot: "context-menu-separator", element: "div" },
        { name: "ContextMenuShortcut", slot: "context-menu-shortcut", element: "span" },
        { name: "ContextMenuSub", slot: "context-menu-sub", element: "none" },
        { name: "ContextMenuSubTrigger", slot: "context-menu-sub-trigger", element: "div" },
        { name: "ContextMenuSubContent", slot: "context-menu-sub-content", element: "div" },
    ],
    props: z.object({
        variant: z
            .enum(["default", "destructive"])
            .default("default")
            .describe("On ContextMenuItem: destructive colours the item red."),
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
            "Shortcuts for actions on an item, a canvas or a row, for people who right-click.",
        ],
        avoidWhen: [
            {
                when: "The only way to reach an action",
                instead: "Dropdown Menu on a visible button",
            },
            { when: "Choosing a form value", instead: "Select" },
        ],
        rules: [
            "Every action here must also be reachable another way; many people never right-click.",
            "Order items like the platform: clipboard first, destructive last.",
        ],
    },
    examples: [
        {
            name: "Clipboard",
            description: "Clipboard actions with shortcuts.",
            code: "<ContextMenu>\n    <ContextMenuTrigger>Right-click here</ContextMenuTrigger>\n    <ContextMenuContent>\n        <ContextMenuItem>\n            Copy\n            <ContextMenuShortcut>⌘C</ContextMenuShortcut>\n        </ContextMenuItem>\n    </ContextMenuContent>\n</ContextMenu>",
        },
    ],
});
