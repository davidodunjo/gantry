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

export function calendarWeekdayInnerClassName(size: CalendarSize) {
    return `flex items-center justify-center ${cellSizeClassNames[size]}`;
}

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

function isSolid(day: CalendarDayLook) {
    return day.range ? day.rangeStart || day.rangeEnd : day.selected;
}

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
    const solid = isSolid(day);
    return [
        "relative flex items-center justify-center rounded-full text-sm transition-colors duration-100 ease-linear group-focus-visible/day:outline-2 group-focus-visible/day:outline-offset-2 group-focus-visible/day:outline-ring",
        cellSizeClassNames[size],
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

export function calendarDayDotClassName(day: CalendarDayLook) {
    const solid = isSolid(day);
    return `absolute bottom-1 start-1/2 size-1.25 -translate-x-1/2 rounded-full rtl:translate-x-1/2 ${solid ? "bg-primary-foreground" : "bg-primary"} ${day.disabled ? "opacity-50" : ""}`;
}

export const calendarToolbarClassName = "flex gap-2";

export type CalendarMode = "single" | "multiple" | "range";

export type CalendarValue = string | string[] | [string, string] | null;

export type CalendarProps = {
    mode?: CalendarMode;
    value?: CalendarValue;
    defaultValue?: CalendarValue;
    onValueChange?: (value: CalendarValue) => void;
    month?: string;
    defaultMonth?: string;
    onMonthChange?: (month: string) => void;
    numberOfMonths?: number;
    min?: string;
    max?: string;
    unavailable?: (date: string) => boolean;
    disabled?: boolean;
    readOnly?: boolean;
    showOutsideDays?: boolean;
    weekStartsOn?: number;
    highlightedDates?: readonly string[];
    locale?: string;
    size?: CalendarSize;
    className?: string;
    children?: ReactNode;
};
