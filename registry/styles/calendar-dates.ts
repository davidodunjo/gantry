// Plain ISO date helpers ("2026-10-16", no time or time zone) shared by the date components, so
// neither base needs a date library. UI SDK uses the same string format, so values pass straight
// through; the Base UI versions build their grids and segments from these.

export type ISODate = string;

export type DateRange = [ISODate, ISODate];

const pad = (value: number, length = 2) => String(value).padStart(length, "0");

export function toISODate(year: number, month: number, day: number): ISODate {
    return `${pad(year, 4)}-${pad(month)}-${pad(day)}`;
}

export function parseISODate(value: ISODate) {
    const [year, month, day] = value.split("-").map(Number);
    return { year, month, day };
}

export function isISODate(value: unknown): value is ISODate {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const { year, month, day } = parseISODate(value);
    return month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);
}

export function daysInMonth(year: number, month: number) {
    return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

function fromUTC(date: Date): ISODate {
    return toISODate(date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate());
}

function toUTC(value: ISODate) {
    const { year, month, day } = parseISODate(value);
    return new Date(Date.UTC(year, month - 1, day));
}

export function addDays(value: ISODate, days: number): ISODate {
    const date = toUTC(value);
    date.setUTCDate(date.getUTCDate() + days);
    return fromUTC(date);
}

// Keeps the day where it can and clamps it to the month's last day otherwise (Jan 31 + 1 = Feb 28).
export function addMonths(value: ISODate, months: number): ISODate {
    const { year, month, day } = parseISODate(value);
    const index = year * 12 + (month - 1) + months;
    const nextYear = Math.floor(index / 12);
    const nextMonth = (index % 12) + 1;
    return toISODate(nextYear, nextMonth, Math.min(day, daysInMonth(nextYear, nextMonth)));
}

export function weekday(value: ISODate) {
    return toUTC(value).getUTCDay();
}

export function startOfMonth(value: ISODate): ISODate {
    return `${value.slice(0, 7)}-01`;
}

export function endOfMonth(value: ISODate): ISODate {
    const { year, month } = parseISODate(value);
    return toISODate(year, month, daysInMonth(year, month));
}

export function startOfWeek(value: ISODate, weekStartsOn = 0): ISODate {
    return addDays(value, -((weekday(value) - weekStartsOn + 7) % 7));
}

export function endOfWeek(value: ISODate, weekStartsOn = 0): ISODate {
    return addDays(startOfWeek(value, weekStartsOn), 6);
}

export function compareDates(a: ISODate, b: ISODate) {
    return a < b ? -1 : a > b ? 1 : 0;
}

export function clampDate(value: ISODate, min?: ISODate, max?: ISODate): ISODate {
    if (min && value < min) return min;
    if (max && value > max) return max;
    return value;
}

// Today in the browser's time zone. Rendered on the server it is the server's today, so the
// components read it after mount where it matters.
export function todayISO(): ISODate {
    const now = new Date();
    return toISODate(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

// The weeks of a month as rows of seven ISO dates, outside days included.
export function monthWeeks(month: ISODate, weekStartsOn = 0): ISODate[][] {
    const first = startOfWeek(startOfMonth(month), weekStartsOn);
    const last = endOfWeek(endOfMonth(month), weekStartsOn);
    const weeks: ISODate[][] = [];
    for (let day = first; day <= last; day = addDays(day, 7)) {
        weeks.push(Array.from({ length: 7 }, (_, index) => addDays(day, index)));
    }
    return weeks;
}

const utcFormatter = (locale: string | undefined, options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" });

// "December 2026".
export function formatMonth(month: ISODate, locale?: string) {
    return utcFormatter(locale, { month: "long", year: "numeric" }).format(toUTC(month));
}

// "Dec 10, 2026", as Untitled's trigger shows it.
export function formatDate(value: ISODate, locale?: string) {
    return utcFormatter(locale, { month: "short", day: "numeric", year: "numeric" }).format(
        toUTC(value),
    );
}

// "Thursday, December 10, 2026", for screen readers.
export function formatLongDate(value: ISODate, locale?: string) {
    return utcFormatter(locale, { dateStyle: "full" }).format(toUTC(value));
}

// Two-letter weekday names ("Su", "Mo"...) starting on weekStartsOn, as Untitled's grid heads them.
export function weekdayLabels(weekStartsOn = 0, locale?: string) {
    const short = utcFormatter(locale, { weekday: "short" });
    const long = utcFormatter(locale, { weekday: "long" });
    // 2023-01-01 was a Sunday.
    return Array.from({ length: 7 }, (_, index) => {
        const date = toUTC(addDays("2023-01-01", (weekStartsOn + index) % 7));
        return { label: short.format(date).slice(0, 2), name: long.format(date) };
    });
}

// The order and separator a locale writes a numeric date in, like ["month", "day", "year"] and "/".
export function dateSegmentOrder(locale?: string) {
    const parts = utcFormatter(locale, {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(new Date(Date.UTC(2026, 10, 22)));
    const order = parts
        .filter((part) => part.type === "year" || part.type === "month" || part.type === "day")
        .map((part) => part.type as "year" | "month" | "day");
    const separator = parts.find((part) => part.type === "literal")?.value.trim() || "/";
    return { order, separator };
}

// The ranges Untitled's date range picker offers, relative to today.
export function rangePresets(today: ISODate, weekStartsOn = 0) {
    const year = Number(today.slice(0, 4));
    const lastMonth = addMonths(today, -1);
    return [
        { label: "Today", value: [today, today] },
        { label: "Yesterday", value: [addDays(today, -1), addDays(today, -1)] },
        {
            label: "This week",
            value: [startOfWeek(today, weekStartsOn), endOfWeek(today, weekStartsOn)],
        },
        {
            label: "Last week",
            value: [
                addDays(startOfWeek(today, weekStartsOn), -7),
                addDays(endOfWeek(today, weekStartsOn), -7),
            ],
        },
        { label: "This month", value: [startOfMonth(today), endOfMonth(today)] },
        { label: "Last month", value: [startOfMonth(lastMonth), endOfMonth(lastMonth)] },
        { label: "This year", value: [toISODate(year, 1, 1), toISODate(year, 12, 31)] },
        { label: "Last year", value: [toISODate(year - 1, 1, 1), toISODate(year - 1, 12, 31)] },
        { label: "All time", value: [toISODate(2000, 1, 1), today] },
    ] satisfies { label: string; value: DateRange }[];
}
