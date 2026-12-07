import type { CalendarProps, CalendarSize } from "@registry/styles/calendar";
import { calendarToolbarClassName } from "@registry/styles/calendar";
import {
    addMonths,
    formatDate,
    isISODate,
    rangePresets,
    todayISO,
} from "@registry/styles/calendar-dates";
import type { DateInputProps } from "@registry/styles/date-input";
import {
    type DatePickerProps,
    type DatePickerSize,
    type DateRangePickerProps,
    datePickerBodyClassName,
    datePickerContentClassName,
    datePickerFooterClassName,
    datePickerFooterFieldClassName,
    datePickerFooterFieldsClassName,
    datePickerMainClassName,
    datePickerMobileFieldsClassName,
    datePickerMobilePresetsClassName,
    datePickerPlaceholderClassName,
    datePickerPresetClassName,
    datePickerPresetsClassName,
    datePickerTriggerValueClassName,
} from "@registry/styles/date-picker";
import { Calendar as CalendarIcon, Check } from "@untitledui/icons";
import {
    type ComponentType,
    type ReactElement,
    type ReactNode,
    useState,
    useSyncExternalStore,
} from "react";

type ButtonPartProps = {
    variant?: "default" | "outline" | "ghost" | "link";
    size?: "xs" | "default" | "md" | "lg";
    disabled?: boolean;
    className?: string;
    onClick?: () => void;
    children?: ReactNode;
    "aria-label"?: string;
    "aria-invalid"?: boolean;
    id?: string;
};

export type DatePickerParts = {
    Popover: ComponentType<{
        open: boolean;
        onOpenChange: (open: boolean) => void;
        children: ReactNode;
    }>;
    PopoverTrigger: ComponentType<{ render: ReactElement; children: ReactNode }>;
    PopoverContent: ComponentType<{
        align?: "start" | "center" | "end";
        sideOffset?: number;
        className?: string;
        "aria-label"?: string;
        children: ReactNode;
    }>;
    Button: ComponentType<ButtonPartProps>;
    Calendar: ComponentType<CalendarProps>;
    DateInput: ComponentType<DateInputProps>;
};

const triggerSizes: Record<DatePickerSize, ButtonPartProps["size"]> = {
    default: "default",
    md: "md",
    lg: "lg",
};

const calendarSizes: Record<DatePickerSize, CalendarSize> = {
    default: "default",
    md: "md",
    lg: "md",
};

function useControllable<Value>(
    value: Value | undefined,
    defaultValue: Value,
    onChange?: (value: Value) => void,
) {
    const [own, setOwn] = useState(defaultValue);
    const current = value === undefined ? own : value;
    const set = (next: Value) => {
        if (value === undefined) setOwn(next);
        onChange?.(next);
    };
    return [current, set] as const;
}

const wideScreenQuery = "(min-width: 768px)";

const mobilePresetLabels = ["Last week", "Last month", "Last year"];

function monthOf(date: string) {
    return date.slice(0, 7);
}

function useWideScreen() {
    return useSyncExternalStore(
        (onChange) => {
            const query = window.matchMedia(wideScreenQuery);
            query.addEventListener("change", onChange);
            return () => query.removeEventListener("change", onChange);
        },
        () => window.matchMedia(wideScreenQuery).matches,
        () => true,
    );
}

function TriggerIcon() {
    return <CalendarIcon data-icon="inline-start" aria-hidden="true" />;
}

