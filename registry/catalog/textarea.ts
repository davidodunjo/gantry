import { defineCatalogEntry } from "@registry/catalog/schema";
import { textareaSizeNames } from "@registry/styles/input";
import { z } from "zod";

export const textareaCatalogEntry = defineCatalogEntry({
    name: "textarea",
    title: "Textarea",
    description: "Enters several lines of text that grow with their content.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "Textarea", slot: "textarea", element: "textarea" }],
    props: z.object({
        size: z
            .enum(textareaSizeNames)
            .default("default")
            .describe("default is 14px text with 12px padding, md is 16px text."),
        rows: z
            .number()
            .optional()
            .describe("The least number of rows; the field grows with its text."),
        placeholder: z.string().optional(),
        value: z.string().optional(),
        defaultValue: z.string().optional(),
        disabled: z.boolean().default(false),
        "aria-invalid": z.boolean().optional().describe("Shows the red invalid ring."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-md", "rounded-lg", "rounded-xl"],
            default: "rounded-lg",
        },
    ],
    guidance: {
        useWhen: ["Messages, notes, descriptions and any text longer than a line."],
        avoidWhen: [
            { when: "A single line of text", instead: "Input" },
            {
                when: "Text with a toolbar, attachments or a send button",
                instead: "Input Group with InputGroupTextarea",
            },
        ],
        rules: [
            "Give it a visible Label in a Field, or an aria-label.",
            "It grows with its text in Chromium and Safari; set a min height where it must not shrink below one.",
        ],
    },
    examples: [
        {
            name: "Message",
            description: "A labelled textarea.",
            code: '<Field>\n    <FieldLabel>Message</FieldLabel>\n    <Textarea placeholder="Leave a comment..." />\n</Field>',
        },
    ],
});
