import { type CalendarSize, calendarSizeNames } from "@registry/styles/calendar";
import { createFileRoute } from "@tanstack/react-router";
import CalendarDemoPreview, {
    type CalendarDemoMode,
    calendarDemoModes,
} from "@/components/calendar-demo/CalendarDemoPreview";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useOptionDemo } from "@/hooks/useOptionDemo";

export const Route = createFileRoute("/_docs/components/calendar")({
    validateSearch: validateBaseSearch,
    component: CalendarPage,
});

function CalendarPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useOptionDemo<CalendarSize, CalendarDemoMode>("default", "single");

    return (
        <ComponentPage
            name="Calendar"
            description="Picks a date, several dates or a range from a month grid that stays on the page."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${demo.option}`}
                controls={
                    <FieldDemoControls
                        demo={demo}
                        sizes={calendarSizeNames}
                        states={["idle", "disabled"]}
                    >
                        <PlaygroundControl
                            label="Mode"
                            options={calendarDemoModes}
                            value={demo.option}
                            onChange={demo.setOption}
                        />
                    </FieldDemoControls>
                }
            >
                <CalendarDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
