import { defineCatalogEntry } from "@registry/catalog/schema";
import { socialNames, socialSizeNames, socialThemeNames } from "@registry/styles/social-button";
import { z } from "zod";

export const socialButtonCatalogEntry = defineCatalogEntry({
    name: "social-button",
    title: "Social Button",
    description:
        "Signs in or signs up with a social network, in its own colours or in neutral ones.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "SocialButton", slot: "button", element: "button" }],
    props: z.object({
        social: z.enum(socialNames).describe("Which network's logo and brand colour."),
        theme: z
            .enum(socialThemeNames)
            .default("brand")
            .describe(
                "brand paints the network's colour, color is white with a coloured logo, gray is white with a grey logo.",
            ),
        size: z.enum(socialSizeNames).default("lg").describe("40 and 44px, like Button md and lg."),
        children: z
            .string()
            .optional()
            .describe("The label. Leave it out for a square icon button and add an aria-label."),
        disabled: z.boolean().default(false),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A sign-in or sign-up screen with one or more providers."],
        avoidWhen: [
            { when: "An ordinary action", instead: "Button" },
            { when: "Linking to a profile page", instead: "a link with an icon" },
        ],
        rules: [
            "Labels read Sign in with Google; use the same verb across providers.",
            "Use one theme for the whole list.",
            "Icon-only social buttons need an aria-label and a Tooltip.",
        ],
    },
    examples: [
        {
            name: "Google",
            description: "Sign in with Google.",
            code: '<SocialButton social="google">Sign in with Google</SocialButton>',
        },
        {
            name: "Icon row",
            description: "Square buttons for a tight space.",
            code: '<SocialButton social="apple" theme="gray" aria-label="Sign in with Apple" />',
        },
    ],
});
