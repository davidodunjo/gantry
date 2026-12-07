import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const directionCatalogEntry = defineCatalogEntry({
    name: "direction",
    title: "Direction",
    description:
        "Tells components whether text runs left to right or right to left, so arrows and keys follow.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "DirectionProvider", slot: "direction-provider", element: "none" }],
    props: z.object({
        direction: z.enum(["ltr", "rtl"]).default("ltr"),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "An app that ships in Arabic, Hebrew or another right-to-left language.",
            "A section whose content runs the other way from the page around it.",
        ],
        avoidWhen: [{ when: "Only text alignment differs", instead: "The dir attribute alone" }],
        rules: [
            "Wrap the app once, high up, and also set dir on the same element.",
            "Gantry uses logical properties (ps, pe, ms, me, start, end), so spacing mirrors by itself.",
            "Mirror directional icons (arrows, chevrons) with rtl:rotate-180.",
            "It reads Base UI's provider, which UI SDK popups and Base UI parts both follow.",
        ],
    },
    examples: [
        {
            name: "Right to left",
            description: "The whole app.",
            code: '<DirectionProvider direction="rtl"><div dir="rtl"><App /></div></DirectionProvider>',
        },
    ],
});
