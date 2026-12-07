import { buttonVariants } from "@registry/styles/button";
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
import { addMonths, formatMonth, todayISO } from "@registry/styles/calendar-dates";
import {
    type CalendarDayState,
    CalendarDay as CalendarDayPrimitive,
    CalendarGrid,
    CalendarHeading,
    CalendarNext,
    CalendarPrevious,
    Calendar as CalendarPrimitive,
    type CalendarValue as CalendarPrimitiveValue,
    CalendarWeekday,
    CalendarWeekdays,
    CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { ChevronLeft, ChevronRight } from "@untitledui/icons";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navClassName = cn(
    buttonVariants({ variant: "ghost", size: "icon-xs" }),
    calendarNavClassName,
);

function Calendar({
    mode = "single",
    value,
    defaultValue,
    onValueChange,
    month,
    defaultMonth,
    onMonthChange,
    numberOfMonths = 1,
    showOutsideDays,
    highlightedDates,
    size = "default",
    className,
    children,
    ...props
}: CalendarProps) {
    // The month is always held here, so each grid can name its own month in its header.
    const [ownMonth, setOwnMonth] = useState(
        () =>
            defaultMonth ?? firstDate(value ?? defaultValue)?.slice(0, 7) ?? todayISO().slice(0, 7),
    );
    const shownMonth = month ?? ownMonth;
    const range = mode === "range";

    return (
        <CalendarPrimitive
            data-size={size}
            mode={mode}
            value={value as CalendarPrimitiveValue | undefined}
            defaultValue={defaultValue as CalendarPrimitiveValue | undefined}
            onValueChange={(next) => onValueChange?.(next as CalendarValue)}
            month={shownMonth}
            onMonthChange={(next) => {
                setOwnMonth(next);
                onMonthChange?.(next);
            }}
            months={numberOfMonths}
            weekdayFormat="two-letter"
            showOutsideDays={showOutsideDays ?? !range}
            className={cn(calendarClassName(size), className)}
            {...props}
        >
            <CalendarHeading className="sr-only" />
            <div className={calendarMonthsClassName(size)}>
                {Array.from({ length: numberOfMonths }, (_, offset) => (
                    <div key={offset} className={calendarMonthClassName(size)}>
                        <div className={calendarHeaderClassName}>
                            {offset === 0 && (
                                <CalendarPrevious
                                    data-variant="ghost"
                                    data-size="icon-xs"
                                    aria-label="Previous month"
                                    className={navClassName}
                                >
                                    <ChevronLeft className="rtl:rotate-180" />
                                </CalendarPrevious>
                            )}
                            <span aria-hidden="true" className={calendarHeadingClassName}>
                                {formatMonth(
                                    `${addMonths(`${shownMonth}-01`, offset)}`,
                                    props.locale,
                                )}
                            </span>
                            {offset === numberOfMonths - 1 && (
                                <CalendarNext
                                    data-variant="ghost"
                                    data-size="icon-xs"
                                    aria-label="Next month"
                                    className={navClassName}
                                >
                                    <ChevronRight className="rtl:rotate-180" />
                                </CalendarNext>
                            )}
                        </div>
                        {offset === 0 && children}
                        <CalendarGrid offset={offset} className={calendarGridClassName(size)}>
                            <CalendarWeekdays>
                                {(index) => (
                                    <CalendarWeekday
                                        index={index}
                                        className={calendarWeekdayClassName()}
                                    >
                                        {(state) => (
                                            <span className={calendarWeekdayInnerClassName(size)}>
                                                {state.label}
                                            </span>
                                        )}
                                    </CalendarWeekday>
                                )}
                            </CalendarWeekdays>
                            <CalendarWeeks>
                                {(cell) => (
                                    <CalendarDayPrimitive
                                        value={cell.date}
                                        className={(state) =>
                                            calendarDayClassName(dayLook(state, range))
                                        }
                                    >
                                        {(state) => {
                                            const look = dayLook(state, range);
                                            const dotted =
                                                state.today ||
                                                highlightedDates?.includes(state.date);
                                            return (
                                                <span
                                                    className={calendarDayInnerClassName(
                                                        size,
                                                        look,
                                                    )}
                                                >
                                                    {state.label}
                                                    {dotted && (
                                                        <span
                                                            aria-hidden="true"
                                                            className={calendarDayDotClassName(
                                                                look,
                                                            )}
                                                        />
                                                    )}
                                                </span>
                                            );
                                        }}
                                    </CalendarDayPrimitive>
                                )}
                            </CalendarWeeks>
                        </CalendarGrid>
                    </div>
                ))}
            </div>
        </CalendarPrimitive>
    );
}

function dayLook(state: CalendarDayState, range: boolean): CalendarDayLook {
    return {
        range,
        selected: state.selected,
        today: state.today,
        outside: state.outside,
        disabled: state.disabled,
        rangeStart: state.rangeStart,
        rangeEnd: state.rangeEnd,
        inRange: state.inRange,
    };
}

function firstDate(value: CalendarProps["value"]) {
    return Array.isArray(value) ? value[0] : (value ?? undefined);
}

export { Calendar };
export type { CalendarProps };
