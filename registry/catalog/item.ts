import { defineCatalogEntry } from "@registry/catalog/schema";
import { itemSizeNames, itemVariantNames } from "@registry/styles/item";
import { z } from "zod";

export const itemCatalogEntry = defineCatalogEntry({
    name: "item",
    title: "Item",
    description: "A row with media, a title, an optional hint and actions, for lists of things.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Item",
            slot: "item",
            element: "div",
            children: ["ItemHeader", "ItemMedia", "ItemContent", "ItemActions", "ItemFooter"],
        },
        {
            name: "ItemGroup",
            slot: "item-group",
            element: "div",
            children: ["Item", "ItemSeparator"],
        },
        { name: "ItemSeparator", slot: "item-separator", element: "hr" },
        { name: "ItemMedia", slot: "item-media", element: "div" },
        {
            name: "ItemContent",
            slot: "item-content",
            element: "div",
            children: ["ItemTitle", "ItemDescription"],
        },
        { name: "ItemTitle", slot: "item-title", element: "div", children: [] },
        { name: "ItemDescription", slot: "item-description", element: "p", children: [] },
        { name: "ItemActions", slot: "item-actions", element: "div" },
        { name: "ItemHeader", slot: "item-header", element: "div" },
        { name: "ItemFooter", slot: "item-footer", element: "div" },
    ],
    props: z.object({
        variant: z
            .enum(itemVariantNames)
            .default("default")
            .describe("Bare, bordered (outline) or filled (muted)."),
        size: z.enum(itemSizeNames).default("default").describe("Tight padding, or roomier md."),
        render: z
            .custom<unknown>()
            .optional()
            .describe('An element to render as, such as <a href="/x" /> for a link row.'),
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
            "A list of things that each have an icon or picture, a name and a few actions.",
            "A settings or integrations list where every row needs one muted line of detail.",
        ],
        avoidWhen: [
            { when: "Columns of comparable data", instead: "Table" },
            { when: "Choosing from a list", instead: "Select, Menu or Command rows" },
        ],
        rules: [
            "ItemDescription is the hint: one short line; leave it out when the title says enough.",
            "ItemMedia variant icon is a 32px tile; put one Untitled icon inside.",
            "Icon-only actions in ItemActions need a Tooltip with their name.",
        ],
    },
    examples: [
        {
            name: "Integration",
            description: "An icon, a title, a hint and one action.",
            code: '<Item variant="outline"><ItemMedia variant="icon"><Mail01 /></ItemMedia><ItemContent><ItemTitle>Weekly digest</ItemTitle><ItemDescription>Every Monday at 9:00</ItemDescription></ItemContent><ItemActions><Button variant="outline" size="xs">Edit</Button></ItemActions></Item>',
        },
    ],
});
