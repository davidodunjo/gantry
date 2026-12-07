import { defineCatalogEntry } from "@registry/catalog/schema";
import { ratingBadgeThemeNames } from "@registry/styles/rating-badge";
import { z } from "zod";

export const ratingBadgeCatalogEntry = defineCatalogEntry({
    name: "rating-badge",
    title: "Rating Badge",
    description: "An award-style badge: laurel wreaths around stars, a title and a review count.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "RatingBadge", slot: "rating-badge", element: "div", children: [] }],
    props: z.object({
        title: z.string().default("Best Design Tool"),
        subtitle: z.string().default("2,000+ reviews"),
        rating: z.number().default(5).describe("0 to 5."),
        theme: z
            .enum(ratingBadgeThemeNames)
            .default("dark")
            .describe("dark has dark text for light surfaces; light has white text for dark ones."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Social proof on a landing page or a pricing section."],
        avoidWhen: [
            { when: "A plain score next to a product", instead: "Rating Stars" },
            { when: "A status label", instead: "Badge" },
        ],
        rules: ["Only show a title and count that are true and can be checked."],
    },
    examples: [
        {
            name: "On a dark hero",
            description: "White text over an image.",
            code: '<RatingBadge theme="light" title="Editors choice" subtitle="4,000+ reviews" />',
        },
    ],
});
