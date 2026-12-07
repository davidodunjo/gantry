import { defineCatalogEntry } from "@registry/catalog/schema";
import { emptySizeNames } from "@registry/styles/empty";
import { z } from "zod";

export const emptyCatalogEntry = defineCatalogEntry({
    name: "empty",
    title: "Empty",
    description: "Fills a space that has nothing in it yet and says what to do next.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Empty",
            slot: "empty",
            element: "div",
            children: ["EmptyHeader", "EmptyContent"],
        },
        {
            name: "EmptyHeader",
            slot: "empty-header",
            element: "div",
            children: ["EmptyMedia", "EmptyTitle", "EmptyDescription"],
        },
        { name: "EmptyMedia", slot: "empty-icon", element: "div" },
        { name: "EmptyTitle", slot: "empty-title", element: "div", children: [] },
        { name: "EmptyDescription", slot: "empty-description", element: "p", children: [] },
        { name: "EmptyContent", slot: "empty-content", element: "div" },
    ],
    props: z.object({
        size: z
            .enum(emptySizeNames)
            .default("default")
            .describe("Title 16, 18 and 20px; larger sizes space out."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "A list, table or search with no items yet or no matches.",
            "A first-run screen that points to the first action.",
        ],
        avoidWhen: [
            { when: "Content is loading", instead: "Skeleton or Spinner" },
            { when: "Something failed", instead: "Alert" },
        ],
        rules: [
            "Say what is missing and what to do; end with one primary action.",
            "EmptyMedia variant icon is a 48px tile; put one Untitled icon inside.",
            "It centres itself and is 512px at most; place it in the empty area.",
        ],
    },
    examples: [
        {
            name: "No results",
            description: "An icon, a message and two actions.",
            code: '<Empty><EmptyHeader><EmptyMedia variant="icon"><SearchLg /></EmptyMedia><EmptyTitle>No results found</EmptyTitle><EmptyDescription>Try another term.</EmptyDescription></EmptyHeader><EmptyContent><Button variant="outline">Clear search</Button></EmptyContent></Empty>',
        },
    ],
});
