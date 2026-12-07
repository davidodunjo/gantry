import { defineCatalogEntry } from "@registry/catalog/schema";
import {
    backgroundPatternNames,
    backgroundPatternSizeNames,
} from "@registry/styles/background-pattern-parts";
import { z } from "zod";

export const backgroundPatternCatalogEntry = defineCatalogEntry({
    name: "background-pattern",
    title: "Background Pattern",
    description: "A faded circle, square or grid drawn behind a section.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "BackgroundPattern", slot: "background-pattern", element: "span", children: [] },
    ],
    props: z.object({
        pattern: z.enum(backgroundPatternNames).describe("circle, square, grid or grid-check."),
        size: z
            .enum(backgroundPatternSizeNames)
            .default("lg")
            .describe("sm 336px, md 480px, lg 768px; grid-check has sm and md."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A quiet decorative backdrop behind a hero, empty state or sign-in card."],
        avoidWhen: [{ when: "Anything the user must read or click", instead: "Plain background" }],
        rules: [
            "Position it absolutely, centred, inside a wrapper with overflow-hidden; it fades out toward its edges.",
            "It is decoration: aria-hidden, no pointer events.",
        ],
    },
    examples: [
        {
            name: "Behind content",
            description: "Centred behind an empty state.",
            code: '<div className="relative overflow-hidden"><BackgroundPattern pattern="grid" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" /></div>',
        },
    ],
});
