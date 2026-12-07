import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import ComponentPlayground from "@/components/component-playground/ComponentPlayground";
import PlaygroundControl from "@/components/component-playground/PlaygroundControl";
import ComponentPage from "@/components/ComponentPage";
import PlayButtonIconDemoPreview from "@/components/play-button-icon-demo/PlayButtonIconDemoPreview";
import { validateBaseSearch } from "@/configs/componentBases";

export const Route = createFileRoute("/_docs/components/play-button-icon")({
    validateSearch: validateBaseSearch,
    component: PlayButtonIconPage,
});

const states = ["paused", "playing"] as const;

function PlayButtonIconPage() {
    const { base = "ui-sdk" } = Route.useSearch();
    const [state, setState] = useState<(typeof states)[number]>("paused");

    return (
        <ComponentPage
            name="Play Button Icon"
            description="A frosted circle with a play or pause glyph, for the middle of a video or audio card."
        >
            <ComponentPlayground
                stageKey={base}
                controls={
                    <div className="flex flex-wrap gap-x-5 gap-y-4">
                        <PlaygroundControl
                            label="State"
                            options={states}
                            value={state}
                            onChange={setState}
                        />
                    </div>
                }
            >
                <PlayButtonIconDemoPreview
                    base={base}
                    isPlaying={state === "playing"}
                    onToggle={() => setState(state === "playing" ? "paused" : "playing")}
                />
            </ComponentPlayground>
        </ComponentPage>
    );
}
