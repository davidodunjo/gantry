import { Button } from "@registry/bases/base/ui/button";
import { Calendar } from "@registry/bases/base/ui/calendar";
import { DateInput } from "@registry/bases/base/ui/date-input";
import { Popover, PopoverContent, PopoverTrigger } from "@registry/bases/base/ui/popover";
import type { DateRangePickerProps } from "@registry/styles/date-picker";
import { createDateRangePicker } from "@registry/styles/date-picker-parts";

// An outline button that opens presets, a two-month range calendar and start and end date fields.
const DateRangePicker = createDateRangePicker({
    Popover,
    PopoverTrigger,
    PopoverContent,
    Button,
    Calendar,
    DateInput,
});

export { DateRangePicker };
export type { DateRangePickerProps };
