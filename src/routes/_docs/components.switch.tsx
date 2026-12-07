import { switchSizeNames } from "@registry/styles/switch";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import SwitchDemoPreview from "@/components/switch-demo/SwitchDemoPreview";
import { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/switch")({ component: SwitchPage });

function SwitchPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: switchSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        value: { options: onOffDemoValues, initial: "off" },
    });

    return (
        <ComponentPage
            name="Switch"
            description="Turns a setting on or off, taking effect as soon as it is flipped."
            playground={playground}
        >
            <SwitchDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
