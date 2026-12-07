import { selectSizeNames } from "@registry/styles/select";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SelectDemoPreview from "@/components/select-demo/SelectDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/select")({ component: SelectPage });

function SelectPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: selectSizeNames, initial: "default" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Select"
            description="Picks one value from a list that opens below the field."
            playground={playground}
        >
            <SelectDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
