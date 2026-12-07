import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const hoverCardCatalogEntry = defineCatalogEntry({
    name: "hover-card",
    title: "Hover Card",
    description:
        "Previews what a link points to when the pointer rests on it or it gets keyboard focus.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "HoverCard",
            slot: "hover-card",
            element: "none",
            children: ["HoverCardTrigger", "HoverCardContent"],
        },
        { name: "HoverCardTrigger", slot: "hover-card-trigger", element: "a" },
        { name: "HoverCardContent", slot: "hover-card-content", element: "div" },
    ],
    props: z.object({
        side: z
            .enum(["top", "right", "bottom", "left"])
            .default("bottom")
            .describe("On HoverCardContent: the side of the trigger it opens on."),
        align: z.enum(["start", "center", "end"]).default("center"),
        sideOffset: z.number().default(4),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-md", "shadow-lg", "shadow-xl"],
            default: "shadow-lg",
        },
    ],
    guidance: {
        useWhen: ["A preview of a person, page or item behind a link, for sighted pointer users."],
        avoidWhen: [
            { when: "Content people need to act on", instead: "Popover" },
            { when: "A short label for an icon button", instead: "Tooltip" },
        ],
        rules: [
            "The trigger is a real link that works without the card.",
            "Never put the only copy of information or actions in a hover card; touch screens can't hover.",
        ],
    },
    examples: [
        {
            name: "Profile",
            description: "A person's preview on their name.",
            code: '<HoverCard>\n    <HoverCardTrigger href="/people/olivia">Olivia Rhye</HoverCardTrigger>\n    <HoverCardContent>Product designer. Leads the design system.</HoverCardContent>\n</HoverCard>',
        },
    ],
});
