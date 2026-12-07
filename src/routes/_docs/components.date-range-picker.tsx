import { datePickerSizeNames } from "@registry/styles/date-picker";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DateRangePickerDemoPreview from "@/components/date-range-picker-demo/DateRangePickerDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/date-range-picker")({
    component: DateRangePickerPage,
});

function DateRangePickerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: datePickerSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Date Range Picker"
            description="Picks a start and end date from presets and a two-month calendar."
            playground={playground}
        >
            <DateRangePickerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
