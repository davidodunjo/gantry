import { checkboxSizeNames } from "@registry/styles/checkbox";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import RadioGroupDemoPreview from "@/components/radio-group-demo/RadioGroupDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/radio-group")({
    component: RadioGroupPage,
});

function RadioGroupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: checkboxSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Radio Group"
            description="Picks one option from a short list."
            playground={playground}
        >
            <RadioGroupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
