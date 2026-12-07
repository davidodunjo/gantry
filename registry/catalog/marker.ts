import { defineCatalogEntry } from "@registry/catalog/schema";
import { markerVariantNames } from "@registry/styles/marker";
import { z } from "zod";

export const markerCatalogEntry = defineCatalogEntry({
    name: "marker",
    title: "Marker",
    description:
        "A hairline with a short label, for dates and unread points inside a conversation.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Marker", slot: "marker", element: "div", children: [] }],
    props: z.object({
        variant: z
            .enum(markerVariantNames)
            .default("default")
            .describe("Quiet label, or a filled one for where new messages begin."),
        children: z.string().describe("The label: a few words."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "A date between messages (Today) or where unread begins (New messages).",
            "A state change in an agent run (Agent stopped, Resumed).",
        ],
        avoidWhen: [
            { when: "Dividing sections of a page", instead: "Separator" },
            { when: "A message the user must act on", instead: "Alert" },
        ],
        rules: ["Keep the label to one to three words.", "Use variant new once per conversation."],
    },
    examples: [
        {
            name: "Unread",
            description: "Where unread messages begin.",
            code: '<Marker variant="new">New messages</Marker>',
        },
    ],
});
