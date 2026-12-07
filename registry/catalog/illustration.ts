import { defineCatalogEntry } from "@registry/catalog/schema";
import { illustrationNames, illustrationSizeNames } from "@registry/styles/illustration-parts";
import { z } from "zod";

export const illustrationCatalogEntry = defineCatalogEntry({
    name: "illustration",
    title: "Illustration",
    description: "Spot illustrations for empty and error states, with an icon in the middle.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Illustration", slot: "illustration", element: "div", children: [] }],
    props: z.object({
        type: z.enum(illustrationNames).describe("box, cloud, documents or credit-card."),
        size: z
            .enum(illustrationSizeNames)
            .default("lg")
            .describe("sm 152px wide, md 172px, lg 220px."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["The top of an empty, upload or error state."],
        avoidWhen: [{ when: "A full empty state with title and actions", instead: "Empty" }],
        rules: [
            "Pass an Untitled icon as children to change the icon in the middle.",
            "Shades follow the theme (neutral 50 to 300, reversed in dark).",
        ],
    },
    examples: [
        {
            name: "Cloud",
            description: "A search state.",
            code: '<Illustration type="cloud" size="md" />',
        },
    ],
});
