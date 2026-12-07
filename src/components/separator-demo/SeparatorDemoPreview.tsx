import { Separator as BaseSeparator } from "@registry/bases/base/ui/separator";
import { Separator as UiSdkSeparator } from "@registry/bases/ui-sdk/ui/separator";
import type { ComponentBase } from "@/configs/componentBases";

export const separatorDemoOrientations = ["horizontal", "vertical"] as const;

type SeparatorDemoPreviewProps = {
    base: ComponentBase;
    orientation: (typeof separatorDemoOrientations)[number];
};

function SeparatorDemoPreview({ base, orientation }: SeparatorDemoPreviewProps) {
    const Separator = base === "base" ? BaseSeparator : UiSdkSeparator;

    if (orientation === "vertical") {
        return (
            <div className="flex h-5 items-center gap-3 text-sm text-secondary-foreground">
                <span>Privacy</span>
                <Separator orientation="vertical" />
                <span>Terms</span>
                <Separator orientation="vertical" />
                <span>Cookies</span>
            </div>
        );
    }

    return (
        <div className="flex w-72 max-w-full flex-col gap-3">
            <div className="flex flex-col gap-0.5">
                <h3 className="text-sm font-medium text-foreground">Hollis Grant</h3>
                <p className="text-sm text-muted-foreground">hollis@example.com</p>
            </div>
            <Separator />
            <p className="text-sm text-muted-foreground">
                Designs the billing and onboarding flows.
            </p>
        </div>
    );
}

export default SeparatorDemoPreview;
