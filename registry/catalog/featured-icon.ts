import { defineCatalogEntry } from "@registry/catalog/schema";
import {
    featuredIconColorNames,
    featuredIconSizeNames,
    featuredIconThemeNames,
} from "@registry/styles/featured-icon";
import { z } from "zod";

export const featuredIconCatalogEntry = defineCatalogEntry({
    name: "featured-icon",
    title: "Featured Icon",
    description: "A framed icon that gives an empty state, alert or feature a visual anchor.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "FeaturedIcon", slot: "featured-icon", element: "div", children: [] }],
    props: z.object({
        icon: z.any().describe("An icon component or element from @untitledui/icons."),
        size: z.enum(featuredIconSizeNames).default("default").describe("32, 40, 48 and 56px."),
        color: z
            .enum(featuredIconColorNames)
            .default("default")
            .describe(
                "destructive, warning and success carry meaning; default and gray are neutral.",
            ),
        theme: z
            .enum(featuredIconThemeNames)
            .default("light")
            .describe(
                "light is a tinted circle; modern is a bordered tile; outline adds two rings.",
            ),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "Heading an empty state, dialog or feature card with a decorative icon.",
            "Marking an alert or confirmation with a meaningful colour.",
        ],
        avoidWhen: [
            { when: "The icon is a control", instead: "Button with size icon" },
            { when: "A status next to text", instead: "Badge or Dot Icon" },
        ],
        rules: [
            "It is decoration: it is hidden from screen readers, so put the meaning in the text beside it.",
            "Use warning, success and destructive for meaning only.",
        ],
    },
    examples: [
        {
            name: "Success",
            description: "A green check on a dialog.",
            code: '<FeaturedIcon icon={CheckCircle} color="success" size="lg" />',
        },
    ],
});
