import { defineCatalogEntry } from "@registry/catalog/schema";
import {
    badgeGroupAlignNames,
    badgeGroupSizeNames,
    badgeGroupVariantNames,
} from "@registry/styles/badge-group";
import { z } from "zod";

export const badgeGroupCatalogEntry = defineCatalogEntry({
    name: "badge-group",
    title: "Badge Group",
    description:
        "A banner pill that pairs a small badge with a line of text, to announce something new.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "BadgeGroup",
            slot: "badge-group",
            element: "div",
            children: ["BadgeGroupAddon", "BadgeGroupArrow"],
        },
        { name: "BadgeGroupAddon", slot: "badge-group-addon", element: "span" },
        { name: "BadgeGroupArrow", slot: "badge-group-arrow", element: "svg", children: [] },
    ],
    props: z.object({
        variant: z.enum(badgeGroupVariantNames).default("default"),
        size: z.enum(badgeGroupSizeNames).default("default").describe("12px or 14px text."),
        align: z
            .enum(badgeGroupAlignNames)
            .default("leading")
            .describe("leading puts the addon first, with an arrow after the text."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Announcing a release or feature above a hero heading."],
        avoidWhen: [
            { when: "A plain status label", instead: "Badge" },
            { when: "A call to action", instead: "Button" },
        ],
        rules: [
            "It is not interactive on its own: wrap it in a link or put it inside a Button render.",
            "Keep the addon to one or two words and the text to one line.",
        ],
    },
    examples: [
        {
            name: "Announcement",
            description: "A new badge with a line of text and an arrow.",
            code: "<BadgeGroup>\n    <BadgeGroupAddon>New</BadgeGroupAddon>\n    Check out the dashboard\n    <BadgeGroupArrow />\n</BadgeGroup>",
        },
    ],
});
