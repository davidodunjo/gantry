/* oxlint-disable shadcn/no-raw-colors -- A dark photo stand-in: the icon's blur needs something behind it. */
import { PlayButtonIcon as BasePlayButtonIcon } from "@registry/bases/base/ui/play-button-icon";
import { PlayButtonIcon as UiSdkPlayButtonIcon } from "@registry/bases/ui-sdk/ui/play-button-icon";
import type { ComponentBase } from "@/configs/componentBases";

type PlayButtonIconDemoPreviewProps = {
    base: ComponentBase;
    isPlaying: boolean;
    onToggle: () => void;
};

// The icon is only a picture, so the demo puts it in a real button that carries the name and `group`.
function PlayButtonIconDemoPreview({ base, isPlaying, onToggle }: PlayButtonIconDemoPreviewProps) {
    const PlayButtonIcon = base === "base" ? BasePlayButtonIcon : UiSdkPlayButtonIcon;
    return (
        <button
            type="button"
            aria-label={isPlaying ? "Pause video" : "Play video"}
            onClick={onToggle}
            className="group flex h-48 w-72 max-w-full items-center justify-center rounded-xl bg-linear-to-br from-neutral-700 via-neutral-900 to-neutral-950 outline-ring focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            <PlayButtonIcon isPlaying={isPlaying} />
        </button>
    );
}

export default PlayButtonIconDemoPreview;
