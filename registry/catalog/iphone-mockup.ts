import { defineCatalogEntry } from "@registry/catalog/schema";
import { iphoneMockupThemeNames } from "@registry/styles/iphone-mockup";
import { z } from "zod";

export const iphoneMockupCatalogEntry = defineCatalogEntry({
    name: "iphone-mockup",
    title: "iPhone Mockup",
    description: "A phone frame that shows a screenshot, in a light or dark body.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "IPhoneMockup", slot: "iphone-mockup", element: "svg", children: [] }],
    props: z.object({
        image: z.string().describe("The screenshot, 750 by 1624px."),
        imageDark: z
            .string()
            .optional()
            .describe("A screenshot for dark mode; the light one shows otherwise."),
        theme: z
            .enum(iphoneMockupThemeNames)
            .default("auto")
            .describe("auto follows the page theme."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Showing a product screenshot on a landing page."],
        avoidWhen: [{ when: "Showing a live interface", instead: "The real component in a card" }],
        rules: [
            "Set a width with a class (w-52); the height follows.",
            "Give it role=img and an aria-label that says what the screen shows.",
        ],
    },
    examples: [
        {
            name: "Two screens",
            description: "A light and a dark screenshot.",
            code: '<IPhoneMockup image="/light.png" imageDark="/dark.png" className="w-60" />',
        },
    ],
});
