import { Button as BaseButton } from "@registry/bases/base/ui/button";
import { Spinner as BaseSpinner } from "@registry/bases/base/ui/spinner";
import { Button as UiSdkButton } from "@registry/bases/ui-sdk/ui/button";
import { Spinner as UiSdkSpinner } from "@registry/bases/ui-sdk/ui/spinner";
import type { spinnerSizeNames } from "@registry/styles/spinner";
import type { ComponentBase } from "@/configs/componentBases";

export const spinnerDemoContents = ["alone", "with label", "in button"] as const;

type SpinnerDemoPreviewProps = {
    base: ComponentBase;
    size: (typeof spinnerSizeNames)[number];
    content: (typeof spinnerDemoContents)[number];
};

function SpinnerDemoPreview({ base, size, content }: SpinnerDemoPreviewProps) {
    const isBase = base === "base";
    const Spinner = isBase ? BaseSpinner : UiSdkSpinner;
    const Button = isBase ? BaseButton : UiSdkButton;

    if (content === "in button") {
        return (
            <Button disabled>
                <Spinner size="xs" className="text-current" />
                Saving
            </Button>
        );
    }

    return (
        <div className="flex flex-col items-center gap-4">
            <Spinner size={size} />
            {content === "with label" && (
                <p className="text-sm font-medium text-foreground">Loading your files</p>
            )}
        </div>
    );
}

export default SpinnerDemoPreview;
