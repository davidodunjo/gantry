import { DateInput as BaseDateInput } from "@registry/bases/base/ui/date-input";
import { DateInput as UiSdkDateInput } from "@registry/bases/ui-sdk/ui/date-input";
import type { DateInputSize } from "@registry/styles/date-input";
import type { ComponentBase } from "@/configs/componentBases";
import type { OptionDemo } from "@/hooks/useOptionDemo";

export const dateInputDemoIcons = ["none", "leading"] as const;

export type DateInputDemoIcon = (typeof dateInputDemoIcons)[number];

type DateInputDemoPreviewProps = {
    demo: OptionDemo<DateInputSize, DateInputDemoIcon>;
    base: ComponentBase;
};

function DateInputDemoPreview({ demo, base }: DateInputDemoPreviewProps) {
    const DateInput = base === "base" ? BaseDateInput : UiSdkDateInput;

    return (
        <DateInput
            aria-label="Start date"
            size={demo.size}
            icon={demo.option === "leading"}
            disabled={demo.state === "disabled"}
            aria-invalid={demo.state === "invalid"}
            className="w-64 max-w-full"
        />
    );
}

export default DateInputDemoPreview;
