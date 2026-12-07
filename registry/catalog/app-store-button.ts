import { defineCatalogEntry } from "@registry/catalog/schema";
import { appStoreNames, appStoreSizeNames } from "@registry/styles/app-store-button-parts";
import { z } from "zod";

export const appStoreButtonCatalogEntry = defineCatalogEntry({
    name: "app-store-button",
    title: "App Store Button",
    description:
        "The official download badge for the App Store, Google Play, Galaxy Store or AppGallery.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "AppStoreButton", slot: "app-store-button", element: "a", children: [] }],
    props: z.object({
        store: z.enum(appStoreNames).describe("Which store's badge to draw."),
        size: z.enum(appStoreSizeNames).default("md").describe("40 and 44px high."),
        href: z.string().describe("The store page for your app."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["Sending people to your app's store page from a marketing page or footer."],
        avoidWhen: [{ when: "Any other download", instead: "Button with an icon" }],
        rules: [
            "The artwork is the store's own: do not recolour or restyle it.",
            "Show the badge for every store you ship on, at the same size.",
        ],
    },
    examples: [
        {
            name: "Pair",
            description: "App Store and Google Play badges side by side.",
            code: '<div className="flex gap-3">\n    <AppStoreButton store="app-store" href="https://apps.apple.com/..." />\n    <AppStoreButton store="google-play" href="https://play.google.com/..." />\n</div>',
        },
    ],
});
