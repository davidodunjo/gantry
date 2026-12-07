import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const popoverCatalogEntry = defineCatalogEntry({
    name: "popover",
    title: "Popover",
    description: "Shows rich content in a floating panel next to the control that opened it.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        {
            name: "Popover",
            slot: "popover",
            element: "none",
            children: ["PopoverTrigger", "PopoverContent"],
        },
        { name: "PopoverTrigger", slot: "popover-trigger", element: "button" },
        { name: "PopoverContent", slot: "popover-content", element: "div" },
        {
            name: "PopoverHeader",
            slot: "popover-header",
            element: "div",
            children: ["PopoverTitle", "PopoverDescription"],
        },
        { name: "PopoverTitle", slot: "popover-title", element: "h2" },
        { name: "PopoverDescription", slot: "popover-description", element: "p" },
    ],
    props: z.object({
        open: z
            .boolean()
            .optional()
            .describe("Whether the popover is open. Pass it to control it."),
        defaultOpen: z.boolean().default(false),
        side: z
            .enum(["top", "right", "bottom", "left"])
            .default("bottom")
            .describe("On PopoverContent: the side it opens on. Flips when there is no room."),
        align: z.enum(["start", "center", "end"]).default("center").describe("On PopoverContent."),
        sideOffset: z.number().default(4).describe("On PopoverContent: the gap to the trigger."),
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
        useWhen: [
            "A few settings, details or actions belong next to the control that shows them.",
            "The content is interactive, so a tooltip will not do.",
        ],
        avoidWhen: [
            { when: "A list of actions", instead: "Dropdown Menu" },
            { when: "Choosing one value from a list", instead: "Select or Combobox" },
            { when: "A short label for an icon button", instead: "Tooltip" },
            { when: "A task that needs the person's full attention", instead: "Dialog" },
        ],
        rules: [
            "Open it from a button, never on hover alone.",
            "Keep it small: a title, a line of description and a control or two.",
        ],
    },
    examples: [
        {
            name: "Share",
            description: "A title, description and an action.",
            code: '<Popover>\n    <PopoverTrigger render={<Button variant="outline" />}>Share</PopoverTrigger>\n    <PopoverContent>\n        <PopoverHeader>\n            <PopoverTitle>Share this file</PopoverTitle>\n            <PopoverDescription>Anyone with the link can view it.</PopoverDescription>\n        </PopoverHeader>\n    </PopoverContent>\n</Popover>',
        },
    ],
});
