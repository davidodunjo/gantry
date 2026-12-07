import { DateRangePicker as BaseDateRangePicker } from "@registry/bases/base/ui/date-range-picker";
import { DateRangePicker as UiSdkDateRangePicker } from "@registry/bases/ui-sdk/ui/date-range-picker";
import type { DatePickerSize } from "@registry/styles/date-picker";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type DateRangePickerDemoPreviewProps = { demo: FieldDemo<DatePickerSize>; base: ComponentBase };

function DateRangePickerDemoPreview({ demo, base }: DateRangePickerDemoPreviewProps) {
    const DateRangePicker = base === "base" ? BaseDateRangePicker : UiSdkDateRangePicker;

    return (
        <DateRangePicker
            aria-label="Report period"
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
        />
    );
}

export default DateRangePickerDemoPreview;
