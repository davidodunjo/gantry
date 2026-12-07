import { type DateInputSize, dateInputSizeNames } from "@registry/styles/date-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import DateInputDemoPreview, {
    type DateInputDemoIcon,
    dateInputDemoIcons,
} from "@/components/date-input-demo/DateInputDemoPreview";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import { validateBaseSearch } from "@/configs/componentBases";
import { useOptionDemo } from "@/hooks/useOptionDemo";

export const Route = createFileRoute("/_docs/components/date-input")({
    validateSearch: validateBaseSearch,
    component: DateInputPage,
});

function DateInputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useOptionDemo<DateInputSize, DateInputDemoIcon>("default", "none");

    return (
        <ComponentPage
            name="Date Input"
            description="Types a date one part at a time, in the order the reader's language writes it."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={dateInputSizeNames}>
                        <PlaygroundControl
                            label="Icon"
                            options={dateInputDemoIcons}
                            value={demo.option}
                            onChange={demo.setOption}
                        />
                    </FieldDemoControls>
                }
            >
                <DateInputDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
