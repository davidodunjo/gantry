import { defineCatalogEntry } from "@registry/catalog/schema";
import { badgeShapeNames, badgeSizeNames, badgeVariantNames } from "@registry/styles/badge";
import { z } from "zod";

export const badgeCatalogEntry = defineCatalogEntry({
    name: "badge",
    title: "Badge",
    description: "Labels an item with a short status or category.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Badge", slot: "badge", element: "span" },
        { name: "BadgeDot", slot: "badge-dot", element: "span", children: [] },
    ],
    props: z.object({
        variant: z
            .enum(badgeVariantNames)
            .default("default")
            .describe(
                "default is neutral, outline is white with a shadow, destructive, warning and success carry meaning, the rest are decorative colours for categories.",
            ),
        size: z.enum(badgeSizeNames).default("default").describe("12px, 14px and a taller 14px."),
        shape: z.enum(badgeShapeNames).default("pill"),
        children: z.string().describe("A word or two."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-full"],
            default: "rounded-full",
        },
    ],
    guidance: {
        useWhen: [
            "Marking the status of a row or card: Active, Failed, Beta.",
            "Tagging a category.",
        ],
        avoidWhen: [
            { when: "The label can be removed or selected", instead: "Tag" },
            { when: "An announcement with a link", instead: "Badge Group" },
            { when: "A count on an icon", instead: "Avatar badge or a count in the label" },
        ],
        rules: [
            "Keep it to one or two words.",
            "Use destructive, warning and success for meaning only; pick other colours for categories.",
            'Icons take data-icon="inline-start" or "inline-end"; a status dot is BadgeDot with the same variant.',
        ],
    },
    examples: [
        {
            name: "Status",
            description: "A success badge with a dot.",
            code: '<Badge variant="success"><BadgeDot variant="success" />Active</Badge>',
        },
        {
            name: "Square",
            description: "A smaller radius for dense tables.",
            code: '<Badge shape="square">Beta</Badge>',
        },
    ],
});
