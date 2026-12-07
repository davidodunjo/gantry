import { defineCatalogEntry } from "@registry/catalog/schema";
import { spinnerSizeNames } from "@registry/styles/spinner";
import { z } from "zod";

export const spinnerCatalogEntry = defineCatalogEntry({
    name: "spinner",
    title: "Spinner",
    description: "Shows that something is loading.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Spinner", slot: "spinner", element: "svg", children: [] }],
    props: z.object({
        size: z
            .enum(spinnerSizeNames)
            .default("default")
            .describe("16px for a button or a line of text, then 32, 48, 56 and 64px."),
        "aria-label": z.string().default("Loading").describe("Name what is loading."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "A wait of unknown length that has no shape to hold: a pending button, a page load.",
        ],
        avoidWhen: [
            { when: "A task with a known amount of progress", instead: "Progress" },
            { when: "Content that will fill a known layout", instead: "Skeleton" },
            { when: "A pending button", instead: "Button with loading" },
        ],
        rules: [
            "It turns in the text colour; set a colour class to change it, or text-current on a coloured button.",
            "It has role status and the label Loading; change aria-label to name the task.",
        ],
    },
    examples: [
        {
            name: "Inline",
            description: "Beside a line of text.",
            code: '<p className="flex items-center gap-2"><Spinner size="xs" />Saving</p>',
        },
    ],
});
