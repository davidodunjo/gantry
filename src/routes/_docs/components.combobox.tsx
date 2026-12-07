import { selectSizeNames } from "@registry/styles/select";
import { createFileRoute } from "@tanstack/react-router";
import ComboboxDemoPreview from "@/components/combobox-demo/ComboboxDemoPreview";
import ComponentPage from "@/components/ComponentPage";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/combobox")({ component: ComboboxPage });

function ComboboxPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: selectSizeNames, initial: "default" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Combobox"
            description="Picks a value from a list that narrows as you type."
            playground={playground}
        >
            <ComboboxDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
