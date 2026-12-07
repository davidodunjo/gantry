import { toggleSizeNames, toggleVariantNames } from "@registry/styles/toggle";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import { toggleDemoContents } from "@/components/toggle-demo/ToggleDemoPreview";
import ToggleGroupDemoPreview, {
    toggleGroupDemoSelections,
    toggleGroupDemoSpacings,
} from "@/components/toggle-demo/ToggleGroupDemoPreview";
import { disabledDemoStates } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/toggle-group")({
    component: ToggleGroupPage,
});

function ToggleGroupPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        variant: { options: toggleVariantNames, initial: "outline" },
        size: { options: toggleSizeNames, initial: "default" },
        content: { options: toggleDemoContents, initial: "icon" },
        selection: { options: toggleGroupDemoSelections, initial: "multiple" },
        spacing: { options: toggleGroupDemoSpacings, initial: "joined" },
        state: { options: disabledDemoStates, initial: "idle", restage: false },
    });

    return (
        <ComponentPage
            name="Toggle Group"
            description="A row of toggles that share one value and arrow-key navigation."
            playground={playground}
        >
            <ToggleGroupDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
