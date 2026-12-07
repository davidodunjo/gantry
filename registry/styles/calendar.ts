// Calendar's look, shared by the UI SDK and Base UI versions and worn by Date Picker and Date Range
// Picker. Copied from Untitled UI's Calendar and RangeCalendar: a 32px header with ghost chevron
// buttons and a centred 14px medium text-secondary month, two-letter weekday heads in medium
// text-secondary_hover, round day cells in text-secondary that fill bg-primary_hover and turn
// medium on hover, today on bg-secondary with a 5px brand dot, the selected day solid brand with
// white medium text, and a range drawn as a bg-secondary band, rounded at its ends and at the week's
// edges, with outside days hidden. Sizes: `md` is Untitled's (40px days, 4px between weeks, 12px
// gaps, 24px between months); `default` is Gantry's Tight density (36px days, 2px, 8px, 16px).
import type { ReactNode } from "react";

export const calendarSizeNames = ["default", "md"] as const;

export type CalendarSize = (typeof calendarSizeNames)[number];

const rootGapClassNames: Record<CalendarSize, string> = {
    default: "gap-2",
    md: "gap-3",
};

export function calendarClassName(size: CalendarSize) {
    return `flex w-max max-w-full flex-col ${rootGapClassNames[size]}`;
}

// Months sit side by side with a divider between them, as in Untitled's range calendar.
const monthsClassNames: Record<CalendarSize, string> = {
    default: "[&>*+*]:ms-4 [&>*+*]:border-s [&>*+*]:ps-4",
    md: "[&>*+*]:ms-6 [&>*+*]:border-s [&>*+*]:ps-6",
};

export function calendarMonthsClassName(size: CalendarSize) {
    return `flex border-border ${monthsClassNames[size]}`;
}

export function calendarMonthClassName(size: CalendarSize) {
    return `flex flex-col border-border ${rootGapClassNames[size]}`;
}

export const calendarHeaderClassName = "relative flex h-8 items-center justify-between";

export const calendarHeadingClassName =
    "pointer-events-none absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-medium whitespace-nowrap text-secondary-foreground rtl:translate-x-1/2";

// Previous and Next are Button's ghost icon-xs (32px), as Untitled's tertiary size-8 buttons are.
export const calendarNavClassName = "ms-auto first:ms-0";

const gridClassNames: Record<CalendarSize, string> = {
    default: "[&_tr]:border-b-2",
    md: "[&_tr]:border-b-4",
};

export function calendarGridClassName(size: CalendarSize) {
    return `w-max border-collapse [&_tbody_tr:last-child]:border-b-0 [&_tr]:border-transparent ${gridClassNames[size]}`;
}

const cellSizeClassNames: Record<CalendarSize, string> = {
    default: "size-9",
    md: "size-10",
};

export function calendarWeekdayClassName() {
    return "p-0 text-center text-sm font-medium text-accent-foreground";
}

// Cells take their size from what is inside them: a fixed height on a cell of a collapsed table
// would swallow the transparent borders that space the weeks.
export function calendarWeekdayInnerClassName(size: CalendarSize) {
    return `flex items-center justify-center ${cellSizeClassNames[size]}`;
}

// What both bases know about a day, so they draw it the same way.
export type CalendarDayLook = {
    range: boolean;
    selected: boolean;
    today: boolean;
    outside: boolean;
    disabled: boolean;
    rangeStart: boolean;
    rangeEnd: boolean;
    inRange: boolean;
};

// The cell carries the range band; its inner circle carries the day.
export function calendarDayClassName(day: CalendarDayLook) {
    const band = day.range && day.inRange;
    return [
        "group/day relative p-0 text-center outline-hidden",
        day.disabled ? "pointer-events-none" : "cursor-pointer",
        day.outside && "opacity-50",
        band && "bg-secondary",
        band && (day.rangeStart ? "rounded-s-full" : "first:rounded-s-full"),
        band && (day.rangeEnd ? "rounded-e-full" : "last:rounded-e-full"),
    ]
        .filter(Boolean)
        .join(" ");
}

export function calendarDayInnerClassName(size: CalendarSize, day: CalendarDayLook) {
    // A single date, or either end of a range, is drawn solid.
    const solid = day.range ? day.rangeStart || day.rangeEnd : day.selected;
    return [
        "relative flex items-center justify-center rounded-full text-sm transition-colors duration-100 ease-linear group-focus-visible/day:outline-2 group-focus-visible/day:outline-offset-2 group-focus-visible/day:outline-ring",
        cellSizeClassNames[size],
        // One text colour per state, so the solid day never inherits the grey.
        solid ? "" : day.disabled ? "text-secondary-foreground/50" : "text-secondary-foreground",
        day.range && day.inRange && !solid && "font-medium",
        solid && "bg-primary font-medium text-primary-foreground group-hover/day:bg-primary-hover",
        !day.selected &&
            !day.inRange &&
            !day.disabled &&
            "group-hover/day:bg-accent group-hover/day:font-medium group-hover/day:text-accent-foreground",
        !day.selected &&
            !day.inRange &&
            day.today &&
            "bg-secondary font-medium group-hover/day:bg-tertiary",
    ]
        .filter(Boolean)
        .join(" ");
}

// Untitled marks today, and any highlighted dates, with a 5px dot under the number.
export function calendarDayDotClassName(day: CalendarDayLook) {
    const solid = day.range ? day.rangeStart || day.rangeEnd : day.selected;
    return `absolute bottom-1 start-1/2 size-1.25 -translate-x-1/2 rounded-full rtl:translate-x-1/2 ${solid ? "bg-primary-foreground" : "bg-primary"} ${day.disabled ? "opacity-50" : ""}`;
}

// Untitled's default calendar body: a date field and a Today button between header and grid.
export const calendarToolbarClassName = "flex gap-2";

export type CalendarMode = "single" | "multiple" | "range";

// ISO dates: one for "single", a sorted list for "multiple", [start, end] for "range".
export type CalendarValue = string | string[] | [string, string] | null;

// The public props both bases take, so code moves between them unchanged.
export type CalendarProps = {
    mode?: CalendarMode;
    value?: CalendarValue;
    defaultValue?: CalendarValue;
    onValueChange?: (value: CalendarValue) => void;
    // The first month shown, like "2026-10".
    month?: string;
    defaultMonth?: string;
    onMonthChange?: (month: string) => void;
    numberOfMonths?: number;
    min?: string;
    max?: string;
    // Dates that can't be picked, such as booked days. They stay focusable.
    unavailable?: (date: string) => boolean;
    disabled?: boolean;
    readOnly?: boolean;
    // Days of the months before and after. Hidden in a range, as Untitled hides them.
    showOutsideDays?: boolean;
    weekStartsOn?: number;
    // Dates marked with a dot, as today is.
    highlightedDates?: readonly string[];
    locale?: string;
    size?: CalendarSize;
    className?: string;
    // Content between the first month's header and its grid, such as a date field.
    children?: ReactNode;
};
