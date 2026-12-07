/* oxlint-disable shadcn/no-raw-colors -- A dark photo stand-in: the icon's blur needs something behind it. */
import * as BasePlayButtonIcon from "@registry/bases/base/ui/play-button-icon";
import * as UiSdkPlayButtonIcon from "@registry/bases/ui-sdk/ui/play-button-icon";
import type { ComponentBase } from "@/configs/componentBases";

export const playButtonIconDemoStates = ["paused", "playing"] as const;

type PlayButtonIconDemoState = (typeof playButtonIconDemoStates)[number];

type PlayButtonIconDemoPreviewProps = {
    base: ComponentBase;
    state: PlayButtonIconDemoState;
    onStateChange: (state: PlayButtonIconDemoState) => void;
};

function PlayButtonIconDemoPreview({ base, state, onStateChange }: PlayButtonIconDemoPreviewProps) {
    const { PlayButtonIcon } = base === "base" ? BasePlayButtonIcon : UiSdkPlayButtonIcon;
    const isPlaying = state === "playing";

    return (
        <button
            type="button"
            aria-label={isPlaying ? "Pause video" : "Play video"}
            onClick={() => onStateChange(isPlaying ? "paused" : "playing")}
            className="group flex h-48 w-72 max-w-full items-center justify-center rounded-xl bg-linear-to-br from-neutral-700 via-neutral-900 to-neutral-950 outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            <PlayButtonIcon isPlaying={isPlaying} />
        </button>
    );
}

export default PlayButtonIconDemoPreview;
