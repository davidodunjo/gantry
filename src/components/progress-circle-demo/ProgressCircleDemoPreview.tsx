import * as BaseProgressCircle from "@registry/bases/base/ui/progress-circle";
import * as UiSdkProgressCircle from "@registry/bases/ui-sdk/ui/progress-circle";
import type {
    ProgressCircleSize,
    progressCircleShapeNames,
} from "@registry/styles/progress-circle";
import type { ComponentBase } from "@/configs/componentBases";

export const progressCircleDemoValues = ["25", "60", "100"] as const;
export const progressCircleDemoLabels = ["none", "label"] as const;

type ProgressCircleDemoPreviewProps = {
    base: ComponentBase;
    size: ProgressCircleSize;
    shape: (typeof progressCircleShapeNames)[number];
    value: (typeof progressCircleDemoValues)[number];
    label: (typeof progressCircleDemoLabels)[number];
};

function ProgressCircleDemoPreview({
    base,
    size,
    shape,
    value,
    label,
}: ProgressCircleDemoPreviewProps) {
    const { ProgressCircle } = base === "base" ? BaseProgressCircle : UiSdkProgressCircle;

    return (
        <ProgressCircle
            value={Number(value)}
            size={size}
            shape={shape}
            label={label === "label" ? "Storage used" : undefined}
            aria-label="Storage used"
        />
    );
}

export default ProgressCircleDemoPreview;
