import * as BaseCalendar from "@registry/bases/base/ui/calendar";
import * as UiSdkCalendar from "@registry/bases/ui-sdk/ui/calendar";
import type { CalendarSize } from "@registry/styles/calendar";
import type { ComponentBase } from "@/configs/componentBases";
import type { disabledDemoStates } from "@/configs/demoOptions";

export const calendarDemoModes = ["single", "range", "multiple"] as const;

type CalendarDemoPreviewProps = {
    base: ComponentBase;
    size: CalendarSize;
    state: (typeof disabledDemoStates)[number];
    mode: (typeof calendarDemoModes)[number];
};

function CalendarDemoPreview({ base, size, state, mode }: CalendarDemoPreviewProps) {
    const { Calendar } = base === "base" ? BaseCalendar : UiSdkCalendar;
    const isDisabled = state === "disabled";

    return (
        <>
            <Calendar
                mode={mode}
                size={size}
                disabled={isDisabled}
                numberOfMonths={mode === "range" ? 2 : 1}
                className="max-md:hidden"
            />
            <Calendar mode={mode} size={size} disabled={isDisabled} className="md:hidden" />
        </>
    );
}

export default CalendarDemoPreview;
