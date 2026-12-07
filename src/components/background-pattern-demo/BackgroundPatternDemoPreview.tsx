import { BackgroundPattern as BaseBackgroundPattern } from "@registry/bases/base/ui/background-pattern";
import { BackgroundPattern as UiSdkBackgroundPattern } from "@registry/bases/ui-sdk/ui/background-pattern";
import type {
    backgroundPatternNames,
    backgroundPatternSizeNames,
} from "@registry/styles/background-pattern-parts";
import type { ComponentBase } from "@/configs/componentBases";

type BackgroundPatternDemoPreviewProps = {
    base: ComponentBase;
    pattern: (typeof backgroundPatternNames)[number];
    size: (typeof backgroundPatternSizeNames)[number];
};

function BackgroundPatternDemoPreview({ base, pattern, size }: BackgroundPatternDemoPreviewProps) {
    const BackgroundPattern = base === "base" ? BaseBackgroundPattern : UiSdkBackgroundPattern;

    return (
        <div className="relative flex h-64 w-xl max-w-full items-center justify-center overflow-hidden rounded-xl bg-card">
            <BackgroundPattern
                pattern={pattern}
                size={size}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            />
            <p className="relative text-sm font-medium text-foreground">Nothing here yet</p>
        </div>
    );
}

export default BackgroundPatternDemoPreview;
