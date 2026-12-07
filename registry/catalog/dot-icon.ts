import { defineCatalogEntry } from "@registry/catalog/schema";
import { dotIconSizeNames } from "@registry/styles/dot-icon";
import { z } from "zod";

export const dotIconCatalogEntry = defineCatalogEntry({
    name: "dot-icon",
    title: "Dot Icon",
    description: "A small filled dot in the current text colour, for status and list markers.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "DotIcon", slot: "dot-icon", element: "svg", children: [] }],
    props: z.object({
        size: z.enum(dotIconSizeNames).default("default").describe("8 and 10px."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A status marker beside a label: online, failed, new.", "A separator dot."],
        avoidWhen: [
            { when: "A dot inside a badge", instead: "BadgeDot" },
            { when: "A count or label", instead: "Badge" },
        ],
        rules: [
            "It takes its colour from text colour: set it with a text-* class.",
            "It is decorative; put the status in text.",
        ],
    },
    examples: [
        {
            name: "Online",
            description: "A green dot before a label.",
            code: '<span className="flex items-center gap-1.5"><DotIcon className="text-green-500" />Online</span>',
        },
    ],
});
