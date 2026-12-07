import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const separatorCatalogEntry = defineCatalogEntry({
    name: "separator",
    title: "Separator",
    description: "Divides groups of content with a horizontal or vertical line.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Separator", slot: "separator", element: "div", children: [] }],
    props: z.object({
        orientation: z.enum(["horizontal", "vertical"]).default("horizontal"),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Groups of content a reader should take as separate, like a header and its body.",
        ],
        avoidWhen: [{ when: "Spacing alone separates the groups", instead: "A gap" }],
        rules: ["A vertical separator takes the height of its row; put it in a flex row."],
    },
    examples: [
        {
            name: "Profile",
            description: "A line between a header and its text.",
            code: "<div>\n    <h3>Hollis Grant</h3>\n    <Separator />\n    <p>Designs billing.</p>\n</div>",
        },
    ],
});
