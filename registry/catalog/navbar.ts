import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const navbarCatalogEntry = defineCatalogEntry({
    name: "navbar",
    title: "Navbar",
    description: "The top bar of an app: brand, main links and icon actions.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Navbar", slot: "navbar", element: "header", children: ["NavbarRow"] },
        {
            name: "NavbarRow",
            slot: "navbar-row",
            element: "div",
            children: ["NavbarBrand", "NavbarNav", "NavbarActions"],
        },
        { name: "NavbarBrand", slot: "navbar-brand", element: "a" },
        { name: "NavbarNav", slot: "navbar-nav", element: "nav", children: ["NavbarItem"] },
        { name: "NavbarItem", slot: "navbar-item", element: "li", children: ["NavbarLink"] },
        { name: "NavbarLink", slot: "navbar-link", element: "a" },
        { name: "NavbarActions", slot: "navbar-actions", element: "div" },
    ],
    props: z.object({
        row: z
            .enum(["primary", "secondary"])
            .default("primary")
            .describe("On NavbarRow: the second row holds sub-navigation."),
        current: z.boolean().default(false).describe("On NavbarLink: the page you are on."),
        iconOnly: z
            .boolean()
            .default(false)
            .describe("On NavbarLink: a 32px square; add a Tooltip."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["The header of an app or site with a handful of top-level links."],
        avoidWhen: [
            { when: "Many links or nested sections", instead: "Sidebar" },
            { when: "Links grouped into panels", instead: "Navigation Menu" },
        ],
        rules: [
            "Give each NavbarNav an aria-label.",
            "Mark the current page with current.",
            "Icon-only actions get a Tooltip with their name.",
        ],
    },
    examples: [
        {
            name: "Simple bar",
            description: "A brand and one link.",
            code: '<Navbar>\n    <NavbarRow>\n        <NavbarBrand href="/">Gantry</NavbarBrand>\n        <NavbarNav aria-label="Main">\n            <NavbarItem>\n                <NavbarLink href="/" current>Home</NavbarLink>\n            </NavbarItem>\n        </NavbarNav>\n    </NavbarRow>\n</Navbar>',
        },
    ],
});
