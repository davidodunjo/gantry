import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const navigationMenuCatalogEntry = defineCatalogEntry({
    name: "navigation-menu",
    title: "Navigation Menu",
    description: "Main site links, grouped into panels that open from a row of triggers.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "NavigationMenu",
            slot: "navigation-menu",
            element: "nav",
            children: ["NavigationMenuList"],
        },
        {
            name: "NavigationMenuList",
            slot: "navigation-menu-list",
            element: "ul",
            children: ["NavigationMenuItem"],
        },
        {
            name: "NavigationMenuItem",
            slot: "navigation-menu-item",
            element: "li",
            children: ["NavigationMenuTrigger", "NavigationMenuContent", "NavigationMenuLink"],
        },
        { name: "NavigationMenuTrigger", slot: "navigation-menu-trigger", element: "button" },
        {
            name: "NavigationMenuContent",
            slot: "navigation-menu-content",
            element: "div",
            children: ["NavigationMenuLink"],
        },
        {
            name: "NavigationMenuLink",
            slot: "navigation-menu-link",
            element: "a",
            children: ["NavigationMenuLinkHint"],
        },
        { name: "NavigationMenuLinkHint", slot: "navigation-menu-link-hint", element: "span" },
    ],
    props: z.object({
        bar: z
            .boolean()
            .default(false)
            .describe("On NavigationMenuLink: a top-level link in the bar, not a row in a panel."),
        current: z.boolean().optional().describe("On NavigationMenuLink: the page you are on."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A site header whose links are grouped into sections."],
        avoidWhen: [
            { when: "A list of actions", instead: "Dropdown Menu" },
            { when: "Navigation down the side", instead: "Sidebar" },
            { when: "Links that need no panels", instead: "Navbar" },
        ],
        rules: [
            "Give the menu an aria-label.",
            "Panels open on hover and on click, and move with Tab or the arrow keys.",
            "The panel viewport is built in; do not add one.",
        ],
    },
    examples: [
        {
            name: "One panel",
            description: "A trigger with a two-line link.",
            code: '<NavigationMenu aria-label="Main">\n    <NavigationMenuList>\n        <NavigationMenuItem value="product">\n            <NavigationMenuTrigger>Product</NavigationMenuTrigger>\n            <NavigationMenuContent>\n                <NavigationMenuLink href="/overview">\n                    Overview\n                    <NavigationMenuLinkHint>See everything.</NavigationMenuLinkHint>\n                </NavigationMenuLink>\n            </NavigationMenuContent>\n        </NavigationMenuItem>\n    </NavigationMenuList>\n</NavigationMenu>',
        },
    ],
});
