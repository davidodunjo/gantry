import * as BaseDatePicker from "@registry/bases/base/ui/date-picker";
import * as UiSdkDatePicker from "@registry/bases/ui-sdk/ui/date-picker";
import type { DatePickerSize } from "@registry/styles/date-picker";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

type DatePickerDemoPreviewProps = {
    base: ComponentBase;
    size: DatePickerSize;
    state: (typeof fieldDemoStates)[number];
};

function DatePickerDemoPreview({ base, size, state }: DatePickerDemoPreviewProps) {
    const { DatePicker } = base === "base" ? BaseDatePicker : UiSdkDatePicker;

    return (
        <DatePicker
            aria-label="Due date"
            size={size}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
        />
    );
}

export default DatePickerDemoPreview;
