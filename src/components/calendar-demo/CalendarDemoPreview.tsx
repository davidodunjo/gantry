import { Calendar as BaseCalendar } from "@registry/bases/base/ui/calendar";
import { Calendar as UiSdkCalendar } from "@registry/bases/ui-sdk/ui/calendar";
import type { CalendarSize } from "@registry/styles/calendar";
import type { ComponentBase } from "@/configs/componentBases";
import type { OptionDemo } from "@/hooks/useOptionDemo";

export const calendarDemoModes = ["single", "range", "multiple"] as const;

export type CalendarDemoMode = (typeof calendarDemoModes)[number];

type CalendarDemoPreviewProps = {
    demo: OptionDemo<CalendarSize, CalendarDemoMode>;
    base: ComponentBase;
};

// Two months for a range on wider screens, as Untitled's range calendar shows them.
function CalendarDemoPreview({ demo, base }: CalendarDemoPreviewProps) {
    const Calendar = base === "base" ? BaseCalendar : UiSdkCalendar;
    const range = demo.option === "range";

    return (
        <>
            <Calendar
                key={demo.option}
                mode={demo.option}
                size={demo.size}
                disabled={demo.state === "disabled"}
                numberOfMonths={range ? 2 : 1}
                className="max-md:hidden"
            />
            <Calendar
                key={`${demo.option}-phone`}
                mode={demo.option}
                size={demo.size}
                disabled={demo.state === "disabled"}
                className="md:hidden"
            />
        </>
    );
}

export default CalendarDemoPreview;
