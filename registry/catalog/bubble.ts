import { defineCatalogEntry } from "@registry/catalog/schema";
import { bubbleVariantNames } from "@registry/styles/bubble";
import { z } from "zod";

export const bubbleCatalogEntry = defineCatalogEntry({
    name: "bubble",
    title: "Bubble",
    description: "The rounded surface that holds one chat message's text.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Bubble", slot: "bubble", element: "div" },
        { name: "BubbleTyping", slot: "bubble-typing", element: "span", children: [] },
    ],
    props: z.object({
        variant: z
            .enum(bubbleVariantNames)
            .default("default")
            .describe("Quiet fill, the sender's own brand fill, or a ring."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-xl", "rounded-2xl", "rounded-3xl"],
            default: "rounded-2xl",
        },
    ],
    guidance: {
        useWhen: [
            "Text a person or an agent said in a conversation.",
            "A reply that is still on its way: put BubbleTyping inside.",
        ],
        avoidWhen: [
            { when: "A notice about the page or a form", instead: "Alert" },
            { when: "A short-lived confirmation", instead: "Toast" },
        ],
        rules: [
            "Put Bubble inside Message: it squares the corner nearest the sender from the Message's role.",
            "Use variant primary only for the signed-in person's own messages.",
        ],
    },
    examples: [
        {
            name: "Reply",
            description: "A message from the assistant.",
            code: '<Message role="assistant"><MessageContent><Bubble>I found three matching invoices.</Bubble></MessageContent></Message>',
        },
    ],
});
