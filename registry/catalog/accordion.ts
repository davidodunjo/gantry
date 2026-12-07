import { defineCatalogEntry } from "@registry/catalog/schema";
import { z } from "zod";

export const accordionCatalogEntry = defineCatalogEntry({
    name: "accordion",
    title: "Accordion",
    description: "Shows and hides sections of content from their headings.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Accordion", slot: "accordion", element: "div", children: ["AccordionItem"] },
        {
            name: "AccordionItem",
            slot: "accordion-item",
            element: "div",
            children: ["AccordionTrigger", "AccordionContent"],
        },
        { name: "AccordionTrigger", slot: "accordion-trigger", element: "button" },
        { name: "AccordionContent", slot: "accordion-content", element: "div" },
    ],
    props: z.object({
        multiple: z.boolean().default(false).describe("Allow several sections open at once."),
        value: z.array(z.string()).optional(),
        defaultValue: z.array(z.string()).optional(),
        disabled: z.boolean().default(false),
        onValueChange: z.function().optional(),
    }),
    configurable: [
        { name: "motion", property: "motion", tokens: ["duration-150"], default: "duration-150" },
    ],
    guidance: {
        useWhen: ["A list of headings with answers people read one or two at a time, like an FAQ."],
        avoidWhen: [
            { when: "One panel to show or hide", instead: "Collapsible" },
            { when: "Views that replace each other in place", instead: "Tabs" },
        ],
        rules: [
            "Give every AccordionItem a unique value.",
            "Headings are short questions or labels; keep answers brief.",
        ],
    },
    examples: [
        {
            name: "FAQ",
            description: "One question open at a time.",
            code: '<Accordion defaultValue={["shipping"]}>\n    <AccordionItem value="shipping">\n        <AccordionTrigger>Shipping options?</AccordionTrigger>\n        <AccordionContent>Standard and express.</AccordionContent>\n    </AccordionItem>\n</Accordion>',
        },
    ],
});