export function createDatePicker({
    Popover,
    PopoverTrigger,
    PopoverContent,
    Button,
    Calendar,
    DateInput,
}: DatePickerParts) {
    function DatePicker({
        value: valueProp,
        defaultValue = null,
        onValueChange,
        placeholder = "Select date",
        size = "default",
        align = "end",
        min,
        max,
        unavailable,
        disabled,
        locale,
        weekStartsOn,
        className,
        id,
        "aria-label": ariaLabel,
        "aria-invalid": invalid,
    }: DatePickerProps) {
        const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
        const [open, setOpen] = useState(false);
        const [draft, setDraft] = useState<string | null>(value);
        const [month, setMonth] = useState(() => monthOf(value ?? todayISO()));

        function openChange(next: boolean) {
            if (next) {
                setDraft(value);
                setMonth(monthOf(value ?? todayISO()));
            }
            setOpen(next);
        }

        function pick(next: string | null) {
            setDraft(next);
            if (next) setMonth(monthOf(next));
        }

        return (
            <Popover open={open} onOpenChange={openChange}>
                <PopoverTrigger
                    render={
                        <Button
                            variant="outline"
                            size={triggerSizes[size]}
                            disabled={disabled}
                            className={className}
                            id={id}
                            aria-label={ariaLabel}
                            aria-invalid={invalid}
                        />
                    }
                >
                    <TriggerIcon />
                    <span
                        className={
                            value ? datePickerTriggerValueClassName : datePickerPlaceholderClassName
                        }
                    >
                        {value ? formatDate(value, locale) : placeholder}
                    </span>
                </PopoverTrigger>
                <PopoverContent
                    align={align}
                    sideOffset={8}
                    aria-label={ariaLabel ?? "Date picker"}
                    className={`${datePickerContentClassName} flex-col`}
                >
                    <div className={datePickerBodyClassName}>
                        <Calendar
                            value={draft}
                            onValueChange={(next) => pick(typeof next === "string" ? next : null)}
                            month={month}
                            onMonthChange={setMonth}
                            min={min}
                            max={max}
                            unavailable={unavailable}
                            locale={locale}
                            weekStartsOn={weekStartsOn}
                            size={calendarSizes[size]}
                        >
                            <div className={calendarToolbarClassName}>
                                <DateInput
                                    aria-label="Date"
                                    value={draft}
                                    onValueChange={(next) => next && pick(next)}
                                    min={min}
                                    max={max}
                                    locale={locale}
                                    className="flex-1"
                                />
                                <Button variant="outline" onClick={() => pick(todayISO())}>
                                    Today
                                </Button>
                            </div>
                        </Calendar>
                    </div>
                    <div className={datePickerFooterClassName}>
                        <Button variant="outline" size="xs" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button
                            size="xs"
                            onClick={() => {
                                setValue(draft);
                                setOpen(false);
                            }}
                        >
                            Apply
                        </Button>
                    </div>
                </PopoverContent>
            </Popover>
        );
    }

    return DatePicker;
}

