import { defineCatalogEntry } from "@registry/catalog/schema";
import { ratingStarsSizeNames } from "@registry/styles/rating-stars";
import { z } from "zod";

export const ratingStarsCatalogEntry = defineCatalogEntry({
    name: "rating-stars",
    title: "Rating Stars",
    description: "Shows a rating out of five with partly filled stars.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "RatingStars", slot: "rating-stars", element: "div", children: [] }],
    props: z.object({
        rating: z.number().default(5).describe("0 to stars; decimals fill part of a star."),
        stars: z.number().default(5).describe("How many stars to draw."),
        size: z.enum(ratingStarsSizeNames).default("default").describe("16, 20 and 24px stars."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Showing an average review score next to a product, app or testimonial."],
        avoidWhen: [
            { when: "The user picks a rating", instead: "Radio Group or Toggle Group" },
            { when: "A percentage or progress", instead: "Progress" },
        ],
        rules: [
            "It is read aloud as one image, such as Rated 4.5 out of 5.",
            "Show the number or review count in text beside it.",
        ],
    },
    examples: [
        {
            name: "Average",
            description: "4.5 of 5 stars with the score.",
            code: '<div className="flex items-center gap-2"><RatingStars rating={4.5} /><span>4.5</span></div>',
        },
    ],
});
