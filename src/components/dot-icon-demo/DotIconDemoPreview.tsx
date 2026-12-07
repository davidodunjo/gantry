import { DotIcon as BaseDotIcon } from "@registry/bases/base/ui/dot-icon";
import { DotIcon as UiSdkDotIcon } from "@registry/bases/ui-sdk/ui/dot-icon";
import type { dotIconSizeNames } from "@registry/styles/dot-icon";
import type { ComponentBase } from "@/configs/componentBases";
import { cn } from "@/lib/utils";

export const dotIconTones = {
    default: "text-muted-foreground",
    success: "text-green-500",
    warning: "text-yellow-500",
    destructive: "text-destructive",
} as const;

type DotIconDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof dotIconSizeNames)[number];
    tone: keyof typeof dotIconTones;
};

function DotIconDemoPreview({ base, size, tone }: DotIconDemoPreviewProps) {
    const DotIcon = base === "base" ? BaseDotIcon : UiSdkDotIcon;
    return (
        <div className="flex items-center gap-2 p-6 text-sm font-medium text-secondary-foreground">
            <DotIcon size={size} className={cn(dotIconTones[tone])} />
            Online
        </div>
    );
}

export default DotIconDemoPreview;
