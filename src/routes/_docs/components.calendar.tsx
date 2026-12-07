import { calendarSizeNames } from "@registry/styles/calendar";
import { createFileRoute } from "@tanstack/react-router";
import CalendarDemoPreview, {
    calendarDemoModes,
} from "@/components/calendar-demo/CalendarDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/calendar")({ component: CalendarPage });

function CalendarPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: calendarSizeNames, initial: "default" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
        mode: { options: calendarDemoModes, initial: "single" },
    });

    return (
        <ComponentPage
            name="Calendar"
            description="Picks a date, several dates or a range from a month grid that stays on the page."
            playground={playground}
        >
            <CalendarDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
