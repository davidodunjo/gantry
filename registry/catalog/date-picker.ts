import { defineCatalogEntry } from "@registry/catalog/schema";
import { datePickerSizeNames } from "@registry/styles/date-picker";
import { z } from "zod";

export const datePickerCatalogEntry = defineCatalogEntry({
    name: "date-picker",
    title: "Date Picker",
    description: "Picks one date from a calendar that opens under a button.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "DatePicker", slot: "popover", element: "div" }],
    props: z.object({
        value: z.string().nullable().optional().describe('An ISO date, like "2026-10-16".'),
        defaultValue: z.string().nullable().optional(),
        placeholder: z.string().default("Select date"),
        size: z
            .enum(datePickerSizeNames)
            .default("default")
            .describe("The trigger's height: 36, 40 or 44px. md and lg use 40px days."),
        min: z.string().optional(),
        max: z.string().optional(),
        disabled: z.boolean().default(false),
        align: z
            .enum(["start", "center", "end"])
            .default("end")
            .describe("Which trigger edge the panel lines up with."),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-xl", "rounded-2xl"],
            default: "rounded-2xl",
        },
        {
            name: "shadow",
            property: "shadow",
            tokens: ["shadow-lg", "shadow-xl"],
            default: "shadow-xl",
        },
    ],
    guidance: {
        useWhen: [
            "One date in a form or a toolbar, such as a due date.",
            "People benefit from seeing the week around the date.",
        ],
        avoidWhen: [
            { when: "A start and an end date", instead: "Date Range Picker" },
            { when: "A date typed from memory, like a birthday", instead: "Date Input" },
            { when: "The calendar should stay on the page", instead: "Calendar" },
        ],
        rules: [
            "The panel edits a draft: Apply commits it, Cancel or closing throws it away.",
            "Give it an aria-label or a Field label that names the date.",
        ],
    },
    examples: [
        {
            name: "Due date",
            description: "A labelled date picker.",
            code: '<DatePicker aria-label="Due date" defaultValue="2026-10-16" />',
        },
    ],
});
