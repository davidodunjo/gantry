import { DatePicker as BaseDatePicker } from "@registry/bases/base/ui/date-picker";
import { DatePicker as UiSdkDatePicker } from "@registry/bases/ui-sdk/ui/date-picker";
import type { DatePickerSize } from "@registry/styles/date-picker";
import type { ComponentBase } from "@/configs/componentBases";
import type { FieldDemo } from "@/hooks/useFieldDemo";

type DatePickerDemoPreviewProps = { demo: FieldDemo<DatePickerSize>; base: ComponentBase };

function DatePickerDemoPreview({ demo, base }: DatePickerDemoPreviewProps) {
    const DatePicker = base === "base" ? BaseDatePicker : UiSdkDatePicker;

    return (
        <DatePicker
            aria-label="Due date"
            size={demo.size}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
        />
    );
}

export default DatePickerDemoPreview;
