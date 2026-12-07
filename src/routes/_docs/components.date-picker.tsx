import { type DatePickerSize, datePickerSizeNames } from "@registry/styles/date-picker";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import DatePickerDemoPreview from "@/components/date-picker-demo/DatePickerDemoPreview";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/date-picker")({
    validateSearch: validateBaseSearch,
    component: DatePickerPage,
});

function DatePickerPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<DatePickerSize>("default");

    return (
        <ComponentPage
            name="Date Picker"
            description="Picks one date from a calendar that opens under a button."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={datePickerSizeNames} />}
            >
                <DatePickerDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
