import { createFileRoute } from "@tanstack/react-router";
import ComponentPage from "@/components/ComponentPage";
import PlayButtonIconDemoPreview, {
    playButtonIconDemoStates,
} from "@/components/play-button-icon-demo/PlayButtonIconDemoPreview";
import { useComponentBase } from "@/hooks/useComponentBase";
import { usePlayground } from "@/hooks/usePlayground";

export const Route = createFileRoute("/_docs/components/play-button-icon")({
    component: PlayButtonIconPage,
});

function PlayButtonIconPage() {
    const base = useComponentBase();
    const playground = usePlayground({
        state: { options: playButtonIconDemoStates, initial: "paused", restage: false },
    });

    return (
        <ComponentPage
            name="Play Button Icon"
            description="A frosted circle with a play or pause glyph, for the middle of a video or audio card."
            playground={playground}
        >
            <PlayButtonIconDemoPreview
                base={base}
                {...playground.values}
                onStateChange={(state) => playground.setValue("state", state)}
            />
        </ComponentPage>
    );
}
