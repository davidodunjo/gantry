import * as BaseDateInput from "@registry/bases/base/ui/date-input";
import * as UiSdkDateInput from "@registry/bases/ui-sdk/ui/date-input";
import type { DateInputSize } from "@registry/styles/date-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { fieldDemoStates } from "@/configs/demoOptions";

export const dateInputDemoIcons = ["none", "leading"] as const;

type DateInputDemoPreviewProps = {
    base: ComponentBase;
    size: DateInputSize;
    state: (typeof fieldDemoStates)[number];
    icon: (typeof dateInputDemoIcons)[number];
};

function DateInputDemoPreview({ base, size, state, icon }: DateInputDemoPreviewProps) {
    const { DateInput } = base === "base" ? BaseDateInput : UiSdkDateInput;

    return (
        <DateInput
            aria-label="Start date"
            size={size}
            icon={icon === "leading"}
            disabled={state === "disabled"}
            aria-invalid={state === "invalid"}
            className="w-64 max-w-full"
        />
    );
}

export default DateInputDemoPreview;
