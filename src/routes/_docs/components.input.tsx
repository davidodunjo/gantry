import { type InputSize, inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import InputDemoPreview from "@/components/input-demo/InputDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/input")({
    validateSearch: validateBaseSearch,
    component: InputPage,
});

function InputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<InputSize>("default");

    return (
        <ComponentPage
            name="Input"
            description="Enters a single line of text, such as a name, an email address or a search."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}`}
                controls={<FieldDemoControls demo={demo} sizes={inputSizeNames} />}
            >
                <InputDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
