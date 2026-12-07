import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const menubarCatalogEntry = defineCatalogEntry({
    name: "menubar",
    title: "Menubar",
    description: "A row of menus for an app's commands, like a desktop app's File and Edit menus.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Menubar", slot: "menubar", element: "div", children: ["MenubarMenu"] },
        {
            name: "MenubarMenu",
            slot: "menubar-menu",
            element: "none",
            children: ["MenubarTrigger", "MenubarContent"],
        },
        { name: "MenubarTrigger", slot: "menubar-trigger", element: "button" },
        { name: "MenubarContent", slot: "menubar-content", element: "div" },
        { name: "MenubarGroup", slot: "menubar-group", element: "div" },
        { name: "MenubarLabel", slot: "menubar-label", element: "div" },
        { name: "MenubarItem", slot: "menubar-item", element: "div" },
        { name: "MenubarCheckboxItem", slot: "menubar-checkbox-item", element: "div" },
        { name: "MenubarRadioGroup", slot: "menubar-radio-group", element: "div" },
        { name: "MenubarRadioItem", slot: "menubar-radio-item", element: "div" },
        { name: "MenubarSeparator", slot: "menubar-separator", element: "div" },
        { name: "MenubarShortcut", slot: "menubar-shortcut", element: "span" },
        { name: "MenubarSub", slot: "menubar-sub", element: "none" },
        { name: "MenubarSubTrigger", slot: "menubar-sub-trigger", element: "div" },
        { name: "MenubarSubContent", slot: "menubar-sub-content", element: "div" },
    ],
    props: z.object({
        variant: z
            .enum(["default", "destructive"])
            .default("default")
            .describe("On MenubarItem: destructive colours the item red."),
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
            "An editor or tool with many commands that people expect in File, Edit and View menus.",
        ],
        avoidWhen: [
            { when: "One menu of actions on a button", instead: "Dropdown Menu" },
            { when: "Site navigation", instead: "Navigation Menu" },
            { when: "Searching many commands", instead: "Command" },
        ],
        rules: [
            "Use the platform's menu names and order: File, Edit, View, then the app's own.",
            "Show shortcuts with MenubarShortcut and make them work.",
        ],
    },
    examples: [
        {
            name: "Editor",
            description: "File and Edit menus with shortcuts.",
            code: "<Menubar>\n    <MenubarMenu>\n        <MenubarTrigger>File</MenubarTrigger>\n        <MenubarContent>\n            <MenubarItem>\n                New document\n                <MenubarShortcut>⌘N</MenubarShortcut>\n            </MenubarItem>\n        </MenubarContent>\n    </MenubarMenu>\n    <MenubarMenu>\n        <MenubarTrigger>Edit</MenubarTrigger>\n        <MenubarContent>\n            <MenubarItem>Undo</MenubarItem>\n        </MenubarContent>\n    </MenubarMenu>\n</Menubar>",
        },
    ],
});
