import { numberInputOrientationNames, numberInputSizeNames } from "@registry/styles/number-input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import NumberInputDemoPreview from "@/components/number-input-demo/NumberInputDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/number-input")({
    component: NumberInputPage,
});

function NumberInputPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: numberInputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        steppers: { options: numberInputOrientationNames, initial: "vertical" },
    });

    return (
        <ComponentPage
            name="Number Input"
            description="Enters a number, such as a quantity or a price, and steps it with buttons or the keyboard."
            playground={playground}
        >
            <NumberInputDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
