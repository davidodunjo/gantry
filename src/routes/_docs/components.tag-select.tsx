import { tagSelectSizeNames } from "@registry/styles/tag-select";
import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import TagSelectDemoPreview from "@/components/tag-select-demo/TagSelectDemoPreview";
import { fieldDemoStates, onOffDemoValues } from "@/configs/demoOptions";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/tag-select")({
    component: TagSelectPage,
});

function TagSelectPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        size: { options: tagSelectSizeNames, initial: "default" },
        state: { options: fieldDemoStates, initial: "idle", restage: false },
        avatars: { options: onOffDemoValues, initial: "off" },
    });

    return (
        <ComponentPage
            name="Tag Select"
            description="Picks several items from a list and keeps them as removable tags in the search field."
            playground={playground}
        >
            <TagSelectDemoPreview base={base} {...playground.values} />
        </ComponentPage>
    );
}
