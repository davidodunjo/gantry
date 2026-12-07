import { defineCatalogEntry } from "@registry/catalog/schema";
import { messageRoleNames } from "@registry/styles/message";
import { z } from "zod";

export const messageCatalogEntry = defineCatalogEntry({
    name: "message",
    title: "Message",
    description:
        "One row of a conversation: an avatar, a name and time, bubbles and quiet actions.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Message",
            slot: "message",
            element: "div",
            children: ["MessageAvatar", "MessageContent"],
        },
        { name: "MessageAvatar", slot: "message-avatar", element: "div", children: ["Avatar"] },
        {
            name: "MessageContent",
            slot: "message-content",
            element: "div",
            children: ["MessageMeta", "Bubble", "Attachment", "MessageActions"],
        },
        { name: "MessageMeta", slot: "message-meta", element: "div", children: [] },
        { name: "MessageActions", slot: "message-actions", element: "div", children: ["Button"] },
    ],
    props: z.object({
        role: z
            .enum(messageRoleNames)
            .default("assistant")
            .describe("Who sent it: assistant sits at the start, user at the end."),
    }),
    configurable: [],
    guidance: {
        useWhen: [
            "A chat or an agent conversation, inside a MessageScroller.",
            "A comment thread where each entry has a sender and a time.",
        ],
        avoidWhen: [
            { when: "A list of things with icons and actions", instead: "Item" },
            { when: "A single line of status", instead: "Marker" },
        ],
        rules: [
            "Group several bubbles from one sender in one MessageContent; show the name and time once.",
            "Actions show on hover and focus on mouse devices and always on touch; each icon button needs a Tooltip.",
            "Put the name in <span data-name> inside MessageMeta so it is the strong part.",
        ],
    },
    examples: [
        {
            name: "From me",
            description: "The signed-in person's message.",
            code: '<Message role="user"><MessageContent><MessageMeta><span data-name>You</span> 9:41</MessageMeta><Bubble variant="primary">Summarise this week.</Bubble></MessageContent></Message>',
        },
    ],
});
