import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const collapsibleCatalogEntry = defineCatalogEntry({
    name: "collapsible",
    title: "Collapsible",
    description: "Shows and hides one panel of content.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Collapsible",
            slot: "collapsible",
            element: "div",
            children: ["CollapsibleTrigger", "CollapsibleContent"],
        },
        { name: "CollapsibleTrigger", slot: "collapsible-trigger", element: "button" },
        { name: "CollapsibleContent", slot: "collapsible-content", element: "div" },
    ],
    props: z.object({
        open: z.boolean().optional(),
        defaultOpen: z.boolean().default(false),
        disabled: z.boolean().default(false),
        onOpenChange: z.function().optional(),
    }),
    configurable: [
        { name: "motion", property: "motion", tokens: ["duration-150"], default: "duration-150" },
    ],
    guidance: {
        useWhen: ["One panel the person can show or hide, like an order's items."],
        avoidWhen: [{ when: "A set of related sections", instead: "Accordion" }],
        rules: [
            "It has no look of its own: give the trigger a Button via render.",
            "An icon-only trigger needs an aria-label and a Tooltip.",
        ],
    },
    examples: [
        {
            name: "Order",
            description: "A button that reveals details.",
            code: '<Collapsible>\n    <CollapsibleTrigger render={<Button variant="outline" />}>Details</CollapsibleTrigger>\n    <CollapsibleContent>2 x Linen shirt</CollapsibleContent>\n</Collapsible>',
        },
    ],
});
