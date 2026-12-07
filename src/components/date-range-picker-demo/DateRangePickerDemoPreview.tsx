import * as BaseDateRangePicker from "@registry/bases/base/ui/date-range-picker";
import * as UiSdkDateRangePicker from "@registry/bases/ui-sdk/ui/date-range-picker";
import type { DatePickerSize } from "@registry/styles/date-picker";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type DateRangePickerDemoPreviewProps = {
    base: ComponentBase;
    size: DatePickerSize;
    state: (typeof fieldDemoStates)[number];
};

function DateRangePickerDemoPreview({ base, size, state }: DateRangePickerDemoPreviewProps) {
    const { DateRangePicker } = base === "base" ? BaseDateRangePicker : UiSdkDateRangePicker;

    return (
        <DateRangePicker
            aria-label="Report period"
            size={size}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
        />
    );
}

export default DateRangePickerDemoPreview;
