import { ProgressCircle as BaseProgressCircle } from "@registry/bases/base/ui/progress-circle";
import { ProgressCircle as UiSdkProgressCircle } from "@registry/bases/ui-sdk/ui/progress-circle";
import type { ProgressCircleSize } from "@registry/styles/progress-circle";
import type { ComponentBase } from "@/configs/componentBases";

export const progressCircleDemoLabels = ["none", "label"] as const;

type ProgressCircleDemoPreviewProps = {
    base: ComponentBase;
    size: ProgressCircleSize;
    shape: "circle" | "half";
    value: number;
    label: (typeof progressCircleDemoLabels)[number];
};

function ProgressCircleDemoPreview({
    base,
    size,
    shape,
    value,
    label,
}: ProgressCircleDemoPreviewProps) {
    const ProgressCircle = base === "base" ? BaseProgressCircle : UiSdkProgressCircle;

    return (
        <ProgressCircle
            value={value}
            size={size}
            shape={shape}
            label={label === "label" ? "Storage used" : undefined}
            aria-label="Storage used"
        />
    );
}

export default ProgressCircleDemoPreview;
