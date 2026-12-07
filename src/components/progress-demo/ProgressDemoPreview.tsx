import * as BaseProgress from "@registry/bases/base/ui/progress";
import * as UiSdkProgress from "@registry/bases/ui-sdk/ui/progress";
import type { ComponentBase } from "@/configs/componentBases";

export const progressDemoValues = ["0", "40", "75", "100", "unknown"] as const;
export const progressDemoParts = ["bar", "label", "label and value"] as const;

type ProgressDemoPreviewProps = {
    base: ComponentBase;
    value: (typeof progressDemoValues)[number];
    parts: (typeof progressDemoParts)[number];
};

function ProgressDemoPreview({ base, value, parts }: ProgressDemoPreviewProps) {
    const { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue } =
        base === "base" ? BaseProgress : UiSdkProgress;

    return (
        <Progress
            value={value === "unknown" ? null : Number(value)}
            aria-label={parts === "bar" ? "Exporting video" : undefined}
            className="w-80 max-w-full"
        >
            {parts !== "bar" && <ProgressLabel>Exporting video</ProgressLabel>}
            {parts === "label and value" && <ProgressValue />}
            <ProgressTrack>
                <ProgressIndicator />
            </ProgressTrack>
        </Progress>
    );
}

export default ProgressDemoPreview;
