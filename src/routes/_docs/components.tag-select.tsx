import { tagSelectSizeNames } from "@registry/styles/tag-select";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import FieldDemoControls from "@/components/field-demo/FieldDemoControls";
import TagSelectDemoPreview from "@/components/tag-select-demo/TagSelectDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";
import { useFieldDemo } from "@/hooks/useFieldDemo";

export const Route = createFileRoute("/_docs/components/tag-select")({
    validateSearch: validateBaseSearch,
    component: TagSelectPage,
});

function TagSelectPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const demo = useFieldDemo<(typeof tagSelectSizeNames)[number]>("default");
    const [avatars, setAvatars] = useState<"off" | "on">("off");

    return (
        <ComponentPage
            name="Tag Select"
            description="Picks several items from a list and keeps them as removable tags in the search field."
        >
            <ComponentPlayground
                stageKey={`${base}-${demo.size}-${avatars}`}
                controls={
                    <FieldDemoControls demo={demo} sizes={tagSelectSizeNames}>
                        <PlaygroundControl
                            label="Avatars"
                            options={["off", "on"] as const}
                            value={avatars}
                            onChange={setAvatars}
                        />
                    </FieldDemoControls>
                }
            >
                <TagSelectDemoPreview demo={demo} base={base} avatars={avatars === "on"} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
