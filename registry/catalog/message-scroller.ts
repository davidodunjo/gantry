import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const messageScrollerCatalogEntry = defineCatalogEntry({
    name: "message-scroller",
    title: "Message Scroller",
    description:
        "A conversation viewport that follows new messages and shows a jump button once you scroll up.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "MessageScroller",
            slot: "message-scroller",
            element: "div",
            children: ["Message", "Marker", "MessageScrollerJump"],
        },
        { name: "MessageScrollerJump", slot: "message-scroller-jump", element: "button" },
    ],
    props: z.object({
        "aria-label": z.string().default("Conversation").describe("The log's accessible name."),
    }),
    configurable: [],
    guidance: {
        useWhen: ["A message list that grows, such as a chat or an agent run."],
        avoidWhen: [
            { when: "A normal scrolling region", instead: "Scroll Area" },
            { when: "Pages of results", instead: "Pagination" },
        ],
        rules: [
            "Give it a height (className such as h-96): it scrolls inside that.",
            "It follows new content only while the reader is within 24px of the bottom.",
            "It is a polite live log: new messages are announced without moving focus.",
        ],
    },
    examples: [
        {
            name: "Chat",
            description: "Messages in a fixed-height scroller.",
            code: '<MessageScroller className="h-96">{messages}</MessageScroller>',
        },
    ],
});
