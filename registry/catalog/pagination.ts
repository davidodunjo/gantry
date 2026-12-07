import { defineCatalogEntry } from "@registry/catalog/schema";
import { paginationLayoutNames } from "@registry/styles/pagination";
import { z } from "zod";

export const paginationCatalogEntry = defineCatalogEntry({
    name: "pagination",
    title: "Pagination",
    description: "Moves between pages of results.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Pagination", slot: "pagination", element: "nav" }],
    props: z.object({
        pageCount: z.number().describe("How many pages there are."),
        page: z.number().optional().describe("The current page, from 1. Pass it to control."),
        defaultPage: z.number().default(1),
        onPageChange: z.function().optional(),
        siblings: z
            .number()
            .default(1)
            .describe("Pages shown each side of the current one (Base UI version)."),
        layout: z
            .enum(paginationLayoutNames)
            .default("default")
            .describe("default shows page numbers; compact shows Page 2 of 10."),
        rounded: z.boolean().default(false).describe("Round page buttons."),
        bordered: z.boolean().default(true).describe("A rule above."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Tables or lists split into numbered pages."],
        avoidWhen: [
            { when: "Endless feeds", instead: "a Load more Button" },
            { when: "Switching views", instead: "Tabs" },
        ],
        rules: [
            "Pagination renders Previous, the pages and Next itself.",
            "Below 768px it shows Page X of Y instead of numbers.",
            "The UI SDK version uses UI SDK pagination state; the Base UI version keeps the page itself.",
        ],
    },
    examples: [
        {
            name: "Ten pages",
            description: "Starts on page 4.",
            code: "<Pagination pageCount={10} defaultPage={4} />",
        },
    ],
});
