import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const tooltipCatalogEntry = defineCatalogEntry({
    name: "tooltip",
    title: "Tooltip",
    description:
        "Names or explains a control when the pointer rests on it or it takes keyboard focus.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "TooltipProvider", slot: "tooltip-provider", element: "none" },
        {
            name: "Tooltip",
            slot: "tooltip",
            element: "none",
            children: ["TooltipTrigger", "TooltipContent"],
        },
        { name: "TooltipTrigger", slot: "tooltip-trigger", element: "button" },
        { name: "TooltipContent", slot: "tooltip-content", element: "div" },
    ],
    props: z.object({
        delay: z
            .number()
            .default(300)
            .describe("Milliseconds the pointer rests on the trigger before it opens."),
        side: z
            .enum(["top", "right", "bottom", "left"])
            .default("top")
            .describe("On TooltipContent: the side of the trigger it opens on."),
        sideOffset: z.number().default(6).describe("On TooltipContent: the gap to the trigger."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: [
            "An icon-only button needs its name shown.",
            "A control needs a short hint that would clutter the layout.",
        ],
        avoidWhen: [
            { when: "The content has links, buttons or fields", instead: "Popover" },
            { when: "The information is needed to finish the task", instead: "inline text" },
            { when: "On touch, where nothing hovers", instead: "visible labels" },
        ],
        rules: [
            "Keep it to a few words; it is plain text, never interactive.",
            "Put it on a focusable trigger so keyboard users see it too.",
            "Icon-only triggers still need an aria-label.",
        ],
    },
    examples: [
        {
            name: "Icon button",
            description: "Names an icon-only button.",
            code: '<Tooltip>\n    <TooltipTrigger render={<Button variant="ghost" size="icon" aria-label="Help" />}>\n        <HelpCircle />\n    </TooltipTrigger>\n    <TooltipContent>Help</TooltipContent>\n</Tooltip>',
        },
    ],
});
