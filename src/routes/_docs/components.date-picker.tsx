import { datePickerSizeNames } from "@registry/styles/date-picker";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import DatePickerDemoPreview from "@/components/date-picker-demo/DatePickerDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/date-picker")({
    component: DatePickerPage,
});

function DatePickerPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: datePickerSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Date Picker"
            description="Picks one date from a calendar that opens under a button."
            playground={playground}
        >
            <DatePickerDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
