import { selectSizeNames } from "@registry/styles/select";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import NativeSelectDemoPreview from "@/components/native-select-demo/NativeSelectDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/native-select")({
    component: NativeSelectPage,
});

function NativeSelectPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: selectSizeNames, initial: "default" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Native Select"
            description="Picks one value with the browser's own select, styled as a Gneiss field."
            playground={playground}
        >
            <NativeSelectDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
