import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const aspectRatioCatalogEntry = defineCatalogEntry({
    name: "aspect-ratio",
    title: "Aspect Ratio",
    description: "Keeps its content at a fixed width-to-height ratio at any width.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "AspectRatio", slot: "aspect-ratio", element: "div" }],
    props: z.object({
        ratio: z.number().default(1).describe("Width over height: 16 / 9, 4 / 3, 1."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "An image, video or embed that must not shift the layout as it loads.",
            "A card or tile grid where every media slot is the same shape.",
        ],
        avoidWhen: [
            { when: "Text or a form, whose height follows its content", instead: "A plain div" },
        ],
        rules: [
            "It is as wide as its parent; set the width on the parent.",
            "Put the image inside with className 'size-full object-cover'.",
        ],
    },
    examples: [
        {
            name: "Video",
            description: "A 16:9 image.",
            code: '<AspectRatio ratio={16 / 9}><img src="/cover.jpg" alt="" className="size-full rounded-xl object-cover" /></AspectRatio>',
        },
    ],
});
