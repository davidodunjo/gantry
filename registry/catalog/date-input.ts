import { defineCatalogEntry } from "@registry/catalog/schema";
import { dateInputSizeNames } from "@registry/styles/date-input";
import { z } from "zod";

export const dateInputCatalogEntry = defineCatalogEntry({
    name: "date-input",
    title: "Date Input",
    description: "Types a date one part at a time, in the order the reader's language writes it.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "DateInput", slot: "date-input", element: "div" },
        { name: "DateInputSegment", slot: "date-input-segment", element: "input" },
    ],
    props: z.object({
        value: z.string().nullable().optional().describe('An ISO date, like "2026-11-02".'),
        defaultValue: z.string().nullable().optional(),
        size: z.enum(dateInputSizeNames).default("default").describe("36, 40 or 44px, as Input."),
        icon: z.boolean().default(false).describe("A leading calendar icon."),
        min: z.string().optional(),
        max: z.string().optional(),
        locale: z.string().optional().describe("Decides the order and separator of the parts."),
        disabled: z.boolean().default(false),
        readOnly: z.boolean().default(false),
        required: z.boolean().default(false),
        name: z.string().optional(),
        "aria-invalid": z.boolean().optional(),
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
        useWhen: [
            "Dates people know by heart, like a birthday or a passport expiry.",
            "Keyboard-heavy forms where opening a calendar is slower than typing.",
        ],
        avoidWhen: [
            { when: "People need to see the week around the date", instead: "Date Picker" },
            { when: "Free text that only looks like a date", instead: "Input" },
        ],
        rules: [
            "Label it with a Field label or aria-label; each part names itself.",
            "The value is null until every part holds a valid date.",
        ],
    },
    examples: [
        {
            name: "Date of birth",
            description: "A labelled date input.",
            code: '<DateInput aria-label="Date of birth" />',
        },
    ],
});
