import { type DatePickerSize, datePickerSizeNames } from "@registry/styles/date-picker";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import DateRangePickerDemoPreview from "@/components/date-range-picker-demo/DateRangePickerDemoPreview";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/date-range-picker")({
    validateSearch: validateBaseSearch,
    component: DateRangePickerPage,
});

function DateRangePickerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<DatePickerSize>("default");

    return (
        <ComponentPage
            name="Date Range Picker"
            description="Picks a start and end date from presets and a two-month calendar."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={datePickerSizeNames} />}
            >
                <DateRangePickerDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
