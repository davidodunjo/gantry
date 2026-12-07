import { toggleSizeNames, toggleVariantNames } from "@registry/styles/toggle";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import ToggleDemoPreview, { toggleDemoContents } from "@/components/toggle-demo/ToggleDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/toggle")({ component: TogglePage });

function TogglePage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: toggleVariantNames, initial: "default" },
        size: { options: toggleSizeNames, initial: "default" },
        content: { options: toggleDemoContents, initial: "icon" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Toggle"
            description="A button that stays pressed until it is pressed again."
            playground={playground}
        >
            <ToggleDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
