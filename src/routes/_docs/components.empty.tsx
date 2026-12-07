import { emptySizeNames } from "@registry/styles/empty";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import EmptyDemoPreview, {
    emptyDemoActions,
    emptyDemoMedia,
} from "@/components/empty-demo/EmptyDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/empty")({
    validateSearch: validateBaseSearch,
    component: EmptyPage,
});

function EmptyPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [size, setSize] = useState<(typeof emptySizeNames)[number]>("default");
    const [media, setMedia] = useState<(typeof emptyDemoMedia)[number]>("icon");
    const [actions, setActions] = useState<(typeof emptyDemoActions)[number]>("two");

    return (
        <ComponentPage
            name="Empty"
            description="Fills a space that has nothing in it yet and says what to do next."
        >
            <ComponentPlayground
                stageKey={`${base}-${size}-${media}-${actions}`}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="Size"
                            options={emptySizeNames}
                            value={size}
                            onChange={setSize}
                        />
                        <PlaygroundControl
                            label="Icon"
                            options={emptyDemoMedia}
                            value={media}
                            onChange={setMedia}
                        />
                        <PlaygroundControl
                            label="Actions"
                            options={emptyDemoActions}
                            value={actions}
                            onChange={setActions}
                        />
                    </div>
                }
            >
                <EmptyDemoPreview base={base} size={size} media={media} actions={actions} />
            </ComponentPlayground>
        </ComponentPage>
    );
}
