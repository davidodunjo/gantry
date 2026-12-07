import { Button } from "@registry/bases/ui-sdk/ui/button";
import { Calendar } from "@registry/bases/ui-sdk/ui/calendar";
import { DateInput } from "@registry/bases/ui-sdk/ui/date-input";
import { Popover, PopoverContent, PopoverTrigger } from "@registry/bases/ui-sdk/ui/popover";
import type { DatePickerProps } from "@registry/styles/date-picker";
import { createDatePicker } from "@registry/styles/date-picker-parts";

// An outline button that opens a calendar with a date field and a Today button. Apply commits.
const DatePicker = createDatePicker({
    Popover,
    PopoverTrigger,
    PopoverContent,
    Button,
    Calendar,
    DateInput,
});

export { DatePicker };
export type { DatePickerProps };