export function createDateRangePicker({
    Popover,
    PopoverTrigger,
    PopoverContent,
    Button,
    Calendar,
    DateInput,
}: DatePickerParts) {
    function DateRangePicker({
        value: valueProp,
        defaultValue = null,
        onValueChange,
        placeholder = "Select dates",
        size = "default",
        align = "end",
        min,
        max,
        unavailable,
        disabled,
        locale,
        weekStartsOn = 0,
        className,
        id,
        "aria-label": ariaLabel,
        "aria-invalid": invalid,
    }: DateRangePickerProps) {
        const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange);
        const [open, setOpen] = useState(false);
        const [start, setStart] = useState<string | null>(value?.[0] ?? null);
        const [end, setEnd] = useState<string | null>(value?.[1] ?? null);
        const [month, setMonth] = useState(() => monthOf(value?.[0] ?? todayISO()));
        const wide = useWideScreen();
        const today = todayISO();
        const presets = rangePresets(today, weekStartsOn);
        const draft: [string, string] | null =
            start && end ? (start <= end ? [start, end] : [end, start]) : null;

        function openChange(next: boolean) {
            if (next) {
                setStart(value?.[0] ?? null);
                setEnd(value?.[1] ?? null);
                setMonth(monthOf(value?.[0] ?? today));
            }
            setOpen(next);
        }

        function pickRange(next: [string, string]) {
            setStart(next[0]);
            setEnd(next[1]);
            setMonth(monthOf(next[0]));
        }

        function showDate(date: string) {
            const first = `${month}-01`;
            const last = addMonths(first, wide ? 2 : 1);
            if (date < first || date >= last) setMonth(monthOf(date));
        }

        function typeDate(setDate: (date: string | null) => void, next: string | null) {
            setDate(next);
            if (isISODate(next)) showDate(next);
        }

        const isPreset = (preset: [string, string]) =>
            draft?.[0] === preset[0] && draft?.[1] === preset[1];

        const fields = (
            <>
                <DateInput
                    aria-label="Start date"
                    value={start}
                    onValueChange={(next) => typeDate(setStart, next)}
                    min={min}
                    max={max}
                    locale={locale}
                    className={datePickerFooterFieldClassName}
                />
                <span aria-hidden="true">–</span>
                <DateInput
                    aria-label="End date"
                    value={end}
                    onValueChange={(next) => typeDate(setEnd, next)}
                    min={min}
                    max={max}
                    locale={locale}
                    className={datePickerFooterFieldClassName}
                />
            </>
        );

        return (
            <Popover open={open} onOpenChange={openChange}>
                <PopoverTrigger
                    render={
                        <Button
                            variant="outline"
                            size={triggerSizes[size]}
                            disabled={disabled}
                            className={className}
                            id={id}
                            aria-label={ariaLabel}
                            aria-invalid={invalid}
                        />
                    }
                >
                    <TriggerIcon />
                    {value ? (
                        <span className={datePickerTriggerValueClassName}>
                            {formatDate(value[0], locale)} – {formatDate(value[1], locale)}
                        </span>
                    ) : (
                        <span className={datePickerPlaceholderClassName}>{placeholder}</span>
                    )}
                </PopoverTrigger>
                <PopoverContent
                    align={align}
                    sideOffset={8}
                    aria-label={ariaLabel ?? "Date range picker"}
                    className={datePickerContentClassName}
                >
                    <div className={datePickerPresetsClassName}>
                        {presets.map((preset) => (
                            <button
                                key={preset.label}
                                type="button"
                                aria-pressed={isPreset(preset.value)}
                                className={datePickerPresetClassName}
                                onClick={() => pickRange(preset.value)}
                            >
                                {preset.label}
                                {isPreset(preset.value) && <Check aria-hidden="true" />}
                            </button>
                        ))}
                    </div>
                    <div className={datePickerMainClassName}>
                        <div className={datePickerBodyClassName}>
                            <Calendar
                                mode="range"
                                value={draft}
                                onValueChange={(next) => {
                                    const range = Array.isArray(next) ? next : null;
                                    setStart(range?.[0] ?? null);
                                    setEnd(range?.[1] ?? null);
                                }}
                                month={month}
                                onMonthChange={setMonth}
                                numberOfMonths={wide ? 2 : 1}
                                min={min}
                                max={max}
                                unavailable={unavailable}
                                locale={locale}
                                weekStartsOn={weekStartsOn}
                                size={calendarSizes[size]}
                            >
                                <div className={datePickerMobileFieldsClassName}>{fields}</div>
                                <div className={datePickerMobilePresetsClassName}>
                                    {presets
                                        .filter((preset) =>
                                            mobilePresetLabels.includes(preset.label),
                                        )
                                        .map((preset) => (
                                            <Button
                                                key={preset.label}
                                                variant="link"
                                                size="xs"
                                                className="h-auto px-0"
                                                onClick={() => pickRange(preset.value)}
                                            >
                                                {preset.label}
                                            </Button>
                                        ))}
                                </div>
                            </Calendar>
                        </div>
                        <div className={datePickerFooterClassName}>
                            <div className={datePickerFooterFieldsClassName}>{fields}</div>
                            <Button variant="outline" size="xs" onClick={() => setOpen(false)}>
                                Cancel
                            </Button>
                            <Button
                                size="xs"
                                disabled={!draft && !!(start || end)}
                                onClick={() => {
                                    setValue(draft);
                                    setOpen(false);
                                }}
                            >
                                Apply
                            </Button>
                        </div>
                    </div>
                </PopoverContent>
            </Popover>
        );
    }

    return DateRangePicker;
}
