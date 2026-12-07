import {
    type DateInputProps,
    dateInputClassName,
    dateInputSegmentClassName,
    dateInputSegmentsClassName,
} from "@registry/styles/date-input";
import { DateInput as DateInputPrimitive, DateInputSegment } from "@ui-sdk/react/date-input";
import { Calendar } from "@untitledui/icons";
import { cn } from "@/lib/utils";

// Untitled's placeholders, shown uppercase, in place of UI SDK's dashes.
const placeholders = { year: "yyyy", month: "mm", day: "dd" };

// UI SDK's segmented date field: one small input per part, in the locale's order.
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
                                    segment.editable
                                        ? placeholders[segment.type as keyof typeof placeholders]
                                        : undefined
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
