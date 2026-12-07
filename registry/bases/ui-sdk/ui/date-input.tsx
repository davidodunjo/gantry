import {
    type DateInputProps,
    dateInputClassName,
    dateInputSegmentClassName,
    dateInputSegmentsClassName,
} from "@registry/styles/date-input";
import {
    DateInput as DateInputPrimitive,
    DateInputSegment,
    type DateInputSegmentType,
} from "@ui-sdk/react/date-input";
import { Calendar } from "@untitledui/icons";
import { cn } from "@/lib/utils";

const segmentPlaceholders: Partial<Record<DateInputSegmentType, string>> = {
    year: "yyyy",
    month: "mm",
    day: "dd",
};

function DateInput({
    size = "default",
    icon = false,
    className,
    "aria-invalid": invalid,
    ...props
}: DateInputProps) {
    return (
        <DateInputPrimitive
            data-size={size}
            aria-invalid={invalid || undefined}
            className={cn(dateInputClassName(size), className)}
            {...props}
        >
            {({ segments }) => (
                <>
                    {icon && <Calendar aria-hidden="true" />}
                    <span className={dateInputSegmentsClassName}>
                        {segments.map((segment) => (
                            <DateInputSegment
                                key={segment.key}
                                segment={segment}
                                placeholder={
                                    segment.editable ? segmentPlaceholders[segment.type] : undefined
                                }
                                className={dateInputSegmentClassName}
                            />
                        ))}
                    </span>
                </>
            )}
        </DateInputPrimitive>
    );
}

export { DateInput };
export type { DateInputProps };
