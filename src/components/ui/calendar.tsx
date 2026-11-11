import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "@untitledui/icons";
import { cn } from "cn";
import { type ComponentProps, useEffect, useRef } from "react";
import { type DayButton, DayPicker, getDefaultClassNames, type Locale } from "react-day-picker";
import { Button, buttonVariants } from "@/components/ui/button";

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    captionLayout = "label",
    buttonVariant = "ghost",
    animate = true,
    locale,
    formatters,
    components,
    ...props
}: ComponentProps<typeof DayPicker> & {
    buttonVariant?: ComponentProps<typeof Button>["variant"];
}) {
    const defaultClassNames = getDefaultClassNames();

    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            animate={animate}
            className={cn(
                "group/calendar [--cell-size:--spacing(10)] rtl:**:[.rdp-button\\_next>svg]:rotate-180 rtl:**:[.rdp-button\\_previous>svg]:rotate-180",
                className,
            )}
            captionLayout={captionLayout}
            locale={locale}
            formatters={{
                formatMonthDropdown: (date) =>
                    date.toLocaleString(locale?.code, { month: "short" }),
                formatWeekdayName: (date) =>
                    date.toLocaleString(locale?.code, { weekday: "short" }).slice(0, 2),
                ...formatters,
            }}
            classNames={{
                root: cn("w-fit", defaultClassNames.root),
                months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
                month: cn("flex w-full flex-col gap-3 overflow-hidden", defaultClassNames.month),
                nav: cn(
                    "pointer-events-none absolute inset-x-0 top-0 z-10 flex w-full items-center justify-between",
                    defaultClassNames.nav,
                ),
                button_previous: cn(
                    buttonVariants({ variant: buttonVariant }),
                    "pointer-events-auto size-8 p-0 select-none aria-disabled:opacity-50",
                    defaultClassNames.button_previous,
                ),
                button_next: cn(
                    buttonVariants({ variant: buttonVariant }),
                    "pointer-events-auto size-8 p-0 select-none aria-disabled:opacity-50",
                    defaultClassNames.button_next,
                ),
                month_caption: cn(
                    "flex h-8 w-full items-center justify-center px-8",
                    defaultClassNames.month_caption,
                ),
                dropdowns: cn(
                    "flex h-8 w-full items-center justify-center gap-1.5 text-sm font-medium",
                    defaultClassNames.dropdowns,
                ),
                dropdown_root: cn(
                    "relative rounded-md ring-1 ring-input ring-inset has-focus:ring-2 has-focus:ring-ring",
                    defaultClassNames.dropdown_root,
                ),
                dropdown: cn("absolute inset-0 bg-popover opacity-0", defaultClassNames.dropdown),
                caption_label: cn(
                    "text-sm font-medium text-foreground/80 select-none",
                    captionLayout !== "label" &&
                        "flex h-7 items-center gap-1 rounded-md ps-2 pe-1 [&>svg]:size-3.5 [&>svg]:text-foreground/40",
                    defaultClassNames.caption_label,
                ),
                month_grid: cn("w-full border-collapse", defaultClassNames.month_grid),
                weekdays: cn("flex", defaultClassNames.weekdays),
                weekday: cn(
                    "flex size-(--cell-size) items-center justify-center text-sm font-medium text-foreground/80 select-none",
                    defaultClassNames.weekday,
                ),
                week: cn("mt-1 flex w-full", defaultClassNames.week),
                week_number_header: cn(
                    "w-(--cell-size) select-none",
                    defaultClassNames.week_number_header,
                ),
                week_number: cn(
                    "text-xs text-muted-foreground select-none",
                    defaultClassNames.week_number,
                ),
                day: cn(
                    "group/day relative size-(--cell-size) p-0 text-center select-none",
                    defaultClassNames.day,
                ),
                range_start: cn("rounded-s-full bg-secondary", defaultClassNames.range_start),
                range_middle: cn("rounded-none bg-secondary", defaultClassNames.range_middle),
                range_end: cn("rounded-e-full bg-secondary", defaultClassNames.range_end),
                today: cn(defaultClassNames.today),
                outside: cn("opacity-50", defaultClassNames.outside),
                disabled: cn("opacity-50", defaultClassNames.disabled),
                hidden: cn("invisible", defaultClassNames.hidden),
                weeks_before_enter: "animate-calendar-in-left",
                weeks_before_exit: "animate-calendar-out-left",
                weeks_after_enter: "animate-calendar-in-right",
                weeks_after_exit: "animate-calendar-out-right",
                caption_before_enter: "animate-calendar-fade-in",
                caption_before_exit: "animate-calendar-fade-out",
                caption_after_enter: "animate-calendar-fade-in",
                caption_after_exit: "animate-calendar-fade-out",
                ...classNames,
            }}
            components={{
                Root: ({ className, rootRef, ...props }) => (
                    <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />
                ),
                Chevron: ({ className, orientation, ...props }) => {
                    const Icon = {
                        left: ChevronLeft,
                        right: ChevronRight,
                        up: ChevronUp,
                        down: ChevronDown,
                    }[orientation ?? "right"];
                    return <Icon className={cn("size-5", className)} {...props} />;
                },
                DayButton: ({ ...props }) => <CalendarDayButton locale={locale} {...props} />,
                WeekNumber: ({ children, ...props }) => (
                    <td {...props}>
                        <div className="flex size-(--cell-size) items-center justify-center text-center">
                            {children}
                        </div>
                    </td>
                ),
                ...components,
            }}
            {...props}
        />
    );
}

function CalendarDayButton({
    className,
    day,
    modifiers,
    locale,
    ...props
}: ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
    const defaultClassNames = getDefaultClassNames();
    const ref = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (modifiers.focused) ref.current?.focus();
    }, [modifiers.focused]);

    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            data-day={day.date.toLocaleDateString(locale?.code)}
            data-today={modifiers.today || undefined}
            data-selected={
                (modifiers.selected &&
                    !modifiers.range_start &&
                    !modifiers.range_end &&
                    !modifiers.range_middle) ||
                undefined
            }
            data-range-start={modifiers.range_start || undefined}
            data-range-end={modifiers.range_end || undefined}
            data-range-middle={modifiers.range_middle || undefined}
            className={cn(
                "relative isolate size-(--cell-size) rounded-full font-normal text-foreground/80 hover:bg-accent hover:text-foreground active:not-aria-[haspopup]:scale-100",
                "data-today:bg-secondary data-today:font-medium data-today:after:absolute data-today:after:bottom-1 data-today:after:left-1/2 data-today:after:size-1 data-today:after:-translate-x-1/2 data-today:after:rounded-full data-today:after:bg-primary",
                "data-range-middle:rounded-none data-range-middle:bg-transparent! data-range-middle:font-medium data-range-middle:text-foreground",
                "data-range-end:bg-primary! data-range-end:font-medium data-range-end:text-primary-foreground data-range-end:after:bg-primary-foreground! data-range-end:hover:bg-primary/90",
                "data-range-start:bg-primary! data-range-start:font-medium data-range-start:text-primary-foreground data-range-start:after:bg-primary-foreground! data-range-start:hover:bg-primary/90",
                "data-selected:bg-primary! data-selected:font-medium data-selected:text-primary-foreground data-selected:after:bg-primary-foreground! data-selected:hover:bg-primary/90",
                defaultClassNames.day,
                className,
            )}
            {...props}
        />
    );
}

export { Calendar, CalendarDayButton };
