import { inputSizeNames } from "@registry/styles/input";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import InputGroupDemoPreview, {
    inputGroupDemoAddons,
} from "@/components/input-group-demo/InputGroupDemoPreview";
import { fieldDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/input-group")({
    component: InputGroupPage,
});

function InputGroupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: inputSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        addon: { options: inputGroupDemoAddons, initial: "icon" },
    });

    return (
        <ComponentPage
            name="Input Group"
            description="Puts icons, text and buttons inside or beside an input, in one field."
            playground={playground}
        >
            <InputGroupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
