import * as BaseMarker from "@registry/bases/base/ui/marker";
import * as UiSdkMarker from "@registry/bases/ui-sdk/ui/marker";
import type { markerVariantNames } from "@registry/styles/marker";
import type { ComponentBase } from "@/configs/componentBases";

export const markerDemoLabels = ["Today", "New messages", "Agent stopped"] as const;

type MarkerDemoPreviewProps = {
    base: ComponentBase;
    variant: (typeof markerVariantNames)[number];
    label: (typeof markerDemoLabels)[number];
};

function MarkerDemoPreview({ base, variant, label }: MarkerDemoPreviewProps) {
    const { Marker } = base === "base" ? BaseMarker : UiSdkMarker;

    return (
        <div className="w-96 max-w-full">
            <Marker variant={variant}>{label}</Marker>
        </div>
    );
}

export default MarkerDemoPreview;
