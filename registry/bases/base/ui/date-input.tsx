import {
    dateSegmentOrder,
    daysInMonth,
    isISODate,
    parseISODate,
    todayISO,
    toISODate,
} from "@registry/styles/calendar-dates";
import {
    type DateInputProps,
    dateInputClassName,
    dateInputSegmentClassName,
    dateInputSegmentsClassName,
} from "@registry/styles/date-input";
import { Calendar } from "@untitledui/icons";
import { type ChangeEvent, Fragment, type KeyboardEvent, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

function DateInput({
    size = "default",
    icon = false,
    className,
    disabled = false,
    readOnly = false,
    required,
    name,
    id,
    "aria-invalid": invalidProp,
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledBy,
    ...options
}: DateInputProps) {
    const field = useDateField(options);
    const invalid = invalidProp || field.outOfRange || undefined;

    return (
        <div
            role="group"
            id={id}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            data-slot="date-input"
            data-size={size}
            data-disabled={disabled || undefined}
            data-readonly={readOnly || undefined}
            data-invalid={invalid}
            data-empty={field.empty || undefined}
            className={cn(dateInputClassName(size), className)}
        >
            {icon && <Calendar aria-hidden="true" />}
            <span className={dateInputSegmentsClassName}>
                {field.segments.map((segment, index) => (
                    <Fragment key={segment.type}>
                        {index > 0 && (
                            <span
                                aria-hidden="true"
                                data-slot="date-input-segment"
                                data-type="literal"
                                className={dateInputSegmentClassName}
                            >
                                {field.separator}
                            </span>
                        )}
                        <input
                            ref={field.refs[segment.type]}
                            data-slot="date-input-segment"
                            data-type={segment.type}
                            data-empty={!segment.text || undefined}
                            aria-label={segment.label}
                            aria-valuemin={segment.min}
                            aria-valuemax={segment.max}
                            aria-valuenow={segment.text ? Number(segment.text) : undefined}
                            aria-invalid={invalid}
                            role="spinbutton"
                            inputMode="numeric"
                            autoComplete="off"
                            spellCheck={false}
                            disabled={disabled}
                            readOnly={readOnly}
                            required={required}
                            placeholder={segment.placeholder}
                            value={segment.text}
                            onFocus={field.onFocus}
                            onBlur={() => field.onBlur(segment.type)}
                            onKeyDown={(event) => field.onKeyDown(event, segment.type)}
                            onChange={(event) => field.onChange(event, segment.type)}
                            className={dateInputSegmentClassName}
                        />
                    </Fragment>
                ))}
            </span>
            {name && <input type="hidden" name={name} value={field.value ?? ""} />}
        </div>
    );
}

type SegmentType = "year" | "month" | "day";

type DateFieldOptions = Pick<
    DateInputProps,
    "value" | "defaultValue" | "onValueChange" | "min" | "max" | "locale"
>;

const segmentLabels: Record<SegmentType, string> = { year: "Year", month: "Month", day: "Day" };
const segmentPlaceholders: Record<SegmentType, string> = { year: "yyyy", month: "mm", day: "dd" };
const segmentLengths: Record<SegmentType, number> = { year: 4, month: 2, day: 2 };

type Texts = Record<SegmentType, string>;

const emptyTexts: Texts = { year: "", month: "", day: "" };

function textsFrom(value: string | null | undefined): Texts {
    if (!isISODate(value)) return emptyTexts;
    const [year, month, day] = value.split("-");
    return { year, month, day };
}

function valueFrom(texts: Texts) {
    if (!texts.year || !texts.month || !texts.day || texts.year.length < 4) return null;
    const value = toISODate(Number(texts.year), Number(texts.month), Number(texts.day));
    return isISODate(value) ? value : null;
}

function maxOf(type: SegmentType, texts: Texts) {
    if (type === "year") return 9999;
    if (type === "month") return 12;
    return texts.month ? daysInMonth(Number(texts.year) || 2000, Number(texts.month)) : 31;
}

function useDateField({
    value: valueProp,
    defaultValue,
    onValueChange,
    min,
    max,
    locale,
}: DateFieldOptions) {
    const [texts, setTexts] = useState<Texts>(() => textsFrom(valueProp ?? defaultValue));
    const latest = useRef(texts);
    const typed = useRef("");
    const emitted = useRef<string | null>(valueFrom(texts));
    const refs = {
        year: useRef<HTMLInputElement>(null),
        month: useRef<HTMLInputElement>(null),
        day: useRef<HTMLInputElement>(null),
    };
    const { order, separator } = dateSegmentOrder(locale);

    useEffect(() => {
        if (valueProp === undefined || valueProp === emitted.current) return;
        emitted.current = valueProp;
        latest.current = textsFrom(valueProp);
        setTexts(latest.current);
    }, [valueProp]);

    function update(change: Partial<Texts>) {
        const next = { ...latest.current, ...change };
        latest.current = next;
        setTexts(next);
        const value = valueFrom(next);
        if (value !== emitted.current) {
            emitted.current = value;
            onValueChange?.(value);
        }
    }

    function focusPart(type: SegmentType) {
        const keep = typed.current;
        refs[type].current?.focus();
        typed.current = keep;
    }

    function move(type: SegmentType, by: number) {
        const next = order[order.indexOf(type) + by];
        if (next) focusPart(next);
    }

    function typeDigits(start: SegmentType, digits: string) {
        let type = start;
        for (const digit of digits) {
            const length = segmentLengths[type];
            const max = maxOf(type, latest.current);
            let buffer = (typed.current + digit).slice(-length);
            if (type !== "year" && Number(buffer) > max) buffer = digit;
            const done = buffer.length === length || Number(buffer) * 10 > max;
            update({ [type]: done ? buffer.padStart(length, "0") : buffer });
            typed.current = done ? "" : buffer;
            const following = order[order.indexOf(type) + 1];
            if (done && following) type = following;
        }
        if (type !== start) focusPart(type);
    }

    function step(type: SegmentType, by: number) {
        const text = latest.current[type];
        const max = maxOf(type, latest.current);
        const current = text ? Number(text) : parseISODate(todayISO())[type] - by;
        const next = ((((current - 1 + by) % max) + max) % max) + 1;
        typed.current = "";
        update({ [type]: String(next).padStart(segmentLengths[type], "0") });
    }

    function onKeyDown(event: KeyboardEvent<HTMLInputElement>, type: SegmentType) {
        const big = type === "year" ? 5 : type === "month" ? 3 : 7;
        const forward = getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1;
        const actions: Record<string, () => void> = {
            ArrowUp: () => step(type, 1),
            ArrowDown: () => step(type, -1),
            PageUp: () => step(type, big),
            PageDown: () => step(type, -big),
            ArrowLeft: () => move(type, -forward),
            ArrowRight: () => move(type, forward),
            Backspace: () => {
                const text = latest.current[type];
                if (!text) return move(type, -1);
                typed.current = text.slice(0, -1).replace(/^0+/, "");
                update({ [type]: typed.current });
            },
            Delete: () => {
                typed.current = "";
                update({ [type]: "" });
            },
        };
        const action = actions[event.key];
        if (!action || event.currentTarget.readOnly) return;
        event.preventDefault();
        action();
    }

    function onChange(event: ChangeEvent<HTMLInputElement>, type: SegmentType) {
        const text = latest.current[type];
        const value = event.target.value;
        const inserted = value.startsWith(text) ? value.slice(text.length) : value;
        const digits = inserted.replace(/\D/g, "");
        if (digits) typeDigits(type, digits);
    }

    const value = valueFrom(texts);

    return {
        value,
        empty: !texts.year && !texts.month && !texts.day,
        outOfRange: !!value && ((!!min && value < min) || (!!max && value > max)),
        separator,
        refs,
        segments: order.map((type) => ({
            type,
            text: texts[type],
            label: segmentLabels[type],
            placeholder: segmentPlaceholders[type],
            min: 1,
            max: maxOf(type, texts),
        })),
        onFocus: () => {
            typed.current = "";
        },
        onBlur: (type: SegmentType) => {
            const text = latest.current[type];
            if (type !== "year" && text && text.length < segmentLengths[type]) {
                update({ [type]: text.padStart(segmentLengths[type], "0") });
            }
        },
        onKeyDown,
        onChange,
    };
}

export { DateInput };
export type { DateInputProps };
