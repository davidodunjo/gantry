import { defineCatalogEntry } from "@registry/catalog/schema";
import { sidebarCollapsibleNames, sidebarSideNames } from "@registry/styles/sidebar";
import { z } from "zod";

export const sidebarCatalogEntry = defineCatalogEntry({
    name: "sidebar",
    title: "Sidebar",
    description: "App navigation down the side, collapsible to icons.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "SidebarProvider",
            slot: "sidebar-wrapper",
            element: "div",
            children: ["Sidebar", "SidebarInset"],
        },
        {
            name: "Sidebar",
            slot: "sidebar",
            element: "aside",
            children: ["SidebarHeader", "SidebarContent", "SidebarFooter"],
        },
        { name: "SidebarTrigger", slot: "sidebar-trigger", element: "button" },
        { name: "SidebarInset", slot: "sidebar-inset", element: "main" },
        { name: "SidebarHeader", slot: "sidebar-header", element: "div" },
        {
            name: "SidebarContent",
            slot: "sidebar-content",
            element: "div",
            children: ["SidebarGroup"],
        },
        { name: "SidebarFooter", slot: "sidebar-footer", element: "div" },
        { name: "SidebarSeparator", slot: "sidebar-separator", element: "hr" },
        {
            name: "SidebarGroup",
            slot: "sidebar-group",
            element: "div",
            children: ["SidebarGroupLabel", "SidebarGroupContent"],
        },
        { name: "SidebarGroupLabel", slot: "sidebar-group-label", element: "div" },
        {
            name: "SidebarGroupContent",
            slot: "sidebar-group-content",
            element: "div",
            children: ["SidebarMenu"],
        },
        { name: "SidebarMenu", slot: "sidebar-menu", element: "ul", children: ["SidebarMenuItem"] },
        {
            name: "SidebarMenuItem",
            slot: "sidebar-menu-item",
            element: "li",
            children: ["SidebarMenuButton", "SidebarMenuSub"],
        },
        {
            name: "SidebarMenuButton",
            slot: "sidebar-menu-button",
            element: "button",
            children: ["SidebarMenuBadge"],
        },
        { name: "SidebarMenuBadge", slot: "sidebar-menu-badge", element: "span" },
        {
            name: "SidebarMenuSub",
            slot: "sidebar-menu-sub",
            element: "ul",
            children: ["SidebarMenuSubItem"],
        },
        {
            name: "SidebarMenuSubItem",
            slot: "sidebar-menu-sub-item",
            element: "li",
            children: ["SidebarMenuSubButton"],
        },
        { name: "SidebarMenuSubButton", slot: "sidebar-menu-sub-button", element: "a" },
    ],
    props: z.object({
        open: z
            .boolean()
            .optional()
            .describe("On SidebarProvider: expanded or collapsed. Pass it to control."),
        defaultOpen: z.boolean().default(true),
        onOpenChange: z.function().optional(),
        side: z.enum(sidebarSideNames).default("left").describe("On Sidebar."),
        collapsible: z
            .enum(sidebarCollapsibleNames)
            .default("icon")
            .describe("On Sidebar: icon shrinks to a 56px rail."),
        isActive: z
            .boolean()
            .default(false)
            .describe("On SidebarMenuButton and SidebarMenuSubButton: the current page."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Apps with many sections, some nested."],
        avoidWhen: [
            { when: "A few top-level links", instead: "Navbar" },
            { when: "A temporary menu on phones", instead: "Sheet" },
        ],
        rules: [
            "Wrap everything in SidebarProvider and give it a height.",
            "When collapsed, each row is icon-only: give it an aria-label and a Tooltip.",
            "The sidebar sits in the page flow, not fixed to the viewport.",
        ],
    },
    examples: [
        {
            name: "One row",
            description: "A sidebar with the current page.",
            code: '<SidebarProvider className="h-96">\n    <Sidebar>\n        <SidebarContent>\n            <SidebarMenu>\n                <SidebarMenuItem>\n                    <SidebarMenuButton isActive>\n                        <Home01 />\n                        <span>Home</span>\n                    </SidebarMenuButton>\n                </SidebarMenuItem>\n            </SidebarMenu>\n        </SidebarContent>\n    </Sidebar>\n    <SidebarInset>Content</SidebarInset>\n</SidebarProvider>',
        },
    ],
});
