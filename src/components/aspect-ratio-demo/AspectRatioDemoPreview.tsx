import { AspectRatio as BaseAspectRatio } from "@registry/bases/base/ui/aspect-ratio";
import { AspectRatio as UiSdkAspectRatio } from "@registry/bases/ui-sdk/ui/aspect-ratio";
import type { ComponentBase } from "@/configs/componentBases";

export const aspectRatioDemoRatios = ["1:1", "4:3", "16:9"] as const;

const ratioValues = { "1:1": 1, "4:3": 4 / 3, "16:9": 16 / 9 } as const;

type AspectRatioDemoPreviewProps = {
    base: ComponentBase;
    ratio: (typeof aspectRatioDemoRatios)[number];
};

function AspectRatioDemoPreview({ base, ratio }: AspectRatioDemoPreviewProps) {
    const AspectRatio = base === "base" ? BaseAspectRatio : UiSdkAspectRatio;

    return (
        <div className="w-80 max-w-full">
            <AspectRatio
                ratio={ratioValues[ratio]}
                className="flex items-center justify-center rounded-xl bg-muted text-sm font-medium text-muted-foreground ring-1 ring-border ring-inset"
            >
                {ratio}
            </AspectRatio>
        </div>
    );
}

export default AspectRatioDemoPreview;
