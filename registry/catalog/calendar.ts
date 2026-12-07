import { defineCatalogEntry } from "@registry/catalog/schema";
import { calendarSizeNames } from "@registry/styles/calendar";
import { z } from "zod";

const isoDate = z.string().describe('An ISO date, like "2026-10-16".');

export const calendarCatalogEntry = defineCatalogEntry({
    name: "calendar",
    title: "Calendar",
    description: "Picks a date, several dates or a range from a month grid that stays on the page.",
    bases: ["ui-sdk", "base"],
    status: "beta",
    parts: [
        { name: "Calendar", slot: "calendar", element: "div" },
        { name: "CalendarPrevious", slot: "calendar-previous", element: "button" },
        { name: "CalendarNext", slot: "calendar-next", element: "button" },
        { name: "CalendarGrid", slot: "calendar-grid", element: "table" },
        { name: "CalendarDay", slot: "calendar-day", element: "td" },
    ],
    props: z.object({
        mode: z.enum(["single", "multiple", "range"]).default("single"),
        value: z
            .union([isoDate, z.array(isoDate), z.tuple([isoDate, isoDate]), z.null()])
            .optional()
            .describe("One date, a sorted list for multiple, or [start, end] for range."),
        defaultValue: z
            .union([isoDate, z.array(isoDate), z.tuple([isoDate, isoDate]), z.null()])
            .optional(),
        month: z.string().optional().describe('The first month shown, like "2026-10".'),
        numberOfMonths: z.number().int().min(1).default(1),
        min: isoDate.optional(),
        max: isoDate.optional(),
        disabled: z.boolean().default(false),
        readOnly: z.boolean().default(false),
        showOutsideDays: z
            .boolean()
            .optional()
            .describe("Days of the months either side. On by default, off in a range."),
        weekStartsOn: z.number().int().min(0).max(6).default(0),
        highlightedDates: z.array(isoDate).optional().describe("Dates marked with a dot."),
        size: z
            .enum(calendarSizeNames)
            .default("default")
            .describe("default has 36px days (Tight); md has Untitled's 40px days."),
    }),
    configurable: [
        {
            name: "motion",
            property: "motion",
            tokens: ["duration-0", "duration-100"],
            default: "duration-100",
        },
    ],
    guidance: {
        useWhen: [
            "Dates should stay visible, such as a booking flow or a schedule.",
            "Choosing a range where seeing the days in between matters.",
        ],
        avoidWhen: [
            { when: "A date inside a form row", instead: "Date Picker" },
            { when: "A date people know by heart, like a birthday", instead: "Date Input" },
            { when: "A start and end date in a filter bar", instead: "Date Range Picker" },
        ],
        rules: [
            "Values are ISO date strings with no time or time zone.",
            "Use unavailable for booked days: they stay focusable so keyboard users hear them.",
            "Show two months for a range on wide screens and one on phones.",
        ],
    },
    examples: [
        {
            name: "Booking",
            description: "A range over two months.",
            code: '<Calendar mode="range" numberOfMonths={2} defaultValue={["2026-10-12", "2026-10-16"]} />',
        },
    ],
});
