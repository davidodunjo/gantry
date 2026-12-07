import { Button } from "@registry/bases/base/ui/button";
import {
    type CalendarDayLook,
    type CalendarProps,
    type CalendarValue,
    calendarClassName,
    calendarDayClassName,
    calendarDayDotClassName,
    calendarDayInnerClassName,
    calendarGridClassName,
    calendarHeaderClassName,
    calendarHeadingClassName,
    calendarMonthClassName,
    calendarMonthsClassName,
    calendarNavClassName,
    calendarWeekdayClassName,
    calendarWeekdayInnerClassName,
} from "@registry/styles/calendar";
import {
    addDays,
    addMonths,
    clampDate,
    endOfWeek,
    formatLongDate,
    formatMonth,
    isISODate,
    monthWeeks,
    startOfWeek,
    todayISO,
    weekdayLabels,
} from "@registry/styles/calendar-dates";
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import {
    type KeyboardEvent,
    useEffect,
    useId,
    useRef,
    useState,
    useSyncExternalStore,
} from "react";
import { cn } from "@/lib/utils";

// Base UI has no calendar, so this one is built by hand on the same props and markup as the UI SDK
// version: a grid per month, roving focus, arrow keys, Page Up/Down for months (Shift for years),
// Home/End for the week, Enter or Space to pick, and Escape to drop an unfinished range.
function Calendar({
    mode = "single",
    value: valueProp,
    defaultValue = null,
    onValueChange,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    numberOfMonths = 1,
    min,
    max,
    unavailable,
    disabled = false,
    readOnly = false,
    showOutsideDays,
    weekStartsOn = 0,
    highlightedDates,
    locale,
    size = "default",
    className,
    children,
}: CalendarProps) {
    const range = mode === "range";
    const [ownValue, setOwnValue] = useState<CalendarValue>(defaultValue);
    const value = valueProp === undefined ? ownValue : valueProp;
    const [ownMonth, setOwnMonth] = useState(
        () => defaultMonth ?? firstDate(value)?.slice(0, 7) ?? todayISO().slice(0, 7),
    );
    const month = monthProp ?? ownMonth;
    const [focused, setFocused] = useState(() => firstDate(value) ?? `${month}-01`);
    const [anchor, setAnchor] = useState<string | null>(null);
    const [hovered, setHovered] = useState<string | null>(null);
    const moveFocus = useRef(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const headingId = useId();

    // Today is read in the browser, so server and client markup agree.
    const today = useSyncExternalStore(subscribeToNothing, todayISO, () => null);

    const firstVisible = `${month}-01`;
    const lastVisible = addDays(addMonths(firstVisible, numberOfMonths), -1);
    const visible = (date: string) => date >= firstVisible && date <= lastVisible;

    // Keep the focusable day on screen when the month changes from outside.
    const tabbable = visible(focused) ? focused : (firstDate(value) ?? firstVisible);

    useEffect(() => {
        if (!moveFocus.current) return;
        moveFocus.current = false;
        rootRef.current?.querySelector<HTMLElement>(`[data-value="${focused}"]`)?.focus();
    }, [focused, month]);

    function showMonth(next: string) {
        setOwnMonth(next);
        onMonthChange?.(next);
    }

    function commit(next: CalendarValue) {
        if (valueProp === undefined) setOwnValue(next);
        onValueChange?.(next);
    }

    const outOfBounds = (date: string) => (!!min && date < min) || (!!max && date > max);
    const pickable = (date: string) =>
        !disabled && !readOnly && !outOfBounds(date) && !unavailable?.(date);

    function pick(date: string) {
        if (!pickable(date)) return;
        if (mode === "single") return commit(date);
        if (mode === "multiple") {
            const list = Array.isArray(value) ? (value as string[]) : [];
            return commit(
                list.includes(date) ? list.filter((item) => item !== date) : [...list, date].sort(),
            );
        }
        if (!anchor) return setAnchor(date);
        setAnchor(null);
        setHovered(null);
        commit(date < anchor ? [date, anchor] : [anchor, date]);
    }

    function focusDate(date: string) {
        const next = clampDate(date, min, max);
        moveFocus.current = true;
        setFocused(next);
        if (range && anchor) setHovered(next);
        if (next < firstVisible) showMonth(next.slice(0, 7));
        else if (next > lastVisible) showMonth(addMonths(next, 1 - numberOfMonths).slice(0, 7));
    }

    function onDayKeyDown(event: KeyboardEvent, date: string) {
        const moves: Record<string, () => string> = {
            ArrowLeft: () => addDays(date, -1),
            ArrowRight: () => addDays(date, 1),
            ArrowUp: () => addDays(date, -7),
            ArrowDown: () => addDays(date, 7),
            PageUp: () => addMonths(date, event.shiftKey ? -12 : -1),
            PageDown: () => addMonths(date, event.shiftKey ? 12 : 1),
            Home: () => startOfWeek(date, weekStartsOn),
            End: () => endOfWeek(date, weekStartsOn),
        };
        if (moves[event.key]) {
            event.preventDefault();
            focusDate(moves[event.key]());
        } else if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            pick(date);
        } else if (event.key === "Escape" && anchor) {
            event.stopPropagation();
            setAnchor(null);
            setHovered(null);
        }
    }

    // The committed range, or the one being picked from its start to the day under the pointer.
    const [rangeStart, rangeEnd] = (() => {
        if (!range) return [null, null];
        if (anchor) {
            const other = hovered ?? anchor;
            return other < anchor ? [other, anchor] : [anchor, other];
        }
        return Array.isArray(value) && value.length === 2 ? value : [null, null];
    })();

    const isSelected = (date: string) => {
        if (range) return !!rangeStart && !!rangeEnd && date >= rangeStart && date <= rangeEnd;
        if (Array.isArray(value)) return value.includes(date);
        return value === date;
    };

    const weekdays = weekdayLabels(weekStartsOn, locale);
    const showOutside = showOutsideDays ?? !range;

    return (
        <div
            ref={rootRef}
            data-slot="calendar"
            data-mode={mode}
            data-size={size}
            data-disabled={disabled || undefined}
            data-readonly={readOnly || undefined}
            className={cn(calendarClassName(size), className)}
        >
            <div className={calendarMonthsClassName(size)}>
                {Array.from({ length: numberOfMonths }, (_, offset) => {
                    const gridMonth = addMonths(firstVisible, offset);
                    const gridKey = gridMonth.slice(0, 7);
                    const gridHeadingId = `${headingId}-${offset}`;
                    return (
                        <div key={offset} className={calendarMonthClassName(size)}>
                            <div className={calendarHeaderClassName}>
                                {offset === 0 && (
                                    <Button
                                        variant="ghost"
                                        size="icon-xs"
                                        aria-label="Previous month"
                                        data-slot="calendar-previous"
                                        disabled={disabled || (!!min && firstVisible <= min)}
                                        onClick={() =>
                                            showMonth(addMonths(firstVisible, -1).slice(0, 7))
                                        }
                                        className={calendarNavClassName}
                                    >
                                        <ChevronLeft className="rtl:rotate-180" />
                                    </Button>
                                )}
                                <h2
                                    id={gridHeadingId}
                                    aria-live="polite"
                                    className={calendarHeadingClassName}
                                >
                                    {formatMonth(gridMonth, locale)}
                                </h2>
                                {offset === numberOfMonths - 1 && (
                                    <Button
                                        variant="ghost"
                                        size="icon-xs"
                                        aria-label="Next month"
                                        data-slot="calendar-next"
                                        disabled={disabled || (!!max && lastVisible >= max)}
                                        onClick={() =>
                                            showMonth(addMonths(firstVisible, 1).slice(0, 7))
                                        }
                                        className={calendarNavClassName}
                                    >
                                        <ChevronRight className="rtl:rotate-180" />
                                    </Button>
                                )}
                            </div>
                            {offset === 0 && children}
                            <table
                                // oxlint-disable-next-line jsx-a11y/no-noninteractive-element-to-interactive-role -- the ARIA grid pattern, as UI SDK renders it
                                role="grid"
                                data-slot="calendar-grid"
                                aria-labelledby={gridHeadingId}
                                aria-multiselectable={mode !== "single" || undefined}
                                aria-disabled={disabled || undefined}
                                className={calendarGridClassName(size)}
                                onPointerLeave={() => anchor && setHovered(null)}
                            >
                                <thead>
                                    <tr>
                                        {weekdays.map((day) => (
                                            <th
                                                key={day.name}
                                                scope="col"
                                                abbr={day.name}
                                                className={calendarWeekdayClassName()}
                                            >
                                                <span
                                                    className={calendarWeekdayInnerClassName(size)}
                                                >
                                                    {day.label}
                                                </span>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {monthWeeks(gridMonth, weekStartsOn).map((week) => (
                                        <tr key={week[0]}>
                                            {week.map((date) => {
                                                const outside = date.slice(0, 7) !== gridKey;
                                                // A date another visible month shows leaves an empty cell.
                                                if (outside && (!showOutside || visible(date))) {
                                                    // oxlint-disable-next-line jsx-a11y/control-has-associated-label -- an empty cell holds no date
                                                    return <td key={date} aria-hidden="true" />;
                                                }
                                                const look: CalendarDayLook = {
                                                    range,
                                                    selected: isSelected(date),
                                                    today: date === today,
                                                    outside,
                                                    disabled: disabled || outOfBounds(date),
                                                    rangeStart: date === rangeStart,
                                                    rangeEnd: date === rangeEnd,
                                                    inRange:
                                                        !!rangeStart &&
                                                        !!rangeEnd &&
                                                        date >= rangeStart &&
                                                        date <= rangeEnd,
                                                };
                                                const dotted =
                                                    look.today || highlightedDates?.includes(date);
                                                return (
                                                    <td
                                                        key={date}
                                                        data-slot="calendar-day"
                                                        data-value={date}
                                                        data-selected={look.selected || undefined}
                                                        data-today={look.today || undefined}
                                                        data-outside={outside || undefined}
                                                        data-disabled={look.disabled || undefined}
                                                        data-unavailable={
                                                            unavailable?.(date) || undefined
                                                        }
                                                        data-range-start={
                                                            look.rangeStart || undefined
                                                        }
                                                        data-range-end={look.rangeEnd || undefined}
                                                        aria-selected={look.selected}
                                                        aria-disabled={!pickable(date) || undefined}
                                                        aria-current={
                                                            look.today ? "date" : undefined
                                                        }
                                                        aria-label={formatLongDate(date, locale)}
                                                        tabIndex={
                                                            !disabled && date === tabbable ? 0 : -1
                                                        }
                                                        className={calendarDayClassName(look)}
                                                        onClick={() => {
                                                            setFocused(date);
                                                            pick(date);
                                                        }}
                                                        onPointerEnter={() =>
                                                            anchor && setHovered(date)
                                                        }
                                                        onFocus={() => setFocused(date)}
                                                        onKeyDown={(event) =>
                                                            onDayKeyDown(event, date)
                                                        }
                                                    >
                                                        <span
                                                            className={calendarDayInnerClassName(
                                                                size,
                                                                look,
                                                            )}
                                                        >
                                                            {Number(date.slice(8))}
                                                            {dotted && (
                                                                <span
                                                                    aria-hidden="true"
                                                                    className={calendarDayDotClassName(
                                                                        look,
                                                                    )}
                                                                />
                                                            )}
                                                        </span>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// Today never changes while the calendar is open, so nothing is subscribed to.
const subscribeToNothing = () => () => {};

function firstDate(value: CalendarValue | undefined) {
    const date = Array.isArray(value) ? value[0] : value;
    return isISODate(date) ? date : undefined;
}

export { Calendar };
export type { CalendarProps };
