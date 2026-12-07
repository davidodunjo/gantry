import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const scrollAreaCatalogEntry = defineCatalogEntry({
    name: "scroll-area",
    title: "Scroll Area",
    description: "A region that scrolls natively with the app-wide slim scrollbar.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "ScrollArea", slot: "scroll-area", element: "div", children: ["ScrollBar"] },
        { name: "ScrollBar", slot: "scroll-area-scrollbar", element: "div" },
    ],
    props: z.object({
        orientation: z
            .enum(["vertical", "horizontal", "both"])
            .default("vertical")
            .describe("Which scrollbars to draw."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A box with its own scrolling that should look like the rest of the app."],
        avoidWhen: [
            {
                when: "The page itself or a full-height panel",
                instead: "the native scrollbar, already styled globally",
            },
            { when: "A long option list", instead: "Select or Combobox" },
        ],
        rules: [
            "Give the ScrollArea a fixed height or width.",
            "The bar is the app-wide scrollbar: 6px, invisible until hover or focus inside.",
        ],
    },
    examples: [
        {
            name: "Tags list",
            description: "A fixed-height box.",
            code: '<ScrollArea className="h-64 w-64">\n    <div className="p-3">Long content</div>\n</ScrollArea>',
        },
    ],
});
