import { defineCatalogEntry } from "@registry/catalog/schema";
import { datePickerSizeNames } from "@registry/styles/date-picker";
import { z } from "zod";

const range = z.tuple([z.string(), z.string()]).nullable();

export const dateRangePickerCatalogEntry = defineCatalogEntry({
    name: "date-range-picker",
    title: "Date Range Picker",
    description: "Picks a start and end date from presets and a two-month calendar.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [{ name: "DateRangePicker", slot: "popover", element: "div" }],
    props: z.object({
        value: range
            .optional()
            .describe('[start, end] as ISO dates, like ["2026-10-01", "2026-10-31"].'),
        defaultValue: range.optional(),
        placeholder: z.string().default("Select dates"),
        size: z.enum(datePickerSizeNames).default("default"),
        min: z.string().optional(),
        max: z.string().optional(),
        weekStartsOn: z
            .number()
            .int()
            .min(0)
            .max(6)
            .default(0)
            .describe("Also decides what This week and Last week cover."),
        disabled: z.boolean().default(false),
        align: z.enum(["start", "center", "end"]).default("end"),
    }),
    configurable: [
        {
            name: "radius",
            property: "radius",
            tokens: ["rounded-xl", "rounded-2xl"],
            default: "rounded-2xl",
        },
    ],
    guidance: {
        useWhen: [
            "Filtering by a period, such as a report or an activity log.",
            "Common periods (last week, this month) should be one press away.",
        ],
        avoidWhen: [
            { when: "One date", instead: "Date Picker" },
            { when: "The range should stay on the page", instead: 'Calendar mode="range"' },
        ],
        rules: [
            "Presets show beside the calendar from 1024px; phones get three link presets.",
            "Two months from 768px, one below.",
            "Apply commits the range; Cancel or closing throws the draft away.",
        ],
    },
    examples: [
        {
            name: "Report period",
            description: "A filter for a report.",
            code: '<DateRangePicker aria-label="Report period" />',
        },
    ],
});
