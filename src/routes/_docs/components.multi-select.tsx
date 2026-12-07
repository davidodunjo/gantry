import { selectSizeNames } from "@registry/styles/select";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import MultiSelectDemoPreview from "@/components/multi-select-demo/MultiSelectDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/multi-select")({
    component: MultiSelectPage,
});

function MultiSelectPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: selectSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Multi Select"
            description="Picks several options from a searchable list and shows how many are chosen."
            playground={playground}
        >
            <MultiSelectDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
