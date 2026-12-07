import {
    type NumberInputOrientation,
    type NumberInputSize,
    numberInputOrientationNames,
    numberInputSizeNames,
} from "@registry/styles/number-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import NumberInputDemoPreview from "@/components/number-input-demo/NumberInputDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useOptionDemo } from "@/hooks/useOptionDemo";

export const Route = createFileRoute("/_docs/components/number-input")({
    validateSearch: validateBaseSearch,
    component: NumberInputPage,
});

function NumberInputPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useOptionDemo<NumberInputSize, NumberInputOrientation>("default", "vertical");

    return (
        <ComponentPage
            name="Number Input"
            description="Enters a number, such as a quantity or a price, and steps it with buttons or the keyboard."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${demo.option}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={numberInputSizeNames}>
                        <PlaygroundControl
                            label="Steppers"
                            options={numberInputOrientationNames}
                            value={demo.option}
                            onChange={demo.setOption}
                        />
                    </FieldDemoControls>
                }
            >
                <NumberInputDemoPreview demo={demo} base={base} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
