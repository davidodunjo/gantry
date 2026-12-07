import * as BaseDotIcon from "@registry/bases/base/ui/dot-icon";
import * as UiSdkDotIcon from "@registry/bases/ui-sdk/ui/dot-icon";
import type { dotIconSizeNames } from "@registry/styles/dot-icon";
import type { ComponentBase } from "@/configs/componentBases";

export const dotIconDemoColours = ["default", "success", "warning", "destructive"] as const;

type DotIconDemoColour = (typeof dotIconDemoColours)[number];

const dotIconDemoColourClassNames: Record<DotIconDemoColour, string> = {
    default: "text-muted-foreground",
    success: "text-green-500",
    warning: "text-yellow-500",
    destructive: "text-destructive",
};

type DotIconDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof dotIconSizeNames)[number];
    colour: DotIconDemoColour;
};

function DotIconDemoPreview({ base, size, colour }: DotIconDemoPreviewProps) {
    const { DotIcon } = base === "base" ? BaseDotIcon : UiSdkDotIcon;

    return (
        <div className="flex items-center gap-2 p-6 text-sm font-medium text-secondary-foreground">
            <DotIcon size={size} className={dotIconDemoColourClassNames[colour]} />
            Online
        </div>
    );
}

export default DotIconDemoPreview;
